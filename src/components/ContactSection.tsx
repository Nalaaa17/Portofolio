"use client";

import { Mail, Copy } from "lucide-react";
import { SiInstagram, SiThreads } from "react-icons/si";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface ContactSectionProps {
  onCopyEmail: (email: string) => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

const CONTACT_EMAIL = "alannnala17@gmail.com";
const GITHUB_URL = "https://github.com/Nalaaa17";
const LINKEDIN_URL = "https://linkedin.com/in/maulana-syahbana";
const INSTAGRAM_URL = "https://instagram.com/nalaaaalan";
const THREADS_URL = "https://www.threads.net/@nalaaaalan";

function PixelGithubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 text-lavender crisp-edges shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="8" height="2" />
      <rect x="3" y="4" width="10" height="6" />
      <rect x="5" y="10" width="6" height="2" />
      <rect x="4" y="12" width="2" height="2" />
      <rect x="10" y="12" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" fill="#0B0614" />
      <rect x="9" y="5" width="2" height="2" fill="#0B0614" />
    </svg>
  );
}

function PixelLinkedinIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 text-cyan-arcade crisp-edges shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="12"
        height="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="4" y="4" width="2" height="2" />
      <rect x="4" y="7" width="2" height="5" />
      <rect x="8" y="7" width="2" height="5" />
      <rect x="10" y="7" width="2" height="2" />
      <rect x="11" y="9" width="1" height="3" />
    </svg>
  );
}

export function ContactSection({
  onCopyEmail,
  onPlaySfx,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      {/* Section Header (aligned like Stage 01 & Stage 02) */}
      <div className="mb-8">
        <p className="font-pixel text-[9px] text-cyan-arcade tracking-widest mb-2">
          STAGE 03 {"//"} SAVE POINT
        </p>
        <h2 className="font-pixel text-lg sm:text-2xl text-lilac">CONTACT</h2>
      </div>

      {/* Full-Width RPG Contact Card matching StatsSection */}
      <div className="pixel-box-lavender w-full p-6 sm:p-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 border border-pixel-border bg-void px-3 py-1.5">
          <span className="h-2 w-2 bg-cyan-arcade animate-blink-cursor" />
          <span className="font-pixel text-[8px] text-cyan-arcade">
            GUILD QUEST BOARD: OPEN FOR COLLAB
          </span>
        </div>

        <p className="mx-auto max-w-xl font-vt text-2xl leading-snug text-lilac">
          &gt; Punya misi Full-Stack Web, Mobile Flutter APK, atau integrasi AI?
          Hubungi langsung lewat kanal di bawah ini.
        </p>

        {/* 2-Row Centered Social & Contact Buttons */}
        <div className="mt-7 flex flex-col items-center gap-4">
          {/* Row 1: GitHub, LinkedIn, Email */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => onPlaySfx("click")}
              className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] min-w-[144px] items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[9px]"
            >
              <PixelGithubIcon />
              <span>GITHUB</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => onPlaySfx("click")}
              className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] min-w-[144px] items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[9px]"
            >
              <PixelLinkedinIcon />
              <span>LINKEDIN</span>
            </a>

            <button
              type="button"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => {
                onPlaySfx("confirm");
                onCopyEmail(CONTACT_EMAIL);
              }}
              aria-label={`Copy email address ${CONTACT_EMAIL}`}
              className="arcade-btn arcade-btn-primary inline-flex min-h-[44px] min-w-[144px] items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[9px] cursor-pointer"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>EMAIL</span>
              <Copy className="h-3.5 w-3.5 shrink-0" />
            </button>
          </div>

          {/* Row 2: Instagram, Threads */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => onPlaySfx("click")}
              className="arcade-btn inline-flex min-h-[44px] min-w-[144px] items-center justify-center gap-2 bg-[#261445] px-4 py-2.5 font-pixel text-[9px] text-lilac shadow-[0_-3px_0_0_#FF4D8D,0_3px_0_0_#FF4D8D,-3px_0_0_0_#FF4D8D,3px_0_0_0_#FF4D8D,0_6px_0_0_rgba(0,0,0,0.65)] hover:-translate-y-0.5 hover:shadow-[0_-3px_0_0_#FF4D8D,0_3px_0_0_#FF4D8D,-3px_0_0_0_#FF4D8D,3px_0_0_0_#FF4D8D,0_8px_0_0_rgba(0,0,0,0.65),0_0_16px_rgba(255,77,141,0.45)] active:translate-y-[3px]"
            >
              <SiInstagram
                className="h-4 w-4 shrink-0 text-magenta-retro"
                aria-hidden="true"
              />
              <span>INSTAGRAM</span>
            </a>

            <a
              href={THREADS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => onPlaySfx("hover")}
              onClick={() => onPlaySfx("click")}
              className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] min-w-[144px] items-center justify-center gap-2 px-4 py-2.5 font-pixel text-[9px]"
            >
              <SiThreads
                className="h-4 w-4 shrink-0 text-lavender"
                aria-hidden="true"
              />
              <span>THREADS</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
