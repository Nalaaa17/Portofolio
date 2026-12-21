"use client";

import { Volume2, VolumeX, RotateCcw } from "lucide-react";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface NavbarProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
  onReplayIntro?: () => void;
}

const NAV_ITEMS = [
  { label: "START", href: "#start" },
  { label: "QUESTS", href: "#quests" },
  { label: "STATS", href: "#stats" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar({
  sfxEnabled,
  onToggleSfx,
  onPlaySfx,
  onReplayIntro,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-pixel-border bg-void/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Pixel Logo & Status */}
        <a
          href="#start"
          onMouseEnter={() => onPlaySfx("hover")}
          onClick={() => {
            onPlaySfx("click");
            onReplayIntro?.();
          }}
          className="flex items-center gap-3 group"
          aria-label="NALAA.DEV Home and Replay Intro"
        >
          <div className="pixel-box-sm flex h-9 w-9 shrink-0 items-center justify-center bg-surface-light">
            <span className="font-pixel text-[10px] text-cyan-arcade">&gt;_</span>
          </div>
          <div className="leading-tight">
            <div className="font-pixel text-[10px] sm:text-xs text-lilac group-hover:text-cyan-arcade transition-colors">
              NALAA.DEV
            </div>
            <div className="font-pixel text-[8px] text-lavender mt-1">
              LVL 21 <span className="text-cyan-arcade">{"//"}</span> DEV
            </div>
          </div>
        </a>

        {/* Center/Right: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => onPlaySfx("click")}
              className="font-pixel text-[10px] text-lilac/85 hover:text-cyan-arcade transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Replay Intro + SFX Toggle */}
        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => {
                onPlaySfx("click");
                onReplayIntro();
              }}
              aria-label="Replay intro portal"
              className="arcade-btn arcade-btn-secondary hidden sm:inline-flex items-center gap-1.5 px-3 py-2 font-pixel text-[8px] sm:text-[9px] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3 text-lavender" />
              <span>[ REPLAY INTRO ]</span>
            </button>
          )}

          <button
            type="button"
            onMouseEnter={() => onPlaySfx("hover")}
            onClick={() => {
              if (!sfxEnabled) {
                onToggleSfx();
              } else {
                onPlaySfx("click");
                onToggleSfx();
              }
            }}
            aria-label={
              sfxEnabled
                ? "Mute 8-bit sound effects"
                : "Enable 8-bit sound effects"
            }
            aria-pressed={sfxEnabled}
            className={`arcade-btn flex items-center gap-2 px-3 py-2 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
              sfxEnabled
                ? "arcade-btn-secondary"
                : "bg-surface text-lilac/60 pixel-box-sm"
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-cyan-arcade" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-magenta-retro" />
            )}
            <span>SFX: {sfxEnabled ? "ON" : "OFF"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t-2 border-pixel-border/70 bg-surface/90 px-2 py-2"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => onPlaySfx("click")}
            className="font-pixel text-[8px] text-lilac/85 hover:text-cyan-arcade px-2 py-1"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
