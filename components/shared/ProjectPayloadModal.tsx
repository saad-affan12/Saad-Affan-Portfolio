"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Copy, Terminal, Server, Clock, Database, ShieldCheck, ArrowRight } from "lucide-react";

interface ProjectPayloadModalProps {
  project: any | null;
  onClose: () => void;
}

export default function ProjectPayloadModal({ project, onClose }: ProjectPayloadModalProps) {
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const getPayloadData = () => {
    const name = (project.name || "").toLowerCase();

    if (name.includes("attendance") || name.includes("smart")) {
      return {
        endpoint: "POST /api/v1/attendance/verify-biometric",
        status: 200,
        latency: "42ms",
        cache: "HIT (Redis)",
        payload: {
          session_id: "sess_att_8921a9",
          student_id: "22BCE1042",
          biometric_status: "VERIFIED",
          facial_embedding_confidence: 0.984,
          anti_spoof_liveness: "PASSED",
          geo_fence_check: {
            within_hall: true,
            distance_meters: 1.2
          },
          timestamp: new Date().toISOString(),
          audit_hash: "sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069"
        },
        architecture: "React Native App -> Fastify Gateway -> PyTorch FaceNet -> PostgreSQL Audit Ledger"
      };
    }

    if (name.includes("vote") || name.includes("secure")) {
      return {
        endpoint: "POST /api/v1/ballot/cast-encrypted",
        status: 201,
        latency: "68ms",
        cache: "BYPASS (Consensus)",
        payload: {
          ballot_ref: "bal_zk_00914c",
          voter_nullifier: "0x4f8a9103debc2981755a",
          zero_knowledge_proof: "VALID_SNARK",
          state_merkle_root: "0x192837482910abcdef",
          encryption: "ECDSA_SECP256K1",
          block_height: 19842103,
          committed_at: new Date().toISOString()
        },
        architecture: "Next.js 15 Client -> Node.js Express Relay -> Smart Contract State -> Relational Backup"
      };
    }

    if (name.includes("neuro") || name.includes("adaptive")) {
      return {
        endpoint: "POST /api/v1/eeg/process-stream",
        status: 200,
        latency: "28ms",
        cache: "STREAM_BUFFERED",
        payload: {
          stream_id: "str_neuro_772",
          frequency_bands: {
            theta_hz: 5.8,
            alpha_hz: 10.2,
            beta_hz: 17.4
          },
          cognitive_load_index: 0.44,
          focus_state: "FLOW_STATE",
          recommended_difficulty: "TIER_4",
          latency_breakdown: {
            signal_fft_ms: 12,
            inference_ms: 16
          }
        },
        architecture: "WebSockets Stream -> Flask Model Worker -> Scikit/NumPy Pipeline -> Dynamic UI"
      };
    }

    // Default payload based on project info
    return {
      endpoint: `POST /api/v1/${(project.slug || "project").toLowerCase()}/query`,
      status: 200,
      latency: "35ms",
      cache: "DYNAMIC_EDGE",
      payload: {
        project_ref: project.name,
        service: "Production REST API",
        tags: project.tags || ["Full Stack", "AI"],
        active_instances: 3,
        system_health: "OPTIMAL",
        response_data: {
          authorized: true,
          throughput_req_sec: 1420,
          deployed_version: "v2.1.0"
        },
        timestamp: new Date().toISOString()
      },
      architecture: "Client Layer -> Express Node Gateway -> MongoDB/MySQL Dual-Store -> Edge CDN"
    };
  };

  const data = getPayloadData();
  const jsonString = JSON.stringify(data.payload, null, 2);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl rounded-2xl border border-slate-300 dark:border-white/10 bg-white dark:bg-[#080512] shadow-2xl overflow-hidden text-slate-900 dark:text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-accent/10 border border-accent/20 text-accent">
                <Terminal size={15} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  API & Architecture Spec
                </h3>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {project.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-[11px] font-mono text-slate-600 dark:text-slate-300 hover:text-accent hover:border-accent/40 transition-colors"
                title="Copy Payload JSON"
              >
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Endpoint Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 border-b border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-black/30 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                {data.endpoint.split(" ")[0]}
              </span>
              <span className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-xs sm:max-w-md">
                {data.endpoint.split(" ")[1]}
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Clock size={11} /> {data.latency}
              </span>
              <span className="flex items-center gap-1">
                <Database size={11} /> {data.cache}
              </span>
            </div>
          </div>

          {/* JSON Body Preview */}
          <div className="p-5 font-mono text-xs overflow-x-auto max-h-[320px] bg-slate-900 text-slate-100 selection:bg-accent/40">
            <pre className="text-[12px] leading-relaxed font-mono">
              <code>{jsonString}</code>
            </pre>
          </div>

          {/* Architecture Footer */}
          <div className="px-5 py-3 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] flex items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <Server size={12} className="text-accent shrink-0" />
            <span className="truncate">Pipeline: {data.architecture}</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
