"use client";

let audioCtx: AudioContext | null = null;
let soundEnabled = false;

export function initSound(): boolean {
  if (typeof window === "undefined") return false;
  const saved = localStorage.getItem("portfolio_sound_fx");
  soundEnabled = saved === "true";
  return soundEnabled;
}

export function toggleSound(): boolean {
  if (typeof window === "undefined") return false;
  soundEnabled = !soundEnabled;
  localStorage.setItem("portfolio_sound_fx", soundEnabled ? "true" : "false");
  if (soundEnabled) {
    playMechanicalClick();
  }
  return soundEnabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function playMechanicalClick() {
  if (typeof window === "undefined" || !soundEnabled) return;

  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }

    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    if (!audioCtx) return;

    const now = audioCtx.currentTime;

    // Dual-stage click: crisp high-pitched transient + low mechanical thud
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.018);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(3, now);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.02);
  } catch {
    // Ignore audio context errors gracefully
  }
}
