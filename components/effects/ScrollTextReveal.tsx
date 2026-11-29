"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface WordProps {
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function Word({ children, range, progress }: WordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <span className="relative inline-block mr-2 sm:mr-3">
      <motion.span
        style={{ opacity }}
        className="transition-colors duration-150 text-foreground font-semibold inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ScrollTextRevealProps {
  text?: string;
  eyebrow?: string;
}

export default function ScrollTextReveal({
  text = "I architect and build resilient web applications, distributed backend services, and intelligent AI systems designed for scalable real-world performance.",
  eyebrow = "Engineering Statement",
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const words = text.split(" ");

  return (
    <section ref={containerRef} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="cinematic-container">
        {eyebrow && (
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-accent font-mono">
            <span className="w-6 h-px bg-accent/40" />
            {eyebrow}
          </div>
        )}
        <div className="max-w-4xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-snug tracking-tight text-foreground/20">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} range={[start, end]} progress={scrollYProgress}>
                {word}
              </Word>
            );
          })}
        </div>
      </div>
    </section>
  );
}
