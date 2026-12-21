"use client";

import { Mail, Copy } from "lucide-react";
import { RetroSfxType } from "@/hooks/useRetroSfx";

function PixelGithubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 text-lavender crisp-edges"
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
      className="h-4 w-4 text-cyan-arcade crisp-edges"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="4" width="2" height="2" />
      <rect x="4" y="7" width="2" height="5" />
      <rect x="8" y="7" width="2" height="5" />
      <rect x="10" y="7" width="2" height="2" />
      <rect x="11" y="9" width="1" height="3" />
    </svg>
  );
}

interface SavePointFooterProps {
  onCopyEmail: (email: string) => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

const CONTACT_EMAIL = "maulana.nalaa@gmail.com";

export function SavePointFooter({
  onCopyEmail,
  onPlaySfx,
}: SavePointFooterProps) {
  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6"
    >
      <div className="pixel-box-lavender p-6 sm:p-10 text-center">
        <div className="inline-flex items-center gap-2 bg-surface-light border border-pixel-border px-3 py-1.5 mb-5">
          <span className="h-2 w-2 bg-cyan-arcade animate-blink-cursor" />
          <span className="font-pixel text-[8px] sm:text-[9px] text-cyan-arcade">
            SAVE POINT REACHED
          </span>
        </div>

        <h2 className="font-pixel text-lg sm:text-2xl text-lilac">
          CONTINUE? <span className="text-lavender">{"//"}</span> CONTACT
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-body text-base text-lilac/80">
          Tertarik berkolaborasi untuk proyek Full-Stack Web, Mobile Flutter APK,
          atau AI integration? Pilih jalur komunikasi di bawah ini.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://github.com/nalaa-dev"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => onPlaySfx("hover")}
            onClick={() => onPlaySfx("click")}
            className="arcade-btn arcade-btn-secondary inline-flex items-center gap-2 px-5 py-3 font-pixel text-[9px] sm:text-[10px]"
          >
            <PixelGithubIcon />
            <span>GITHUB</span>
          </a>

          <a
            href="https://linkedin.com/in/maulana-syahbana"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => onPlaySfx("hover")}
            onClick={() => onPlaySfx("click")}
            className="arcade-btn arcade-btn-secondary inline-flex items-center gap-2 px-5 py-3 font-pixel text-[9px] sm:text-[10px]"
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
            className="arcade-btn arcade-btn-primary inline-flex items-center gap-2 px-5 py-3 font-pixel text-[9px] sm:text-[10px] cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            <span>COPY EMAIL</span>
            <Copy className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-10 font-pixel text-[8px] text-lilac/50">
          © 2026 NALAA.DEV // BUILT WITH NEXT.JS, TAILWIND &amp; 8-BIT PIXELS
        </p>
      </div>
    </footer>
  );
}
