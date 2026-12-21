"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Cpu } from "lucide-react";
import {
  SiTypescript,
  SiNextdotjs,
  SiFlutter,
  SiDart,
  SiLaravel,
  SiPython,
  SiTailwindcss,
  SiSupabase,
  SiFirebase,
  SiPostgresql,
  SiDocker,
  SiGit,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface StatsSectionProps {
  onPlaySfx?: (type: RetroSfxType) => void;
}

interface SkillGroup {
  category: string;
  label: string;
  level: number;
  accent: "cyan" | "lavender";
}

interface GearItem {
  name: string;
  shortName: string;
  Icon: IconType;
  color: string;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "FRONTEND",
    label: "Next.js / React / TypeScript",
    level: 11,
    accent: "cyan",
  },
  {
    category: "MOBILE / FLUTTER",
    label: "Flutter / Dart / Offline-First",
    level: 11,
    accent: "lavender",
  },
  {
    category: "BACKEND",
    label: "Laravel / Node.js / Databases",
    level: 10,
    accent: "cyan",
  },
  {
    category: "AI / TOOLS",
    label: "Python / LLM / DevOps",
    level: 9,
    accent: "lavender",
  },
];

const EQUIPPED_GEAR: GearItem[] = [
  { name: "TypeScript", shortName: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Next.js", shortName: "Next.js", Icon: SiNextdotjs, color: "#F3E8FF" },
  { name: "Flutter", shortName: "Flutter", Icon: SiFlutter, color: "#45D1FD" },
  { name: "Dart", shortName: "Dart", Icon: SiDart, color: "#29B6F6" },
  { name: "Laravel", shortName: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
  { name: "Python", shortName: "Python", Icon: SiPython, color: "#FFD43B" },
  { name: "Tailwind CSS", shortName: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Supabase", shortName: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
  { name: "Firebase", shortName: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
  { name: "PostgreSQL", shortName: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Docker", shortName: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Git", shortName: "Git", Icon: SiGit, color: "#F05032" },
];

export function StatsSection({ onPlaySfx }: StatsSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scrollItemHorizontally = useCallback((index: number) => {
    const container = listRef.current;
    const item = itemRefs.current[index];
    if (!container || !item) return;

    const targetLeft =
      item.offsetLeft - container.clientWidth / 2 + item.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  // Auto-advance every 2500ms unless hovered/focused
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => {
        const next = (prev + 1) % EQUIPPED_GEAR.length;
        scrollItemHorizontally(next);
        return next;
      });
    }, 2500);

    return () => window.clearInterval(timer);
  }, [isPaused, timerResetKey, scrollItemHorizontally]);

  const selectGear = (nextIndex: number) => {
    const normalized =
      (nextIndex + EQUIPPED_GEAR.length) % EQUIPPED_GEAR.length;
    setSelectedIndex(normalized);
    setTimerResetKey((k) => k + 1);
    onPlaySfx?.("dpad");
    scrollItemHorizontally(normalized);
  };

  return (
    <section
      id="stats"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      {/* Section Header */}
      <div className="mb-8">
        <p className="font-pixel text-[9px] text-lavender tracking-widest mb-2">
          STAGE 02 {"//"} CHARACTER SHEET
        </p>
        <h2 className="font-pixel text-lg sm:text-2xl text-lilac">
          CHARACTER STATS &amp; EQUIPPED GEAR
        </h2>
      </div>

      {/* Stacked Full-Width Cards */}
      <div className="flex flex-col gap-8">
        {/* Top Card: SKILL MASTERY */}
        <div className="pixel-box w-full p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 border-b-2 border-pixel-border pb-3">
            <Cpu className="h-4 w-4 text-cyan-arcade" />
            <h3 className="font-pixel text-[10px] sm:text-xs text-cyan-arcade">
              SKILL MASTERY
            </h3>
          </div>

          <div className="space-y-5">
            {SKILL_GROUPS.map((group) => {
              const isCyan = group.accent === "cyan";
              return (
                <div key={group.category} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 font-pixel text-[8px] border ${
                          isCyan
                            ? "border-cyan-arcade/60 bg-cyan-arcade/10 text-cyan-arcade"
                            : "border-lavender/60 bg-lavender/10 text-lavender"
                        }`}
                      >
                        {group.category}
                      </span>
                      <span className="font-body text-sm sm:text-base font-medium text-lilac">
                        {group.label}
                      </span>
                    </div>
                    <span
                      className={`font-pixel text-[9px] ${
                        isCyan ? "text-cyan-arcade" : "text-lavender"
                      }`}
                    >
                      {group.level}/12
                    </span>
                  </div>

                  {/* Full-Width 12-Block Pixel Progress Bar */}
                  <div
                    className="grid grid-cols-12 gap-1.5 border-2 border-pixel-border bg-void p-1.5"
                    role="progressbar"
                    aria-valuenow={group.level}
                    aria-valuemin={0}
                    aria-valuemax={12}
                    aria-label={`${group.category} mastery ${group.level} out of 12`}
                  >
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-3.5 sm:h-4 ${
                          idx < group.level
                            ? isCyan
                              ? "bg-cyan-arcade"
                              : "bg-lavender"
                            : "bg-surface-light/60"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Card: EQUIPPED GEAR (Retro Item Selector Carousel) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="pixel-box w-full p-5 sm:p-6"
        >
          <h3 className="mb-5 border-b-2 border-pixel-border pb-3 font-pixel text-[10px] sm:text-xs text-lavender">
            EQUIPPED GEAR
          </h3>

          <div className="flex items-center gap-3">
            {/* Left Arrow Button */}
            <button
              type="button"
              onMouseEnter={() => onPlaySfx?.("hover")}
              onClick={() => selectGear(selectedIndex - 1)}
              aria-label="Previous gear item"
              className="arcade-btn arcade-btn-secondary flex h-12 w-11 shrink-0 items-center justify-center font-pixel text-sm text-cyan-arcade cursor-pointer"
            >
              ◄
            </button>

            {/* Horizontal Gear Slots (Scrollbar Hidden) */}
            <div
              ref={listRef}
              role="listbox"
              aria-label="Equipped gear items"
              className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto py-2 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {EQUIPPED_GEAR.map((gear, idx) => {
                const isSelected = idx === selectedIndex;
                const Icon = gear.Icon;
                return (
                  <button
                    key={gear.name}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    aria-label={gear.name}
                    onMouseEnter={() => onPlaySfx?.("hover")}
                    onClick={() => selectGear(idx)}
                    className={`relative flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2.5 bg-void p-2.5 cursor-pointer transition-transform active:translate-y-0.5 ${
                      isSelected
                        ? "border-2 border-cyan-arcade shadow-[0_0_16px_rgba(0,245,212,0.45)]"
                        : "border-2 border-pixel-border hover:border-lavender"
                    }`}
                  >
                    {/* Glowing Arcade Cyan Pixel Corner Brackets on Active Slot */}
                    {isSelected && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -left-1 h-2 w-2 bg-cyan-arcade"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 h-2 w-2 bg-cyan-arcade"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 -left-1 h-2 w-2 bg-cyan-arcade"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 -right-1 h-2 w-2 bg-cyan-arcade"
                        />
                      </>
                    )}

                    <Icon
                      className="h-8 w-8 shrink-0"
                      style={{ color: gear.color }}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-pixel text-[7px] leading-tight text-center ${
                        isSelected ? "text-cyan-arcade" : "text-lilac/85"
                      }`}
                    >
                      {gear.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow Button */}
            <button
              type="button"
              onMouseEnter={() => onPlaySfx?.("hover")}
              onClick={() => selectGear(selectedIndex + 1)}
              aria-label="Next gear item"
              className="arcade-btn arcade-btn-secondary flex h-12 w-11 shrink-0 items-center justify-center font-pixel text-sm text-cyan-arcade cursor-pointer"
            >
              ►
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
