"use client";

import { createContext, useEffect, useState, useRef, useCallback } from 'react';
import type { DataKey, DataValue, DataMap } from '@/lib/types';

interface DataContextValue {
  data: Partial<DataMap>;
  getData: <T extends DataKey>(key: T) => DataValue<T> | undefined;
  refreshData: () => Promise<void>;
}

export const DataContext = createContext<DataContextValue>({
  data: {},
  getData: () => undefined,
  refreshData: async () => {},
});

export function DataProvider({
  children,
  initialData,
}: {
  children: React.ReactNode;
  initialData: Partial<DataMap>;
}) {
  const [data, setData] = useState<Partial<DataMap>>(initialData);
  const dataRef = useRef(data);
  dataRef.current = data;

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch('/api/data', {
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const all = await res.json();
        setData(prev => ({ ...prev, ...all }));
      }
    } catch {}
  }, []);

  const getData = useCallback(<T extends DataKey>(key: T): DataValue<T> | undefined => {
    return dataRef.current[key] as DataValue<T> | undefined;
  }, []);

  useEffect(() => {
    let es: EventSource | null = null;
    let retryCount = 0;
    const MAX_RETRIES = 3;
    let retryTimer: NodeJS.Timeout | null = null;
    let isUnmounted = false;

    const connect = () => {
      if (isUnmounted || retryCount >= MAX_RETRIES) return;

      try {
        const source = new EventSource('/api/data/sse');
        source.onmessage = (event) => {
          retryCount = 0; // reset on successful message
          try {
            const { key, data: newData } = JSON.parse(event.data);
            if (!isUnmounted) {
              setData(prev => ({ ...prev, [key]: newData }));
            }
          } catch {}
        };

        source.onerror = () => {
          source.close();
          retryCount++;
          if (retryCount < MAX_RETRIES && !isUnmounted) {
            // Exponential backoff: 3s, 9s...
            const delay = Math.pow(3, retryCount) * 1000;
            retryTimer = setTimeout(connect, delay);
          }
        };

        es = source;
      } catch {
        retryCount++;
      }
    };

    // Small delay to prioritize critical render
    const initialTimer = setTimeout(connect, 1000);

    return () => {
      isUnmounted = true;
      clearTimeout(initialTimer);
      if (retryTimer) clearTimeout(retryTimer);
      es?.close();
    };
  }, []);

  return (
    <DataContext.Provider value={{ data, getData, refreshData }}>
      {children}
    </DataContext.Provider>
  );
}
