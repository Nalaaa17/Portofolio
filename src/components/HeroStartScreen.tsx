"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Gamepad2, BarChart3 } from "lucide-react";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface HeroStartScreenProps {
  onPlaySfx: (type: RetroSfxType) => void;
}

const DIALOGUE_TEXT =
  "Greetings, Player! I'm Maulana Syahbana (Nalaa) — a Full-Stack Web & Flutter Mobile Developer. I craft fast web quests and offline-first mobile APKs. Insert a cartridge below to play!";

export function HeroStartScreen({ onPlaySfx }: HeroStartScreenProps) {
  const [displayedCount, setDisplayedCount] = useState(0);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= DIALOGUE_TEXT.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 22);

    return () => window.clearInterval(timer);
  }, [replaySeed]);

  const handleReplay = () => {
    onPlaySfx("click");
    setDisplayedCount(0);
    setReplaySeed((prev) => prev + 1);
  };

  return (
    <section
      id="start"
      className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-24"
    >
      {/* Blinking Status Pill */}
      <div className="pixel-box-sm mb-8 inline-flex items-center gap-2.5 bg-surface-light px-4 py-2">
        <span className="h-2.5 w-2.5 bg-cyan-arcade animate-blink-cursor" />
        <span className="font-pixel text-[8px] sm:text-[10px] text-cyan-arcade tracking-wider">
          PRESS START // INSERT CARTRIDGE TO PLAY
        </span>
      </div>

      {/* Main Neon Title */}
      <h1
        className="font-pixel text-xl sm:text-3xl md:text-4xl leading-relaxed text-lilac tracking-wide"
        style={{
          textShadow:
            "0 0 18px rgba(183, 123, 255, 0.7), 4px 4px 0px #3B1E66",
        }}
      >
        NALAA.DEV <span className="text-lavender">{"//"}</span>{" "}
        <span className="text-cyan-arcade">PIXEL PORTFOLIO</span>
      </h1>

      <p className="mt-4 font-body text-base sm:text-lg text-lilac/80 max-w-2xl">
        Full-Stack Web Quests &amp; Flutter Mobile APKs packaged as interactive
        retro game cartridges.
      </p>

      {/* Interactive RPG Dialogue Box */}
      <div className="pixel-box-lavender mt-10 w-full max-w-3xl p-5 sm:p-7 text-left">
        <div className="mb-3 flex items-center justify-between gap-2 border-b-2 border-pixel-border pb-2">
          <span className="font-pixel text-[9px] sm:text-[10px] text-lavender">
            &gt; NPC: NALAA [LV.21]
          </span>
          <button
            type="button"
            onClick={handleReplay}
            onMouseEnter={() => onPlaySfx("hover")}
            aria-label="Replay introduction dialogue"
            className="inline-flex items-center gap-1.5 font-pixel text-[8px] sm:text-[9px] text-cyan-arcade hover:text-lilac cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>[ REPLAY ]</span>
          </button>
        </div>

        <p className="font-vt text-2xl sm:text-[26px] leading-snug text-lilac min-h-[5.5rem]">
          {DIALOGUE_TEXT.slice(0, displayedCount)}
          <span className="ml-1 inline-block h-5 w-3 translate-y-0.5 bg-cyan-arcade animate-blink-cursor" />
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
        <a
          href="#cartridges"
          onMouseEnter={() => onPlaySfx("hover")}
          onClick={() => onPlaySfx("confirm")}
          className="arcade-btn arcade-btn-primary inline-flex items-center gap-2.5 px-6 py-3.5 font-pixel text-[10px] sm:text-xs"
        >
          <Gamepad2 className="h-4 w-4" />
          <span>SELECT CARTRIDGE</span>
        </a>
        <a
          href="#stats"
          onMouseEnter={() => onPlaySfx("hover")}
          onClick={() => onPlaySfx("click")}
          className="arcade-btn arcade-btn-secondary inline-flex items-center gap-2.5 px-6 py-3.5 font-pixel text-[10px] sm:text-xs"
        >
          <BarChart3 className="h-4 w-4 text-lavender" />
          <span>PLAYER STATS</span>
        </a>
      </div>
    </section>
  );
}
