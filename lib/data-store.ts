import fs from 'fs';
import path from 'path';
import { DATA_FILES, type DataKey } from '@/lib/types';
import { supabaseAdmin } from '@/lib/supabase';
import { syncDataToGitHub, isGitHubConfigured } from '@/lib/github-sync';

const DATA_DIR = path.join(process.cwd(), 'data');

interface CacheEntry {
  data: any;
  timestamp: number;
}

const memoryStore = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 60000; // 60 seconds TTL

// Circuit breaker for Supabase: if an error occurs, do not attempt to query Supabase for 5 minutes
let supabaseFailureUntil = 0;

function isSupabaseHealthy(): boolean {
  if (!supabaseAdmin) return false;
  if (process.env.NEXT_PHASE === 'phase-production-build') return false;
  if (Date.now() < supabaseFailureUntil) return false;
  return true;
}

function tripSupabaseCircuitBreaker(err?: unknown) {
  supabaseFailureUntil = Date.now() + 5 * 60 * 1000; // 5 minutes cooldown
  if (process.env.NODE_ENV !== 'production') {
    console.warn('[DataStore] Supabase error/timeout, tripped circuit breaker for 5m:', err);
  }
}

function isVercel(): boolean {
  return !!process.env.VERCEL;
}

export async function readDataFile<T>(key: string): Promise<T | null> {
  const cached = memoryStore.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data as T;
  }

  let fileData: T | null = null;

  if (isSupabaseHealthy()) {
    try {
      const { data, error } = await supabaseAdmin!
        .from('portfolio_data')
        .select('data')
        .eq('key', key)
        .single();
      if (!error && data) {
        fileData = data.data as T;
      } else if (error) {
        tripSupabaseCircuitBreaker(error.message);
      }
    } catch (e) {
      tripSupabaseCircuitBreaker(e);
    }
  }

  if (fileData === null) {
    const filename = DATA_FILES[key as DataKey];
    if (!filename) return null;
    const filePath = path.join(DATA_DIR, filename);
    try {
      if (fs.existsSync(filePath)) {
        fileData = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
      }
    } catch {}
  }

  if (fileData !== null) {
    memoryStore.set(key, { data: fileData, timestamp: Date.now() });
    return fileData;
  }

  return null;
}

export async function writeDataFile(key: string, data: unknown): Promise<{ success: boolean; githubSync: boolean }> {
  // Update cache immediately on write
  memoryStore.set(key, { data, timestamp: Date.now() });

  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin
        .from('portfolio_data')
        .upsert({ key, data, updated_at: new Date().toISOString() }, { onConflict: 'key' });
      if (error) {
        console.error('Supabase write error:', error.message);
      }
    } catch (e) {
      console.error('Supabase write exception:', e);
    }
  }

  if (!isVercel()) {
    try {
      const filename = DATA_FILES[key as DataKey];
      if (!filename) return { success: false, githubSync: false };
      const filePath = path.join(DATA_DIR, filename);
      const tmpPath = filePath + '.tmp';
      fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
      fs.renameSync(tmpPath, filePath);
    } catch (e) {
      console.error('File write error:', e);
    }
  }

  const githubConfigured = isGitHubConfigured();
  if (githubConfigured) {
    syncDataToGitHub(key, data);
  }

  return { success: true, githubSync: githubConfigured };
}

export async function readAllDataFiles(): Promise<Record<string, unknown>> {
  const all: Record<string, unknown> = {};

  // 1. Instantly populate from local filesystem first
  for (const [key, filename] of Object.entries(DATA_FILES)) {
    const cached = memoryStore.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      all[key] = cached.data;
      continue;
    }

    const filePath = path.join(DATA_DIR, filename);
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        all[key] = parsed;
        memoryStore.set(key, { data: parsed, timestamp: Date.now() });
      }
    } catch {}
  }

  // 2. If Supabase is available and healthy, do ONE single batch query to overlay latest updates
  if (isSupabaseHealthy()) {
    try {
      const { data, error } = await supabaseAdmin!
        .from('portfolio_data')
        .select('key, data');

      if (!error && Array.isArray(data)) {
        for (const row of data) {
          if (row.key && row.data !== undefined) {
            all[row.key] = row.data;
            memoryStore.set(row.key, { data: row.data, timestamp: Date.now() });
          }
        }
      } else if (error) {
        tripSupabaseCircuitBreaker(error.message);
      }
    } catch (e) {
      tripSupabaseCircuitBreaker(e);
    }
  }

  return all;
}
