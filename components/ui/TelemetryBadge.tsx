"use client";

import React, { useEffect, useState } from "react";
import { Activity, MapPin, Cpu } from "lucide-react";

export default function TelemetryBadge() {
  const [timeStr, setTimeStr] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateTime = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(ist);
      } catch {
        setTimeStr("20:45");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <aside aria-label="System telemetry status" className="fixed bottom-4 left-4 z-40 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-black/60 backdrop-blur-md shadow-lg font-mono text-[11px] text-slate-700 dark:text-slate-300 select-none group transition-all duration-300 hover:border-accent/40">
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="font-semibold text-slate-900 dark:text-white">BLR, IN</span>
        <span className="text-slate-400 dark:text-slate-500">{timeStr} IST</span>
      </div>

      <span className="w-px h-3 bg-slate-300 dark:bg-white/10" />

      <div className="flex items-center gap-1 text-[10px] text-accent font-medium">
        <Activity className="w-3 h-3" />
        <span>SYS: OPTIMAL</span>
      </div>

      {/* Popover on hover */}
      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:flex flex-col gap-1.5 p-3.5 rounded-xl border border-slate-300 dark:border-white/10 bg-white/95 dark:bg-[#07050e]/95 backdrop-blur-xl shadow-2xl text-[10px] font-mono min-w-[240px] pointer-events-none transition-all">
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 pb-1.5 border-b border-slate-200 dark:border-white/10">
          <span>KERNEL_METRICS</span>
          <span className="text-accent font-semibold">NOMINAL</span>
        </div>
        <div className="flex items-center justify-between pt-0.5">
          <span className="text-slate-600 dark:text-slate-400">Core Focus</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">AI Systems & Pipelines</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-400">Edge Region</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">asia-south1 (BLR)</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-400">Track Record</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">Ex-Full Stack @ SuperCX</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-400">Academic Node</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">CS // VIT Vellore</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-400">Live Uptime</span>
          <span className="font-semibold text-emerald-500">99.98% • Optimal</span>
        </div>
      </div>
    </aside>
  );
}
