"use client";

import { useCallback, useRef, useState } from "react";

export type RetroSfxType = "hover" | "click" | "dpad" | "confirm" | "eject" | "warp";

export function useRetroSfx(initialEnabled = true) {
  const [sfxEnabled, setSfxEnabled] = useState(initialEnabled);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playSfx = useCallback(
    (type: RetroSfxType) => {
      if (!sfxEnabled) return;
      const ctx = getContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      const playTone = (
        freq: number,
        duration: number,
        oscType: OscillatorType,
        startOffset = 0,
        gainValue = 0.08
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(gainValue, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + startOffset + duration
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration);
      };

      switch (type) {
        case "hover":
          playTone(880, 0.045, "square", 0, 0.04);
          break;
        case "click":
          playTone(520, 0.06, "square", 0, 0.07);
          break;
        case "dpad":
          playTone(340, 0.05, "triangle", 0, 0.09);
          break;
        case "confirm":
          playTone(523.25, 0.07, "square", 0, 0.07);
          playTone(659.25, 0.07, "square", 0.065, 0.07);
          playTone(783.99, 0.12, "square", 0.13, 0.08);
          break;
        case "eject": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(420, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.16);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.16);
          break;
        }
        case "warp": {
          // 8-bit ascending power-up arpeggio + portal sweep
          const notes = [392.0, 523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, idx) => {
            playTone(freq, 0.11, "square", idx * 0.065, 0.08);
          });
          const sweep = ctx.createOscillator();
          const sweepGain = ctx.createGain();
          sweep.type = "triangle";
          sweep.frequency.setValueAtTime(220, now + 0.15);
          sweep.frequency.exponentialRampToValueAtTime(1320, now + 0.68);
          sweepGain.gain.setValueAtTime(0.09, now + 0.15);
          sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
          sweep.connect(sweepGain);
          sweepGain.connect(ctx.destination);
          sweep.start(now + 0.15);
          sweep.stop(now + 0.72);
          break;
        }
      }
    },
    [sfxEnabled, getContext]
  );

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => !prev);
  }, []);

  return { sfxEnabled, toggleSfx, playSfx };
}
