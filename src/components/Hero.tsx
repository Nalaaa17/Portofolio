"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Gamepad2, Mail } from "lucide-react";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface HeroProps {
  onPlaySfx: (type: RetroSfxType) => void;
}

const DIALOGUE_TEXT =
  "Greetings, Traveler! I'm Maulana Syahbana — a Full-Stack & Mobile Developer. I craft fast Next.js web quests and offline-first Flutter APKs. Ready to explore my world?";

const CORE_BADGES = ["NEXT.JS", "FLUTTER", "TYPESCRIPT", "TAILWIND"];

export function Hero({ onPlaySfx }: HeroProps) {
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
      className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24"
    >
      {/* Main Heading */}
      <h1
        className="mb-10 text-center font-pixel text-2xl sm:text-4xl md:text-5xl leading-relaxed text-lilac tracking-widest"
        style={{
          textShadow:
            "0 0 12px rgba(183, 123, 255, 0.35), 4px 4px 0px #3B1E66",
        }}
      >
        PORTOFOLIO
      </h1>

      {/* Symmetrical 2-Column RPG Character Card + Dialogue Layout */}
      <div className="grid w-full max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* Left: Pixel Profile / Avatar Card */}
        <div
          data-hero-card="profile"
          className="pixel-box p-6 lg:col-span-4 flex h-full flex-col justify-between gap-6"
        >
          <div className="flex flex-col items-center text-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avatar-pixel.png"
              alt="Maulana Syahbana Pixel Avatar"
              width={220}
              height={220}
              className="pixelated aspect-square w-full max-w-[220px] mx-auto object-cover"
            />

            <div className="space-y-1.5">
              <div className="font-pixel text-xs text-lilac">
                MAULANA SYAHBANA
              </div>
              <div className="font-pixel text-[9px] text-cyan-arcade">
                CLASS: FULL-STACK &amp; MOBILE
              </div>
              <div className="font-pixel text-[8px] text-lavender">
                GUILD: NALAA.DEV {"//"} LVL 21
              </div>
            </div>
          </div>

          {/* Retro HP & EXP Bars */}
          <div className="space-y-3 border-t-2 border-pixel-border pt-4">
            <div>
              <div className="mb-1 flex items-center justify-between font-pixel text-[8px]">
                <span className="text-magenta-retro">HP</span>
                <span className="text-lilac/85">999 / 999</span>
              </div>
              <div className="h-3 w-full border-2 border-pixel-border bg-void p-0.5">
                <div className="h-full w-full bg-magenta-retro" />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between font-pixel text-[8px]">
                <span className="text-cyan-arcade">EXP</span>
                <span className="text-lilac/85">8,420 / 10,000</span>
              </div>
              <div className="h-3 w-full border-2 border-pixel-border bg-void p-0.5">
                <div className="h-full w-[84%] bg-cyan-arcade" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive RPG Dialogue Box */}
        <div
          data-hero-card="dialogue"
          className="pixel-box p-6 lg:col-span-8 flex h-full flex-col justify-between gap-6"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-pixel-border pb-2.5">
              <span className="font-pixel text-[9px] sm:text-[10px] text-lavender">
                &gt; RPG DIALOGUE {"//"} P1: MAULANA SYAHBANA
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

            <p className="font-vt text-2xl sm:text-[26px] leading-snug text-lilac min-h-[6.5rem]">
              {DIALOGUE_TEXT.slice(0, displayedCount)}
              <span className="ml-1 inline-block h-5 w-3 translate-y-0.5 bg-cyan-arcade animate-blink-cursor" />
            </p>
          </div>

          <div className="space-y-5">
            {/* Compact Core Tech Badges */}
            <div className="border-t-2 border-pixel-border pt-4 flex flex-wrap items-center gap-2">
              {CORE_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="border border-pixel-border bg-void px-2.5 py-1 font-pixel text-[8px] text-cyan-arcade"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Full-Width Equal CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="#quests"
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => onPlaySfx("confirm")}
                className="arcade-btn arcade-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 px-5 py-3 font-pixel text-[9px] sm:text-[10px]"
              >
                <Gamepad2 className="h-4 w-4" />
                <span>[ START QUESTS ]</span>
              </a>

              <a
                href="#contact"
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => onPlaySfx("click")}
                className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 px-5 py-3 font-pixel text-[9px] sm:text-[10px]"
              >
                <Mail className="h-4 w-4 text-lavender" />
                <span>[ CONTACT ME ]</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
