"use client";

import { Cpu, ShieldCheck, Wifi, Sparkles } from "lucide-react";

const SKILL_BARS = [
  { name: "Next.js / React", level: 11, color: "bg-cyan-arcade" },
  { name: "Flutter / Dart", level: 11, color: "bg-magenta-retro" },
  { name: "Laravel / PHP", level: 10, color: "bg-lavender" },
  { name: "Python / AI", level: 9, color: "bg-cyan-arcade" },
  { name: "Supabase / Firebase", level: 10, color: "bg-lavender" },
];

const EQUIPPED_GEAR = [
  "TypeScript",
  "Next.js App Router",
  "Tailwind CSS",
  "Flutter & Riverpod",
  "Laravel",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "Docker",
  "WebSockets",
];

const PASSIVE_BUFFS = [
  {
    title: "Offline-First Architecture",
    desc: "Local SQLite/Hive persistence dengan auto-sync queue saat koneksi pulih.",
    icon: ShieldCheck,
  },
  {
    title: "Real-Time WebSockets",
    desc: "Sinkronisasi data instan untuk kolaborasi live, telemetry, dan notifikasi.",
    icon: Wifi,
  },
  {
    title: "AI Pipeline Integration",
    desc: "Streaming LLM responses, OCR on-device, dan automasi workflow cerdas.",
    icon: Sparkles,
  },
];

export function PlayerStats() {
  return (
    <section
      id="stats"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="mb-8">
        <p className="font-pixel text-[9px] text-lavender tracking-widest mb-2">
          STAGE 02 // CHARACTER SHEET
        </p>
        <h2 className="font-pixel text-lg sm:text-2xl text-lilac">
          PLAYER STATS &amp; EQUIPPED GEAR
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 8-Bit Segmented Skill Bars */}
        <div className="pixel-box p-6 lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2 border-b-2 border-pixel-border pb-3">
            <Cpu className="h-4 w-4 text-cyan-arcade" />
            <h3 className="font-pixel text-xs text-cyan-arcade">
              CORE ABILITIES [12-BLOCK METER]
            </h3>
          </div>

          <div className="space-y-4">
            {SKILL_BARS.map((skill) => (
              <div key={skill.name}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-body text-sm sm:text-base font-medium text-lilac">
                    {skill.name}
                  </span>
                  <span className="font-pixel text-[9px] text-lavender">
                    {skill.level}/12
                  </span>
                </div>
                <div
                  className="grid grid-cols-12 gap-1 bg-void p-1.5 border-2 border-pixel-border"
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={12}
                  aria-label={`${skill.name} mastery ${skill.level} out of 12`}
                >
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-3.5 sm:h-4 ${
                        idx < skill.level ? skill.color : "bg-surface-light/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Equipped Gear & Passive Buffs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Equipped Gear */}
          <div className="pixel-box p-6">
            <h3 className="font-pixel text-xs text-lavender border-b-2 border-pixel-border pb-3 mb-4">
              EQUIPPED GEAR
            </h3>
            <div className="flex flex-wrap gap-2">
              {EQUIPPED_GEAR.map((item) => (
                <span
                  key={item}
                  className="bg-surface-light border border-pixel-border px-2.5 py-1 font-pixel text-[8px] text-lilac hover:border-cyan-arcade hover:text-cyan-arcade transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Passive Buffs */}
          <div className="pixel-box p-6 flex-1">
            <h3 className="font-pixel text-xs text-magenta-retro border-b-2 border-pixel-border pb-3 mb-4">
              PASSIVE BUFFS
            </h3>
            <div className="space-y-4">
              {PASSIVE_BUFFS.map((buff) => {
                const Icon = buff.icon;
                return (
                  <div key={buff.title} className="flex items-start gap-3">
                    <div className="bg-surface-light border border-pixel-border p-2 shrink-0">
                      <Icon className="h-4 w-4 text-cyan-arcade" />
                    </div>
                    <div>
                      <div className="font-pixel text-[9px] text-lilac">
                        {buff.title}
                      </div>
                      <p className="mt-1 font-body text-sm text-lilac/75 leading-snug">
                        {buff.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
