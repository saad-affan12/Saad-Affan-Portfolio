"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

export default function InitialLoader() {
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 1. Check if user already saw the loader or prefers reduced motion
    try {
      if (typeof window !== "undefined") {
        if (sessionStorage.getItem("portfolio-loaded") === "true") {
          setShow(false);
          return;
        }
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setShow(false);
          sessionStorage.setItem("portfolio-loaded", "true");
          return;
        }
      }
    } catch {}

    setReady(true);

    // 2. Smooth and quick progression (max 600ms)
    const duration = 600;
    const intervalTime = 15;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setShow(false);
          try {
            sessionStorage.setItem("portfolio-loaded", "true");
          } catch {}
        }, 150);
      }
    }, intervalTime);

    // 3. Safety hard timeout: under NO circumstance let loader block longer than 900ms
    const safetyTimeout = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("portfolio-loaded", "true");
      } catch {}
    }, 900);

    return () => {
      clearInterval(timer);
      clearTimeout(safetyTimeout);
    };
  }, []);

  const logoLetters = ["M", "S", "A"];

  return (
    <AnimatePresence>
      {show && ready && (
        <motion.div
          className="fixed inset-0 z-[200] overflow-hidden pointer-events-none"
        >
          {/* Top Panel Sliding Up */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className={`absolute top-0 left-0 w-full h-1/2 bg-[#030712] border-b border-white/[0.03] ${
              progress === 100 ? "pointer-events-none" : "pointer-events-auto"
            }`}
          />

          {/* Bottom Panel Sliding Down */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className={`absolute bottom-0 left-0 w-full h-1/2 bg-[#030712] border-t border-white/[0.03] ${
              progress === 100 ? "pointer-events-none" : "pointer-events-auto"
            }`}
          />

          {/* Main Loader Contents */}
          <motion.div
            exit={{ opacity: 0, y: -30, filter: "blur(6px)" }}
            transition={{ duration: 0.3, ease }}
            className={`absolute inset-0 flex flex-col items-center justify-center z-[210] ${
              progress === 100 ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            <div className="space-y-6 text-center select-none">
              {/* Staggered Logo Letters */}
              <div className="flex gap-2 justify-center items-center">
                {logoLetters.map((letter, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.5,
                      ease,
                      delay: idx * 0.08,
                    }}
                    className="text-6xl sm:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-500 drop-shadow-sm"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Progress Percentage Counter */}
              <div className="relative w-48 mx-auto space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                  <span>loading system</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-purple-500"
                    initial={{ width: "0%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.08, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
