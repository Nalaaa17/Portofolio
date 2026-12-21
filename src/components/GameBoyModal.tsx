"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Download,
  Code2,
  X,
} from "lucide-react";
import { ProjectItem } from "@/types/project";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface GameBoyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

export function GameBoyModal({
  project,
  onClose,
  onPlaySfx,
}: GameBoyModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showTechStack, setShowTechStack] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screens = project?.screens ?? [];
  const totalSlides = screens.length;

  const handleNextSlide = useCallback(() => {
    if (totalSlides === 0) return;
    onPlaySfx("dpad");
    setShowTechStack(false);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides, onPlaySfx]);

  const handlePrevSlide = useCallback(() => {
    if (totalSlides === 0) return;
    onPlaySfx("dpad");
    setShowTechStack(false);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides, onPlaySfx]);

  const handleButtonA = useCallback(() => {
    onPlaySfx("confirm");
    setShowTechStack((prev) => !prev);
  }, [onPlaySfx]);

  const handleClose = useCallback(() => {
    onPlaySfx("eject");
    onClose();
  }, [onPlaySfx, onClose]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "b" || e.key === "B") {
        e.preventDefault();
        if (lightboxOpen) {
          onPlaySfx("click");
          setLightboxOpen(false);
        } else {
          handleClose();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevSlide();
      } else if (e.key === "a" || e.key === "A") {
        e.preventDefault();
        handleButtonA();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    project,
    lightboxOpen,
    onPlaySfx,
    handleClose,
    handleNextSlide,
    handlePrevSlide,
    handleButtonA,
  ]);

  if (!project) return null;

  const activeSlide = screens[slideIndex];

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-2 sm:p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="handheld-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            handleClose();
          }
        }}
      >
        {/* Enlarged Midnight Purple Handheld Console */}
        <div className="animate-modal-pop flex w-[95vw] max-w-lg max-h-[92vh] flex-col overflow-y-auto border-4 border-bezel-border bg-gradient-to-b from-[#2B154E] to-[#1A0C33] p-4 sm:p-6 rounded-t-xl rounded-b-[2.5rem] shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
          {/* Console Header */}
          <div className="mb-3 flex shrink-0 items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full bg-magenta-retro animate-pulse shadow-[0_0_8px_#FF4D8D]"
                aria-hidden="true"
              />
              <span className="font-pixel text-[8px] text-lilac/85">
                NALAA-BOY COLOR
              </span>
            </div>
            <div className="flex items-center gap-2">
              {project.status === "archived" && (
                <span className="border border-magenta-retro/70 bg-magenta-retro/15 px-1.5 py-0.5 font-pixel text-[7px] text-magenta-retro">
                  ARCHIVED
                </span>
              )}
              <span className="font-pixel text-[8px] text-magenta-retro">
                {project.tag}
              </span>
            </div>
          </div>

          {/* Backlit Screen Frame */}
          <div className="border-4 border-[#0B0614] bg-[#0B0614] p-2.5 sm:p-3">
            <div className="relative overflow-hidden border-2 border-pixel-border bg-[#090412] p-3 sm:p-4 shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] flex flex-col justify-between">
              {/* Subtle Scanlines (opacity-10) so mobile UI screenshots stay sharp */}
              <div className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-10" />
              <div className="crt-glare pointer-events-none absolute inset-0 z-20 opacity-20" />

              <div className="relative z-10 flex flex-col justify-between">
                {showTechStack ? (
                  /* TECH STACK VIEW (Button A) */
                  <div className="space-y-3 min-h-[260px]">
                    <div className="flex items-center justify-between border-b border-pixel-border pb-2">
                      <h3
                        id="handheld-modal-title"
                        className="font-pixel text-[10px] text-cyan-arcade"
                      >
                        {project.title}
                      </h3>
                      <span className="font-pixel text-[8px] text-lavender">
                        TECH STACK
                      </span>
                    </div>

                    <p className="font-body text-xs sm:text-sm text-lilac/85">
                      Role: <span className="text-lilac">{project.role}</span>
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.gear.map((tech) => (
                        <span
                          key={tech}
                          className="border border-pixel-border bg-surface px-2 py-0.5 font-pixel text-[7px] text-cyan-arcade"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-1.5 font-body text-xs sm:text-sm text-lilac/90 pt-1">
                      {project.buffs.map((buff) => (
                        <li key={buff} className="flex items-start gap-1.5">
                          <span className="text-magenta-retro">+</span>
                          <span>{buff}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  /* SCREENSHOT / FEATURE DEMO SLIDE VIEW */
                  <div className="flex flex-col justify-between">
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

                    <div className="my-2.5 border-2 border-pixel-border bg-surface/85 p-2.5 sm:p-3">
                      <div className="mb-1.5 flex items-center justify-between font-pixel text-[8px] sm:text-[9px] text-cyan-arcade">
                        <span>{activeSlide?.title ?? "APK FEATURE DEMO"}</span>
                        {activeSlide?.imageUrl && (
                          <span className="text-[7px] text-lavender">
                            TAP TO ZOOM
                          </span>
                        )}
                      </div>
                      {activeSlide?.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => {
                            onPlaySfx("click");
                            setLightboxOpen(true);
                          }}
                          aria-label={`Zoom ${project.title} screenshot`}
                          className="mt-1 flex w-full flex-col items-center gap-2 cursor-zoom-in"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={activeSlide.imageUrl}
                            alt={`${project.title} — ${activeSlide.title}`}
                            style={{ imageRendering: "auto" }}
                            className="max-h-[42vh] sm:max-h-[340px] w-auto border border-pixel-border bg-void object-contain"
                          />
                        </button>
                      ) : (
                        <p className="py-6 font-vt text-2xl leading-snug text-lilac">
                          {activeSlide?.description ?? project.shortDesc}
                        </p>
                      )}
                    </div>

                    {totalSlides > 0 && (
                      <div
                        className="flex items-center justify-center gap-2.5 pt-1"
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
                            aria-label={`Slide ${idx + 1}: ${slide.title}`}
                            className={`h-2.5 w-2.5 cursor-pointer transition-colors ${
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

          {/* Physical Controls: D-Pad + A/B Buttons */}
          <div className="mt-5 flex shrink-0 items-center justify-between px-1">
            {/* 3x3 D-Pad */}
            <div
              className="grid h-24 w-24 sm:h-28 sm:w-28 grid-cols-3 grid-rows-3 gap-0.5"
              role="group"
              aria-label="Handheld D-Pad controls"
            >
              <div />
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="D-Pad Up (Previous slide)"
                className="flex items-center justify-center border-2 border-pixel-border bg-[#120822] text-lilac hover:text-cyan-arcade active:translate-y-0.5 active:bg-pixel-border cursor-pointer"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <div />

              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="D-Pad Left (Previous slide)"
                className="flex items-center justify-center border-2 border-pixel-border bg-[#120822] text-lilac hover:text-cyan-arcade active:translate-y-0.5 active:bg-pixel-border cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-center border border-pixel-border/60 bg-[#120822]">
                <span className="h-2.5 w-2.5 rounded-full bg-pixel-border" />
              </div>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="D-Pad Right (Next slide)"
                className="flex items-center justify-center border-2 border-pixel-border bg-[#120822] text-lilac hover:text-cyan-arcade active:translate-y-0.5 active:bg-pixel-border cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div />
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="D-Pad Down (Next slide)"
                className="flex items-center justify-center border-2 border-pixel-border bg-[#120822] text-lilac hover:text-cyan-arcade active:translate-y-0.5 active:bg-pixel-border cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <div />
            </div>

            {/* Tilted B and A Buttons */}
            <div className="flex items-center gap-4 -rotate-12 pr-2">
              <div className="flex translate-y-3 flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="B button: Close handheld modal"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-magenta-retro font-pixel text-xs text-white shadow-[0_4px_0_#4D0A23] transition-transform active:translate-y-1 active:shadow-[0_1px_0_#4D0A23] cursor-pointer"
                >
                  B
                </button>
                <span className="font-pixel text-[7px] text-lilac/75">
                  CLOSE
                </span>
              </div>

              <div className="flex -translate-y-2 flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={handleButtonA}
                  aria-label="A button: Toggle Tech Stack details"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-magenta-retro font-pixel text-xs text-white shadow-[0_4px_0_#4D0A23] transition-transform active:translate-y-1 active:shadow-[0_1px_0_#4D0A23] cursor-pointer"
                >
                  A
                </button>
                <span className="font-pixel text-[7px] text-lilac/75">
                  STATS
                </span>
              </div>
            </div>
          </div>

          {/* SELECT & START Pill Buttons */}
          <div className="mt-5 flex shrink-0 items-center justify-center gap-6">
            <button
              type="button"
              onClick={handleButtonA}
              aria-label="SELECT button: Toggle Tech Stack details"
              className="group flex flex-col items-center gap-1 cursor-pointer active:translate-y-0.5"
            >
              <span className="h-3 w-12 -rotate-12 rounded-full border-2 border-pixel-border bg-[#120822] group-hover:border-cyan-arcade" />
              <span className="font-pixel text-[7px] text-lilac/75 group-hover:text-cyan-arcade">
                SELECT
              </span>
            </button>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="START button: Next slide"
              className="group flex flex-col items-center gap-1 cursor-pointer active:translate-y-0.5"
            >
              <span className="h-3 w-12 -rotate-12 rounded-full border-2 border-pixel-border bg-[#120822] group-hover:border-magenta-retro" />
              <span className="font-pixel text-[7px] text-lilac/75 group-hover:text-magenta-retro">
                START
              </span>
            </button>
          </div>

          {/* APK Action Links */}
          <div className="mt-4 flex shrink-0 flex-wrap items-center justify-center gap-3 border-t-2 border-pixel-border/60 pt-4">
            {project.apkDownloadUrl && (
              <a
                href={project.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onPlaySfx("confirm")}
                className="arcade-btn arcade-btn-primary inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 font-pixel text-[8px]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>[ DOWNLOAD APK ]</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onPlaySfx("click")}
                className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 font-pixel text-[8px]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>[ VIEW GITHUB ]</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Mobile Screenshot */}
      {lightboxOpen && activeSlide?.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} fullscreen preview`}
          onClick={() => {
            onPlaySfx("click");
            setLightboxOpen(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-void/95 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => {
              onPlaySfx("click");
              setLightboxOpen(false);
            }}
            aria-label="Close fullscreen preview"
            className="arcade-btn arcade-btn-danger fixed top-4 right-4 z-[61] inline-flex min-h-[44px] items-center gap-2 px-3 py-2 font-pixel text-[9px] cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span>[ CLOSE ]</span>
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeSlide.imageUrl}
            alt={`${project.title} fullscreen screenshot`}
            style={{ imageRendering: "auto" }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[95vw] border-2 border-cyan-arcade bg-void object-contain"
          />
        </div>
      )}
    </>
  );
}
