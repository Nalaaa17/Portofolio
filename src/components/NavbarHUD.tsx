"use client";

import { Volume2, VolumeX } from "lucide-react";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface NavbarHUDProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

const NAV_ITEMS = [
  { label: "START", href: "#start" },
  { label: "CARTRIDGES", href: "#cartridges" },
  { label: "STATS", href: "#stats" },
  { label: "CONTACT", href: "#contact" },
];

export function NavbarHUD({
  sfxEnabled,
  onToggleSfx,
  onPlaySfx,
}: NavbarHUDProps) {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-pixel-border bg-void/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Player HUD Badge */}
        <a
          href="#start"
          onClick={() => onPlaySfx("click")}
          className="flex items-center gap-3 group"
          aria-label="Back to top start screen"
        >
          <div className="pixel-box-sm flex h-10 w-10 shrink-0 items-center justify-center bg-surface-light p-1">
            <svg
              viewBox="0 0 16 16"
              className="h-7 w-7 crisp-edges"
              aria-hidden="true"
            >
              <rect x="4" y="2" width="8" height="2" fill="#B77BFF" />
              <rect x="3" y="4" width="10" height="2" fill="#B77BFF" />
              <rect x="4" y="6" width="8" height="5" fill="#F3E8FF" />
              <rect x="5" y="7" width="2" height="2" fill="#0B0614" />
              <rect x="9" y="7" width="2" height="2" fill="#0B0614" />
              <rect x="6" y="10" width="4" height="1" fill="#FF4D8D" />
              <rect x="3" y="11" width="10" height="4" fill="#00F5D4" />
              <rect x="6" y="12" width="4" height="3" fill="#3B1E66" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-pixel text-[10px] sm:text-xs text-lilac group-hover:text-cyan-arcade">
              P1: NALAA
            </div>
            <div className="font-pixel text-[8px] text-cyan-arcade mt-1">
              LV.21 DEV
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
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

        {/* SFX Toggle */}
        <button
          type="button"
          onClick={() => {
            if (!sfxEnabled) {
              onToggleSfx();
            } else {
              onPlaySfx("click");
              onToggleSfx();
            }
          }}
          aria-label={sfxEnabled ? "Mute 8-bit sound effects" : "Enable 8-bit sound effects"}
          aria-pressed={sfxEnabled}
          className={`arcade-btn flex items-center gap-2 px-3 py-2 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
            sfxEnabled ? "arcade-btn-secondary" : "bg-surface text-lilac/60 pixel-box-sm"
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
