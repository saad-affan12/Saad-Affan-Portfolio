"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { initSound, toggleSound } from "@/lib/sound";

export default function SoundToggle({ className = "" }: { className?: string }) {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEnabled(initSound());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleToggle = () => {
    const newState = toggleSound();
    setEnabled(newState);
  };

  return (
    <button
      onClick={handleToggle}
      className={`p-1.5 rounded-full border border-border bg-card/60 hover:bg-card text-muted-foreground hover:text-foreground transition-all duration-200 active:scale-95 flex items-center justify-center ${className}`}
      title={enabled ? "Mute mechanical sounds" : "Enable tactile mechanical sounds"}
      aria-label="Toggle mechanical sound effects"
    >
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5 text-accent animate-pulse" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 opacity-60" />
      )}
    </button>
  );
}
