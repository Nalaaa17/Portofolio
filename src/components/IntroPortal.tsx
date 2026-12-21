"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface IntroPortalProps {
  onComplete: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

const SPRITE_FRAMES = [
  "/images/intro-frame-1.png",
  "/images/intro-frame-2.png",
  "/images/intro-frame-3.png",
];

// Natural 16-bit NPC loop: normal -> aura glow -> normal -> blink
const FRAME_SEQUENCE = [0, 2, 0, 1];

const DIALOGUE_TEXT =
  "Halo! Aku Maulana Syahbana. Siap masuk ke dimensi game & lihat karya-karyaku?";

export function IntroPortal({ onComplete, onPlaySfx }: IntroPortalProps) {
  const [seqIndex, setSeqIndex] = useState(0);
  const [isHoveringPortal, setIsHoveringPortal] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [typedCount, setTypedCount] = useState(0);
  const [isWarping, setIsWarping] = useState(false);

  const activeFrame = FRAME_SEQUENCE[seqIndex];

  // Preload all 3 sprite frames to prevent flicker
  useEffect(() => {
    SPRITE_FRAMES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // 16-bit stepped sprite loop (faster when hovering the portal)
  useEffect(() => {
    if (isWarping) return;
    const intervalMs = isHoveringPortal ? 220 : 400;
    const timer = window.setInterval(() => {
      setSeqIndex((prev) => (prev + 1) % FRAME_SEQUENCE.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isHoveringPortal, isWarping]);

  // Typewriter effect for RPG dialogue
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= DIALOGUE_TEXT.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 24);

    return () => window.clearInterval(timer);
  }, []);

  const triggerWarp = useCallback(() => {
    if (isWarping) return;
    setIsWarping(true);
    onPlaySfx("warp");

    window.setTimeout(() => {
      onComplete();
    }, 800);
  }, [isWarping, onPlaySfx, onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerWarp();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerWarp]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isWarping) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(normX * 14),
      y: Math.round(normY * 10),
    });
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Enter Game World Intro"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 1 }}
      animate={isWarping ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.78, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-void bg-pixel-grid px-4 py-4 sm:py-6"
    >
      {/* Subtle CRT Scanline Atmosphere */}
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-20 opacity-35"
      />

      {/* Arcade Cyan Portal Warp Flash Overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={
          isWarping ? { opacity: [0, 0.88, 0] } : { opacity: 0 }
        }
        transition={{ duration: 0.78, times: [0, 0.45, 1] }}
        className="pointer-events-none fixed inset-0 z-30 bg-cyan-arcade"
      />

      {/* Main Intro Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={
          isWarping
            ? { opacity: 0, scale: 2.15 }
            : { opacity: 1, scale: 1 }
        }
        style={{ transformOrigin: "68% 48%" }}
        transition={
          isWarping
            ? { duration: 0.78, ease: "easeIn" }
            : { duration: 0.25, ease: "easeOut" }
        }
        className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-4 sm:gap-5"
      >
        {/* Top Pixel Status Label */}
        <div className="pixel-box-sm inline-flex items-center gap-2 bg-surface px-3 py-1.5">
          <span className="h-2 w-2 bg-cyan-arcade animate-blink-cursor" />
          <span className="font-pixel text-[8px] sm:text-[9px] text-cyan-arcade tracking-wider">
            PORTAL GATE READY
          </span>
        </div>

        {/* 3-Frame Stacked 16-Bit Sprite Stage with Subtle Mouse Parallax */}
        <div
          onMouseEnter={() => setIsHoveringPortal(true)}
          onMouseLeave={() => {
            setIsHoveringPortal(false);
            setParallax({ x: 0, y: 0 });
          }}
          className="w-full border-4 border-lavender bg-surface p-1.5 shadow-[0_0_28px_rgba(183,123,255,0.4),0_0_48px_rgba(0,245,212,0.18)]"
        >
          <div className="relative aspect-video w-full overflow-hidden border-2 border-cyan-arcade/80 bg-void">
            <div
              className="relative h-full w-full transition-transform duration-150 ease-out"
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
              }}
            >
              {SPRITE_FRAMES.map((src, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`Nalaa Portal Sprite Frame ${idx + 1}`}
                  loading="eager"
                  decoding="sync"
                  data-frame-index={idx}
                  data-active={activeFrame === idx ? "true" : "false"}
                  className={`pixelated absolute inset-0 h-full w-full object-cover ${
                    activeFrame === idx ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Interactive RPG Dialogue Box */}
        <div className="pixel-box-lavender w-full bg-surface p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between border-b-2 border-pixel-border pb-1.5">
            <span className="font-pixel text-[8px] sm:text-[9px] text-lavender">
              &gt; NPC: MAULANA SYAHBANA
            </span>
            <span className="font-pixel text-[8px] text-cyan-arcade">
              ENTER / SPACE
            </span>
          </div>

          <p className="font-vt text-xl sm:text-2xl leading-snug text-lilac min-h-[3.25rem]">
            {DIALOGUE_TEXT.slice(0, typedCount)}
            <span className="ml-1 inline-block h-4 w-2.5 translate-y-0.5 bg-cyan-arcade animate-blink-cursor" />
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={triggerWarp}
              disabled={isWarping}
              aria-label="Masuk ke dimensi game"
              className="arcade-btn arcade-btn-primary inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 font-pixel text-[9px] sm:text-[10px] cursor-pointer"
            >
              <span className={isWarping ? "" : "animate-blink-cursor"}>
                [ MASUK KE DIMENSI GAME ]
              </span>
            </button>

            <span className="font-pixel text-[8px] text-lilac/60">
              FRAME {activeFrame + 1}/3
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
