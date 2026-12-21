"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  Code2,
  Power,
  Terminal,
  Shield,
  Maximize2,
  X,
} from "lucide-react";
import { ProjectItem } from "@/types/project";
import { RetroSfxType } from "@/hooks/useRetroSfx";

interface CrtModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

type CRTMode = "preview" | "stats";

export function CrtModal({ project, onClose, onPlaySfx }: CrtModalProps) {
  const [mode, setMode] = useState<CRTMode>("preview");
  const [showIframe, setShowIframe] = useState(false);
  const [sandboxRuns, setSandboxRuns] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          onPlaySfx("click");
          setLightboxOpen(false);
        } else {
          onPlaySfx("eject");
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, lightboxOpen, onClose, onPlaySfx]);

  if (!project) return null;

  const isArchived = project.status === "archived";
  const canShowLive = Boolean(
    project.liveUrl && !isArchived && project.status !== "source-only"
  );

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-2 sm:p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crt-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onPlaySfx("eject");
            onClose();
          }
        }}
      >
        {/* Enlarged Retro CRT Monitor Bezel */}
        <div className="animate-modal-pop flex w-[95vw] max-w-6xl max-h-[92vh] flex-col border-4 border-bezel-border bg-bezel p-4 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          {/* Top Bezel Header: Power LED + Screen Tabs */}
          <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full bg-cyan-arcade animate-pulse shadow-[0_0_10px_#00F5D4]"
                aria-hidden="true"
              />
              <span className="font-pixel text-[9px] sm:text-[10px] text-lavender">
                CRT-WEB MONITOR {"//"} {project.tag}
              </span>
              {isArchived && (
                <span className="border border-magenta-retro/70 bg-magenta-retro/15 px-2 py-0.5 font-pixel text-[7px] text-magenta-retro">
                  ARCHIVED
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "preview"}
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => {
                  onPlaySfx("click");
                  setMode("preview");
                }}
                className={`min-h-[44px] px-3 py-2 font-pixel text-[8px] sm:text-[9px] cursor-pointer border-2 transition-transform active:translate-y-0.5 ${
                  mode === "preview"
                    ? "border-cyan-arcade bg-cyan-arcade text-void"
                    : "border-pixel-border bg-surface text-lilac hover:border-lavender"
                }`}
              >
                [ INTERACTIVE PREVIEW ]
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "stats"}
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => {
                  onPlaySfx("click");
                  setMode("stats");
                }}
                className={`min-h-[44px] px-3 py-2 font-pixel text-[8px] sm:text-[9px] cursor-pointer border-2 transition-transform active:translate-y-0.5 ${
                  mode === "stats"
                    ? "border-cyan-arcade bg-cyan-arcade text-void"
                    : "border-pixel-border bg-surface text-lilac hover:border-lavender"
                }`}
              >
                [ ITEM STATS ]
              </button>
            </div>
          </div>

          {/* Inner Scrollable CRT Screen */}
          <div className="relative flex-1 overflow-y-auto border-4 border-[#05020A] bg-[#090412] p-4 sm:p-6 shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
            {/* Subtle Scanlines (opacity-10 so bright UI screenshots stay crisp) */}
            <div className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-10" />
            <div className="crt-glare pointer-events-none absolute inset-0 z-20 opacity-25" />

            <div className="relative z-10 flex flex-col gap-4">
              {mode === "preview" ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-pixel-border pb-3">
                    <div>
                      <h3
                        id="crt-modal-title"
                        className="font-pixel text-sm sm:text-base text-cyan-arcade"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 font-body text-xs sm:text-sm text-lilac/75">
                        {project.role} ({project.year})
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.previewImage && !showIframe && (
                        <button
                          type="button"
                          onClick={() => {
                            onPlaySfx("click");
                            setLightboxOpen(true);
                          }}
                          className="inline-flex min-h-[44px] items-center gap-1.5 border border-pixel-border bg-surface-light px-3 py-1.5 font-pixel text-[8px] text-cyan-arcade hover:border-cyan-arcade cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>ZOOM FULL</span>
                        </button>
                      )}
                      {canShowLive && (
                        <button
                          type="button"
                          onClick={() => {
                            onPlaySfx("click");
                            setShowIframe((prev) => !prev);
                          }}
                          className="min-h-[44px] border border-pixel-border bg-surface-light px-3 py-1.5 font-pixel text-[8px] text-lavender hover:border-cyan-arcade hover:text-cyan-arcade cursor-pointer"
                        >
                          {showIframe ? "USE SCREENSHOT" : "TRY IFRAME"}
                        </button>
                      )}
                    </div>
                  </div>

                  {showIframe && canShowLive && project.liveUrl ? (
                    <div className="h-[55vh] w-full border-2 border-pixel-border bg-void">
                      <iframe
                        src={project.liveUrl}
                        title={`${project.title} live preview`}
                        className="h-full w-full"
                        loading="lazy"
                      />
                    </div>
                  ) : project.previewImage ? (
                    /* Full-Width Crisp Project Screenshot */
                    <button
                      type="button"
                      onClick={() => {
                        onPlaySfx("click");
                        setLightboxOpen(true);
                      }}
                      aria-label={`Open ${project.title} fullscreen preview`}
                      className="group relative flex h-[48vh] sm:h-[58vh] w-full items-center justify-center overflow-hidden border-2 border-pixel-border bg-void cursor-zoom-in"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview screenshot`}
                        style={{ imageRendering: "auto" }}
                        className="h-full w-full object-contain"
                      />
                      <span className="pointer-events-none absolute bottom-3 right-3 border border-pixel-border bg-void/90 px-2.5 py-1 font-pixel text-[8px] text-cyan-arcade opacity-0 transition-opacity group-hover:opacity-100">
                        CLICK TO ZOOM
                      </span>
                    </button>
                  ) : (
                    /* Interactive Mini-UI Sandbox for projects without screenshot */
                    <div className="border-2 border-pixel-border bg-surface/80 p-5 flex flex-col justify-between gap-4 min-h-[260px]">
                      <div className="flex items-center justify-between border-b border-pixel-border pb-2">
                        <span className="inline-flex items-center gap-2 font-pixel text-[8px] text-cyan-arcade">
                          <Terminal className="h-3.5 w-3.5" />
                          MINI SANDBOX
                        </span>
                        <span className="font-pixel text-[8px] text-lavender">
                          ONLINE
                        </span>
                      </div>

                      <div className="font-vt text-2xl leading-snug text-lilac space-y-2">
                        <p className="text-cyan-arcade">
                          &gt; Booting {project.id}... OK
                        </p>
                        <p>&gt; {project.shortDesc}</p>
                        <p className="text-lavender">
                          &gt; Simulation cycle #{sandboxRuns} | Latency: 18ms
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            onPlaySfx("confirm");
                            setSandboxRuns((c) => c + 1);
                          }}
                          className="min-h-[44px] border-2 border-cyan-arcade bg-cyan-arcade/15 px-3 py-2 font-pixel text-[8px] text-cyan-arcade hover:bg-cyan-arcade hover:text-void cursor-pointer active:translate-y-0.5"
                        >
                          [ RUN SIMULATION ]
                        </button>
                        <span className="font-pixel text-[8px] text-lilac/65">
                          EXECS: {sandboxRuns}
                        </span>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* ITEM STATS TAB */
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b-2 border-pixel-border pb-3">
                    <h3
                      id="crt-modal-title"
                      className="font-pixel text-sm sm:text-base text-lavender"
                    >
                      {project.title} {"//"} ITEM STATS
                    </h3>
                    <span className="font-pixel text-[9px] text-cyan-arcade">
                      {project.year}
                    </span>
                  </div>

                  <p className="font-body text-sm sm:text-base text-lilac/85">
                    {project.shortDesc}
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border-2 border-pixel-border bg-surface/70 p-4">
                      <div className="font-pixel text-[8px] text-lavender mb-2">
                        ASSIGNED ROLE
                      </div>
                      <div className="font-body text-base text-lilac">
                        {project.role}
                      </div>

                      <div className="font-pixel text-[8px] text-lavender mt-4 mb-2">
                        EQUIPPED GEAR (TECH STACK)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.gear.map((item) => (
                          <span
                            key={item}
                            className="border border-pixel-border bg-void px-2 py-1 font-pixel text-[8px] text-cyan-arcade"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border-2 border-pixel-border bg-surface/70 p-4">
                      <div className="inline-flex items-center gap-1.5 font-pixel text-[8px] text-magenta-retro mb-3">
                        <Shield className="h-3.5 w-3.5" />
                        <span>KEY HIGHLIGHTS &amp; BUFFS</span>
                      </div>
                      <ul className="space-y-2.5 font-body text-sm text-lilac/90">
                        {project.buffs.map((buff) => (
                          <li key={buff} className="flex items-start gap-2">
                            <span className="text-magenta-retro">+</span>
                            <span>{buff}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Arcade Action Buttons */}
          <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {canShowLive && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySfx("confirm")}
                  className="arcade-btn arcade-btn-primary inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 font-pixel text-[9px]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>[ VISIT LIVE ]</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onPlaySfx("click")}
                  className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 font-pixel text-[9px]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>[ VIEW GITHUB ]</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onPlaySfx("eject");
                onClose();
              }}
              aria-label="Close CRT monitor modal"
              className="arcade-btn arcade-btn-danger inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 font-pixel text-[9px] cursor-pointer"
            >
              <Power className="h-3.5 w-3.5" />
              <span>[ CLOSE / ESC ]</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && project.previewImage && (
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
            src={project.previewImage}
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
