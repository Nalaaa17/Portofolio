"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Download,
  Code2,
} from "lucide-react";
import { ProjectItem } from "@/types/project";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface HandheldModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

export function HandheldModal({
  project,
  onClose,
  onPlaySfx,
}: HandheldModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showStats, setShowStats] = useState(false);

  const screens = project?.screens ?? [];
  const totalSlides = screens.length;

  const handleNextSlide = useCallback(() => {
    if (totalSlides === 0) return;
    onPlaySfx("dpad");
    setShowStats(false);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides, onPlaySfx]);

  const handlePrevSlide = useCallback(() => {
    if (totalSlides === 0) return;
    onPlaySfx("dpad");
    setShowStats(false);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides, onPlaySfx]);

  const handleToggleStats = useCallback(() => {
    onPlaySfx("confirm");
    setShowStats((prev) => !prev);
  }, [onPlaySfx]);

  const handleEject = useCallback(() => {
    onPlaySfx("eject");
    onClose();
  }, [onPlaySfx, onClose]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "b" || e.key === "B") {
        e.preventDefault();
        handleEject();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevSlide();
      } else if (e.key === "a" || e.key === "A") {
        e.preventDefault();
        handleToggleStats();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, handleEject, handleNextSlide, handlePrevSlide, handleToggleStats]);

  if (!project) return null;

  const activeSlide = screens[slideIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="handheld-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleEject();
        }
      }}
    >
      {/* Game Boy Color Midnight Purple Body */}
      <div className="animate-modal-pop w-full max-w-md border-4 border-bezel-border bg-gradient-to-b from-[#2B154E] to-[#1A0C33] p-5 sm:p-6 rounded-t-xl rounded-b-[2.5rem] shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
        {/* Top Console Label */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full bg-magenta-retro animate-pulse shadow-[0_0_8px_#FF4D8D]"
              aria-hidden="true"
            />
            <span className="font-pixel text-[8px] text-lilac/80">
              NALAA-BOY COLOR
            </span>
          </div>
          <span className="font-pixel text-[8px] text-magenta-retro">
            {project.tag}
          </span>
        </div>

        {/* Backlit Screen Frame */}
        <div className="border-4 border-[#0B0614] bg-[#0B0614] p-3">
          <div className="relative min-h-[220px] overflow-hidden border-2 border-pixel-border bg-[#090412] p-4 shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] flex flex-col justify-between">
            <div className="crt-scanlines absolute inset-0 z-20" />
            <div className="crt-glare absolute inset-0 z-20" />

            <div className="relative z-10 flex-1 flex flex-col justify-between">
              {showStats ? (
                /* RPG ITEM STATS VIEW */
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-pixel-border pb-2">
                    <h3
                      id="handheld-modal-title"
                      className="font-pixel text-[10px] text-cyan-arcade"
                    >
                      {project.title}
                    </h3>
                    <span className="font-pixel text-[8px] text-lavender">
                      STATS
                    </span>
                  </div>
                  <p className="font-body text-xs text-lilac/80">
                    Role: <span className="text-lilac">{project.role}</span>
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.gear.map((tech) => (
                      <span
                        key={tech}
                        className="border border-pixel-border bg-surface px-1.5 py-0.5 font-pixel text-[7px] text-cyan-arcade"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1 font-body text-xs text-lilac/90 pt-1">
                    {project.buffs.map((buff) => (
                      <li key={buff} className="flex items-start gap-1.5">
                        <span className="text-magenta-retro">+</span>
                        <span>{buff}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* SCREEN SLIDE PREVIEW */
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-pixel-border pb-2">
                    <h3
                      id="handheld-modal-title"
                      className="font-pixel text-[10px] text-magenta-retro"
                    >
                      {project.title}
                    </h3>
                    <span className="font-pixel text-[8px] text-cyan-arcade">
                      {totalSlides > 0
                        ? `${slideIndex + 1}/${totalSlides}`
                        : "1/1"}
                    </span>
                  </div>

                  {/* Mockup Mobile App Screen */}
                  <div className="my-3 border-2 border-pixel-border bg-surface/80 p-3">
                    <div className="font-pixel text-[9px] text-cyan-arcade mb-1.5">
                      {activeSlide?.title ?? "APK PREVIEW"}
                    </div>
                    <p className="font-vt text-xl leading-snug text-lilac">
                      {activeSlide?.description ?? project.shortDesc}
                    </p>
                  </div>

                  {/* Pagination Dots */}
                  {totalSlides > 0 && (
                    <div
                      className="flex items-center justify-center gap-2 pt-1"
                      aria-label="Slide pagination"
                    >
                      {screens.map((slide, idx) => (
                        <button
                          key={slide.title}
                          type="button"
                          onClick={() => {
                            onPlaySfx("dpad");
                            setSlideIndex(idx);
                          }}
                          aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                          className={`h-2 w-2 cursor-pointer transition-colors ${
                            idx === slideIndex
                              ? "bg-cyan-arcade"
                              : "bg-pixel-border hover:bg-lavender"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Handheld Controls: D-Pad + A/B Buttons */}
        <div className="mt-6 flex items-center justify-between px-2">
          {/* 3x3 D-Pad */}
          <div
            className="grid h-28 w-28 grid-cols-3 grid-rows-3 gap-0.5"
            role="group"
            aria-label="Handheld D-Pad controls"
          >
            <div />
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="D-Pad Up (Previous slide)"
              className="flex items-center justify-center bg-[#120822] border-2 border-pixel-border text-lilac hover:text-cyan-arcade active:bg-pixel-border cursor-pointer"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <div />

            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="D-Pad Left (Previous slide)"
              className="flex items-center justify-center bg-[#120822] border-2 border-pixel-border text-lilac hover:text-cyan-arcade active:bg-pixel-border cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center justify-center bg-[#120822] border border-pixel-border/60">
              <span className="h-2.5 w-2.5 rounded-full bg-pixel-border" />
            </div>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="D-Pad Right (Next slide)"
              className="flex items-center justify-center bg-[#120822] border-2 border-pixel-border text-lilac hover:text-cyan-arcade active:bg-pixel-border cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div />
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="D-Pad Down (Next slide)"
              className="flex items-center justify-center bg-[#120822] border-2 border-pixel-border text-lilac hover:text-cyan-arcade active:bg-pixel-border cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
            <div />
          </div>

          {/* Tilted B and A Buttons */}
          <div className="flex items-center gap-4 -rotate-12 pr-2">
            <div className="flex flex-col items-center gap-1 translate-y-3">
              <button
                type="button"
                onClick={handleEject}
                aria-label="B button: Eject and close handheld"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-magenta-retro font-pixel text-xs text-white shadow-[0_4px_0_#4D0A23] active:translate-y-1 active:shadow-[0_1px_0_#4D0A23] cursor-pointer"
              >
                B
              </button>
              <span className="font-pixel text-[7px] text-lilac/70">EJECT</span>
            </div>

            <div className="flex flex-col items-center gap-1 -translate-y-2">
              <button
                type="button"
                onClick={handleToggleStats}
                aria-label="A button: Toggle between screen preview and RPG item stats"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-magenta-retro font-pixel text-xs text-white shadow-[0_4px_0_#4D0A23] active:translate-y-1 active:shadow-[0_1px_0_#4D0A23] cursor-pointer"
              >
                A
              </button>
              <span className="font-pixel text-[7px] text-lilac/70">STATS</span>
            </div>
          </div>
        </div>

        {/* SELECT & START Pill Buttons */}
        <div className="mt-6 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handleToggleStats}
            aria-label="SELECT button: Toggle stats view"
            className="flex flex-col items-center gap-1 cursor-pointer group"
          >
            <span className="h-3 w-12 -rotate-12 rounded-full border-2 border-pixel-border bg-[#120822] group-hover:border-cyan-arcade" />
            <span className="font-pixel text-[7px] text-lilac/70 group-hover:text-cyan-arcade">
              SELECT
            </span>
          </button>

          {project.apkDownloadUrl && (
            <a
              href={project.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlaySfx("confirm")}
              aria-label="START button: Download APK"
              className="flex flex-col items-center gap-1 group"
            >
              <span className="h-3 w-12 -rotate-12 rounded-full border-2 border-cyan-arcade bg-cyan-arcade/25 group-hover:bg-cyan-arcade" />
              <span className="font-pixel text-[7px] text-cyan-arcade">
                START / APK
              </span>
            </a>
          )}
        </div>

        {/* Bottom Action Links */}
        <div className="mt-5 flex items-center justify-center gap-3 border-t-2 border-pixel-border/60 pt-4">
          {project.apkDownloadUrl && (
            <a
              href={project.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlaySfx("confirm")}
              className="arcade-btn arcade-btn-primary inline-flex items-center gap-1.5 px-3 py-2 font-pixel text-[8px]"
            >
              <Download className="h-3 w-3" />
              <span>DOWNLOAD APK</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlaySfx("click")}
              className="arcade-btn arcade-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 font-pixel text-[8px]"
            >
              <Code2 className="h-3 w-3" />
              <span>VIEW REPO</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
