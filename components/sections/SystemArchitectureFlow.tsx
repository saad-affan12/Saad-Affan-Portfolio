"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Server, Database, Cpu, Smartphone, Globe, ShieldCheck, Activity, ArrowRight, Zap, CheckCircle2 } from "lucide-react";

interface NodeDetail {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  status: string;
  latency: string;
  tech: string[];
  description: string;
  stats: { label: string; value: string }[];
}

const NODES: NodeDetail[] = [
  {
    id: "clients",
    name: "Client Interfaces",
    category: "Edge / Frontend",
    icon: <Globe className="w-5 h-5 text-indigo-400" />,
    status: "OPTIMAL",
    latency: "12ms",
    tech: ["Next.js 15", "React Native", "Tailwind CSS", "TypeScript"],
    description: "Responsive web portal and native mobile apps shipping with sub-second time-to-interactive and zero-layout shift.",
    stats: [
      { label: "Render Mode", value: "SSR + Static" },
      { label: "Lighthouse", value: "98/100" },
    ],
  },
  {
    id: "gateway",
    name: "API Gateway & Router",
    category: "Backend Services",
    icon: <Server className="w-5 h-5 text-violet-400" />,
    status: "HEALTHY",
    latency: "24ms",
    tech: ["Node.js", "Express.js", "JWT Auth", "REST APIs"],
    description: "High-throughput API layer handling stateless session management, role-based access, and distributed rate limiting.",
    stats: [
      { label: "Throughput", value: "2.4k req/s" },
      { label: "Uptime", value: "99.98%" },
    ],
  },
  {
    id: "database",
    name: "Dual Persistence Layer",
    category: "Storage Engine",
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    status: "SYNCED",
    latency: "18ms",
    tech: ["MySQL (ACID)", "MongoDB (Docs)", "Redis Caching"],
    description: "Hybrid architecture separating structured relational transactions from flexible JSON document streams.",
    stats: [
      { label: "Query Cache", value: "89% Hit" },
      { label: "Replication", value: "Active-Active" },
    ],
  },
  {
    id: "ai-engine",
    name: "AI & Inference Pipeline",
    category: "Intelligence Core",
    icon: <Cpu className="w-5 h-5 text-fuchsia-400" />,
    status: "STREAMING",
    latency: "45ms",
    tech: ["Python", "FastAPI", "Vector Embeddings", "LLM APIs"],
    description: "Real-time AI workflows, sentiment parsing, student stress heuristics, and automated customer experience automation.",
    stats: [
      { label: "Model Latency", value: "<60ms" },
      { label: "Confidence", value: "96.4%" },
    ],
  },
];

export default function SystemArchitectureFlow() {
  const [selectedNode, setSelectedNode] = useState<NodeDetail>(NODES[0]);
  const [pingActive, setPingActive] = useState(false);

  const triggerPing = () => {
    setPingActive(true);
    setTimeout(() => setPingActive(false), 1400);
  };

  return (
    <div className="w-full mt-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-[#07050e]/80 backdrop-blur-xl p-5 sm:p-7 shadow-xl">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider uppercase text-slate-600 dark:text-slate-300">
              System Architecture Topology
            </span>
            <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-mono font-medium text-accent">
              LIVE_SPEC
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Interactive node map of end-to-end full-stack & AI production workflows.
          </p>
        </div>

        <button
          onClick={triggerPing}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-accent/30 bg-accent/10 hover:bg-accent/20 text-accent text-xs font-mono font-medium transition-all duration-200 active:scale-95"
        >
          <Zap className={`w-3.5 h-3.5 ${pingActive ? "animate-bounce text-amber-400" : ""}`} />
          {pingActive ? "Simulating Packet..." : "Simulate Packet Flow"}
        </button>
      </div>

      {/* Nodes Map Pipeline */}
      <div className="relative py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {NODES.map((node, index) => {
            const isSelected = selectedNode.id === node.id;
            return (
              <motion.div
                key={node.id}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedNode(node)}
                className={`relative cursor-pointer rounded-xl p-4 transition-all duration-300 border ${
                  isSelected
                    ? "bg-accent/10 border-accent shadow-[0_0_20px_rgba(124,58,237,0.25)] ring-1 ring-accent"
                    : "bg-white/80 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20"
                }`}
              >
                {/* Node Top Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5">
                    {node.icon}
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10">
                    {node.latency}
                  </span>
                </div>

                {/* Node Title */}
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {node.name}
                </h4>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {node.category}
                </p>

                {/* Live pulse bar */}
                <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {node.status}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500">
                    STEP 0{index + 1}
                  </span>
                </div>

                {/* Packet ping animation dot */}
                {pingActive && (
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: [1, 1.8, 0], opacity: [1, 0.5, 0] }}
                    transition={{ duration: 0.6, delay: index * 0.25 }}
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent pointer-events-none"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] p-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-accent font-semibold uppercase">
                  [ Inspecting: {selectedNode.name} ]
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedNode.description}
              </p>
            </div>

            {/* Metrics & Tech Stack */}
            <div className="flex flex-wrap items-center gap-4">
              {selectedNode.stats.map((stat, i) => (
                <div key={i} className="px-3 py-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-left">
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">{stat.label}</p>
                  <p className="text-xs font-mono font-bold text-slate-900 dark:text-white mt-0.5">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech tags */}
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono text-slate-400 mr-1 uppercase">Stack:</span>
            {selectedNode.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
