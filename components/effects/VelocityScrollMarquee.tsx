"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  wrap,
} from "framer-motion";

interface ParallaxTextProps {
  children: string;
  baseVelocity: number;
  direction?: 1 | -1;
  className?: string;
}

function ParallaxText({
  children,
  baseVelocity = 2,
  direction = 1,
  className = "",
}: ParallaxTextProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });

  // Skew effect based on scroll velocity (inspired by arg.software & weflash.studio)
  const skewX = useTransform(smoothVelocity, [-1500, 1500], [-6, 6]);
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const prevTimeRef = useRef<number | null>(null);

  useAnimationFrame((time) => {
    if (prevTimeRef.current === null) {
      prevTimeRef.current = time;
      return;
    }
    const delta = (time - prevTimeRef.current) / 1000;
    prevTimeRef.current = time;

    let moveBy = direction * baseVelocity * delta * 14;

    const factor = velocityFactor.get();
    if (factor) {
      moveBy += direction * factor * delta * 22;
    }

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap py-1 select-none">
      <motion.div
        className={`flex whitespace-nowrap gap-8 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight will-change-transform ${className}`}
        style={{ x, skewX }}
      >
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
      </motion.div>
    </div>
  );
}

export default function VelocityScrollMarquee() {
  return (
    <div className="relative py-8 sm:py-12 overflow-hidden border-y border-border/30 bg-card/10 backdrop-blur-[2px]">
      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="space-y-2 sm:space-y-3">
        {/* Track 1: Flowing Left */}
        <ParallaxText
          baseVelocity={-1.6}
          direction={-1}
          className="text-foreground/80 font-bold"
        >
          FULL-STACK ARCHITECTURE • REACT NATIVE • DISTRIBUTED SYSTEMS • MACHINE LEARNING • FASTAPI • NEXT.JS 15 • PYTORCH • SCALABLE APIS •
        </ParallaxText>

        {/* Track 2: Flowing Right */}
        <ParallaxText
          baseVelocity={1.6}
          direction={1}
          className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-indigo-400 to-purple-400 font-bold"
        >
          PRODUCTION READY • HIGH THROUGHPUT • SYSTEM DESIGN • REAL-TIME AI • PERFORMANCE FIRST • RESILIENT BACKENDS • TAILWIND CSS •
        </ParallaxText>
      </div>
    </div>
  );
}
