"use client";

import React, { useEffect, useRef } from "react";
import { useBackgroundState } from "@/components/providers/BackgroundStateProvider";

interface EngineeringBackgroundProps {
  isDark?: boolean;
}

export default function EngineeringBackground({ isDark = true }: EngineeringBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Floating glass panels refs
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel3Ref = useRef<HTMLDivElement>(null);
  const panel4Ref = useRef<HTMLDivElement>(null);

  // Gradient mesh blobs refs
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  // Light beam indicators (sliding glow points) refs
  const beamV1Ref = useRef<HTMLDivElement>(null);
  const beamV2Ref = useRef<HTMLDivElement>(null);
  const beamH1Ref = useRef<HTMLDivElement>(null);

  const { activeDiagram, workstationMode, searchFocused } = useBackgroundState();

  // Animation values stored in refs for 60 FPS performance without React re-renders
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollYRef = useRef(0);

  // Store background context state in ref
  const stateRef = useRef({ activeDiagram, workstationMode, searchFocused });
  useEffect(() => {
    stateRef.current = { activeDiagram, workstationMode, searchFocused };
  }, [activeDiagram, workstationMode, searchFocused]);

  // Track scroll position in ref
  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track mouse coordinates in ref
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinate offsets from the center of the window (-1 to 1)
      mouseRef.current.targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseRef.current.targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // requestAnimationFrame render loop
  useEffect(() => {
    // Only run continuous RAF and 3D transformations on desktop/fine-pointer screens to ensure 100% lag-free 60-120fps mobile performance
    if (typeof window !== "undefined" && (window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches)) {
      return;
    }

    let animationId: number;
    let time = 0;

    const render = () => {
      time += 0.0025;

      // Lerp mouse variables for zero-lag smooth motion
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.055;
      mouse.y += (mouse.targetY - mouse.y) * 0.055;

      const scrollY = scrollYRef.current;

      // Update Cursor Spotlight position dynamically on the container
      if (containerRef.current) {
        const clientX = (mouse.x * window.innerWidth / 2) + window.innerWidth / 2;
        const clientY = (mouse.y * window.innerHeight / 2) + window.innerHeight / 2;
        containerRef.current.style.setProperty("--mouse-x", `${clientX}px`);
        containerRef.current.style.setProperty("--mouse-y", `${clientY}px`);
      }

      // 1. ANIMATED GRADIENT MESH BLOBS (Layer 1)
      // Slow, sweeping elliptical trajectories
      const blob1X = Math.sin(time) * 140 + (mouse.x * 40);
      const blob1Y = Math.cos(time * 0.8) * 140 + (mouse.y * 40);
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${blob1X}px, ${blob1Y}px, 0)`;
      }

      const blob2X = Math.cos(time * 1.1) * 120 - (mouse.x * 50);
      const blob2Y = Math.sin(time * 0.9) * 120 - (mouse.y * 50);
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${blob2X}px, ${blob2Y}px, 0)`;
      }

      const blob3X = Math.sin(time * 0.7) * 90 + (mouse.x * 30);
      const blob3Y = Math.cos(time * 1.2) * 90 - (mouse.y * 30);
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${blob3X}px, ${blob3Y}px, 0)`;
      }

      // 2. SLIDING GLOW DOTS ON THE DATA HIGHWAYS (Layer 4)
      const slidingPos1 = ((time * 140) % 100);
      const slidingPos2 = (((time * 110) + 40) % 100);
      const slidingPos3 = (((time * 120) + 20) % 100);

      if (beamV1Ref.current) {
        beamV1Ref.current.style.top = `${slidingPos1}%`;
      }
      if (beamV2Ref.current) {
        beamV2Ref.current.style.top = `${slidingPos2}%`;
      }
      if (beamH1Ref.current) {
        beamH1Ref.current.style.left = `${slidingPos3}%`;
      }

      // 3. LAYERED PARALLAX GLASS PANELS (Layer 2 & 3)
      // Panel 1: Hero area
      if (panel1Ref.current) {
        const p1X = mouse.x * -25;
        const p1Y = (scrollY * 0.08) + (mouse.y * -25);
        const rotX = mouse.y * -5;
        const rotY = mouse.x * 5;
        panel1Ref.current.style.transform = `translate3d(${p1X}px, ${p1Y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      // Panel 2: Projects area
      if (panel2Ref.current) {
        const p2X = mouse.x * -16;
        const p2Y = (scrollY * 0.12) + (mouse.y * -16);
        const rotX = mouse.y * -3;
        const rotY = mouse.x * 3;
        panel2Ref.current.style.transform = `translate3d(${p2X}px, ${p2Y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      // Panel 3: Experience area
      if (panel3Ref.current) {
        const p3X = mouse.x * -20;
        const p3Y = (scrollY * 0.06) + (mouse.y * -20);
        const rotX = mouse.y * -4;
        const rotY = mouse.x * 4;
        panel3Ref.current.style.transform = `translate3d(${p3X}px, ${p3Y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      // Panel 4: Roadmap area
      if (panel4Ref.current) {
        const p4X = mouse.x * -10;
        const p4Y = (scrollY * 0.04) + (mouse.y * -10);
        const rotX = mouse.y * -2;
        const rotY = mouse.x * 2;
        panel4Ref.current.style.transform = `translate3d(${p4X}px, ${p4Y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 -z-10 overflow-hidden select-none pointer-events-none perspective-[1200px] transition-colors duration-500 ${
        isDark ? "bg-[#000000]" : "bg-[#F8FAFC]"
      }`}
    >
      {/* ----------------------------------------------------
          LAYER 0: ATMOSPHERIC SPOTLIGHTS
          ---------------------------------------------------- */}
      {/* Massive hero spotlight */}
      <div
        className="absolute inset-0 pointer-events-none will-change-transform transition-all duration-500"
        style={{
          background: isDark
            ? `radial-gradient(
                circle at center,
                rgba(124, 58, 237, 0.35) 0%,
                rgba(124, 58, 237, 0.15) 25%,
                rgba(124, 58, 237, 0.05) 50%,
                transparent 80%
              )`
            : `radial-gradient(
                circle at center,
                rgba(99, 102, 241, 0.12) 0%,
                rgba(59, 130, 246, 0.06) 25%,
                rgba(99, 102, 241, 0.02) 50%,
                transparent 80%
              )`,
        }}
        aria-hidden="true"
      />

      {/* Secondary bottom glow */}
      <div
        className="absolute inset-0 pointer-events-none will-change-transform transition-all duration-500"
        style={{
          background: isDark
            ? `radial-gradient(
                circle at bottom center,
                rgba(168, 85, 247, 0.18) 0%,
                transparent 70%
              )`
            : `radial-gradient(
                circle at bottom center,
                rgba(147, 197, 253, 0.14) 0%,
                transparent 70%
              )`,
        }}
        aria-hidden="true"
      />

      {/* Atmospheric depth fog */}
      <div
        className="absolute inset-0 pointer-events-none will-change-transform transition-all duration-500"
        style={{
          background: isDark
            ? `radial-gradient(
                ellipse at 30% 40%,
                rgba(124, 58, 237, 0.04) 0%,
                rgba(168, 85, 247, 0.03) 30%,
                transparent 60%
              )`
            : `radial-gradient(
                ellipse at 30% 40%,
                rgba(99, 102, 241, 0.04) 0%,
                rgba(147, 197, 253, 0.03) 30%,
                transparent 60%
              )`,
        }}
        aria-hidden="true"
      />

      {/* ----------------------------------------------------
          LAYER 1: ANIMATED GRADIENT MESH (Desktop Only)
          ---------------------------------------------------- */}
      <div
        className={`hidden md:block absolute inset-0 overflow-hidden filter blur-[120px] will-change-transform transition-all duration-500 ${
          isDark
            ? "opacity-20 mix-blend-screen"
            : "opacity-35 mix-blend-multiply"
        }`}
      >
        {/* Blob 1 */}
        <div
          ref={blob1Ref}
          className={`absolute -top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-br from-purple-600 to-violet-700 opacity-60"
              : "bg-gradient-to-br from-indigo-200 to-purple-200 opacity-50"
          }`}
        />
        {/* Blob 2 */}
        <div
          ref={blob2Ref}
          className={`absolute -bottom-1/4 -right-1/4 w-[55vw] h-[55vw] rounded-full transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-br from-violet-600 to-fuchsia-600 opacity-50"
              : "bg-gradient-to-br from-sky-200 to-blue-200 opacity-45"
          }`}
        />
        {/* Blob 3 */}
        <div
          ref={blob3Ref}
          className={`absolute top-1/3 left-1/3 w-[45vw] h-[45vw] rounded-full transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-br from-purple-500 to-violet-600 opacity-40"
              : "bg-gradient-to-br from-violet-200 to-indigo-200 opacity-40"
          }`}
        />
      </div>

      {/* ----------------------------------------------------
          THE SYSTEM GRID (AI STARTUP KIT GRID NET)
          ---------------------------------------------------- */}
      <div
        className={`absolute inset-0 bg-[size:60px_60px] pointer-events-none transition-opacity duration-500 ${
          isDark
            ? "opacity-[0.035] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]"
            : "opacity-[0.10] md:opacity-[0.35] bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]"
        }`}
      />

      {/* ----------------------------------------------------
          LAYER 4: AMBIENT DATA HIGHWAYS & LIGHT BEAMS (Desktop Only)
          ---------------------------------------------------- */}
      <div className="hidden md:block pointer-events-none">
        {/* Vertical Highway 1 */}
        <div
          className={`absolute top-0 left-[25vw] w-[1px] h-full pointer-events-none transition-colors duration-500 ${
            isDark ? "bg-white/[0.015]" : "bg-slate-900/[0.04]"
          }`}
        >
          <div
            ref={beamV1Ref}
            className={`absolute left-1/2 -translate-x-1/2 w-[3px] h-[80px] ${
              isDark
                ? "bg-gradient-to-b from-transparent via-[#7C3AED]/40 to-transparent"
                : "bg-gradient-to-b from-transparent via-[#6366f1]/50 to-transparent"
            }`}
          />
        </div>
        {/* Vertical Highway 2 */}
        <div
          className={`absolute top-0 left-[75vw] w-[1px] h-full pointer-events-none transition-colors duration-500 ${
            isDark ? "bg-white/[0.015]" : "bg-slate-900/[0.04]"
          }`}
        >
          <div
            ref={beamV2Ref}
            className={`absolute left-1/2 -translate-x-1/2 w-[3px] h-[80px] ${
              isDark
                ? "bg-gradient-to-b from-transparent via-[#8b5cf6]/40 to-transparent"
                : "bg-gradient-to-b from-transparent via-[#3b82f6]/50 to-transparent"
            }`}
          />
        </div>
        {/* Horizontal Highway 1 */}
        <div
          className={`absolute top-[35vh] left-0 w-full h-[1px] pointer-events-none transition-colors duration-500 ${
            isDark ? "bg-white/[0.015]" : "bg-slate-900/[0.04]"
          }`}
        >
          <div
            ref={beamH1Ref}
            className={`absolute top-1/2 -translate-y-1/2 w-[80px] h-[3px] ${
              isDark
                ? "bg-gradient-to-r from-transparent via-[#7C3AED]/40 to-transparent"
                : "bg-gradient-to-r from-transparent via-[#6366f1]/50 to-transparent"
            }`}
          />
        </div>
      </div>

      {/* ----------------------------------------------------
          LAYER 2 & 3: GLASSMORPHISM FLOATING PANELS & HOLOGRAPHIC SHEETS (Desktop Only)
          ---------------------------------------------------- */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden preserve-3d">
        
        {/* Panel 1: Hero area top-left */}
        <div
          ref={panel1Ref}
          className={`absolute top-[12vh] left-[5vw] w-[340px] h-[190px] rounded-2xl backdrop-blur-[16px] transition-all duration-300 ease-out will-change-transform ${
            isDark
              ? "border border-white/[0.07] bg-slate-900/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_12px_36px_rgba(0,0,0,0.5)]"
              : "border border-slate-900/[0.06] bg-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_36px_rgba(15,23,42,0.05)]"
          }`}
        >
          {/* Holographic grid sheet */}
          <div
            className={`absolute inset-0 rounded-2xl bg-[size:16px_16px] ${
              isDark
                ? "opacity-10 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]"
                : "opacity-[0.35] bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]"
            }`}
          />
          {/* Corner indicators */}
          <div className={`absolute top-2 left-2 w-1.5 h-1.5 border-t border-l ${isDark ? "border-white/20" : "border-slate-900/20"}`} />
          <div className={`absolute top-2 right-2 w-1.5 h-1.5 border-t border-r ${isDark ? "border-white/20" : "border-slate-900/20"}`} />
          <div className={`absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l ${isDark ? "border-white/20" : "border-slate-900/20"}`} />
          <div className={`absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r ${isDark ? "border-white/20" : "border-slate-900/20"}`} />
          {/* Engineering status code */}
          <div className={`absolute bottom-3 left-4 font-mono text-[8px] tracking-wider ${isDark ? "text-[#7C3AED]/40" : "text-indigo-600/60"}`}>
            LOC: [ 0x5F11 ] / DEV_CORE: LIVE
          </div>
          <div className={`absolute top-3 right-4 font-mono text-[8px] tracking-wider ${isDark ? "text-slate-400/40" : "text-slate-500/60"}`}>
            [ ENGINE_MOD ]
          </div>
        </div>

        {/* Panel 2: Projects area */}
        <div
          ref={panel2Ref}
          className={`absolute top-[52vh] right-[10vw] w-[280px] h-[170px] rounded-2xl backdrop-blur-[16px] transition-all duration-300 ease-out will-change-transform ${
            isDark
              ? "border border-white/[0.07] bg-slate-900/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_12px_36px_rgba(0,0,0,0.5)]"
              : "border border-slate-900/[0.06] bg-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_36px_rgba(15,23,42,0.05)]"
          }`}
        >
          <div
            className={`absolute inset-0 rounded-2xl bg-[size:20px_20px] ${
              isDark
                ? "opacity-10 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]"
                : "opacity-[0.35] bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]"
            }`}
          />
          <div className={`absolute top-3 left-4 font-mono text-[8px] tracking-wider ${isDark ? "text-[#7C3AED]/45" : "text-indigo-600/60"}`}>
            [ ECOSYSTEM_MAP_09 ]
          </div>
          {/* Simplified vector schematic */}
          <div className={`absolute inset-0 flex items-center justify-center ${isDark ? "opacity-20" : "opacity-35"}`}>
            <svg width="100" height="40" viewBox="0 0 100 40" fill="none">
              <circle cx="20" cy="20" r="8" stroke={isDark ? "#FFF" : "#475569"} strokeWidth="1" />
              <circle cx="50" cy="20" r="8" stroke={isDark ? "#FFF" : "#475569"} strokeWidth="1" />
              <circle cx="80" cy="20" r="8" stroke={isDark ? "#FFF" : "#475569"} strokeWidth="1" />
              <path d="M28 20 L42 20 M58 20 L72 20" stroke={isDark ? "#FFF" : "#475569"} strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* Panel 3: Experience area */}
        <div
          ref={panel3Ref}
          className={`absolute top-[105vh] left-[8vw] w-[320px] h-[190px] rounded-2xl backdrop-blur-[16px] transition-all duration-300 ease-out will-change-transform ${
            isDark
              ? "border border-white/[0.07] bg-slate-900/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_12px_36px_rgba(0,0,0,0.5)]"
              : "border border-slate-900/[0.06] bg-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_36px_rgba(15,23,42,0.05)]"
          }`}
        >
          <div
            className={`absolute inset-0 rounded-2xl bg-[size:10px_10px] ${
              isDark
                ? "opacity-[0.08] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)]"
                : "opacity-[0.25] bg-[radial-gradient(circle,rgba(15,23,42,0.08)_1px,transparent_1px)]"
            }`}
          />
          <div className={`absolute top-4 left-5 font-mono text-[8px] tracking-wider ${isDark ? "text-[#7C3AED]/40" : "text-indigo-600/60"}`}>
            // WORKFLOW_TIMELINE
          </div>
          <div className={`absolute bottom-4 left-5 font-mono text-[8px] ${isDark ? "text-[#7C3AED]/40" : "text-indigo-600/60"}`}>
            SYSTEM_STATUS: OK
          </div>
        </div>

        {/* Panel 4: Roadmap area */}
        <div
          ref={panel4Ref}
          className={`absolute top-[162vh] right-[10vw] w-[300px] h-[160px] rounded-2xl backdrop-blur-[12px] transition-all duration-300 ease-out will-change-transform ${
            isDark
              ? "border border-white/[0.06] bg-slate-900/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.07),0_10px_30px_rgba(0,0,0,0.4)]"
              : "border border-slate-900/[0.06] bg-white/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_10px_30px_rgba(15,23,42,0.04)]"
          }`}
        >
          <div
            className={`absolute inset-0 rounded-2xl bg-[size:16px_16px] ${
              isDark
                ? "opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]"
                : "opacity-[0.3] bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]"
            }`}
          />
          <div className={`absolute top-4 left-5 font-mono text-[8px] tracking-wider ${isDark ? "text-[#7C3AED]/40" : "text-indigo-600/60"}`}>
            ROADMAP_INDEX_v4
          </div>
        </div>

      </div>

      {/* ----------------------------------------------------
          LAYER 6: DEPTH FOG & NOISE OVERLAY
          ---------------------------------------------------- */}
      {/* Matte noise texture */}
      <div className={`absolute inset-0 pointer-events-none ${isDark ? "noise-overlay opacity-[0.012]" : "opacity-[0.006]"}`} />

      {/* Radial vignette fade for edge contrast */}
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
          isDark
            ? "bg-[radial-gradient(circle_at_center,transparent_35%,#000000_95%)]"
            : "bg-[radial-gradient(circle_at_center,transparent_55%,rgba(241,245,249,0.7)_95%)]"
        }`}
      />

      {/* ----------------------------------------------------
          LAYER 5: CURSOR SPOTLIGHT
          ---------------------------------------------------- */}
      <div
        className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${
          isDark
            ? "bg-[radial-gradient(circle_550px_at_var(--mouse-x)_var(--mouse-y),rgba(124,58,237,0.045),transparent_100%)]"
            : "bg-[radial-gradient(circle_550px_at_var(--mouse-x)_var(--mouse-y),rgba(99,102,241,0.045),transparent_100%)]"
        }`}
      />
    </div>
  );
}
