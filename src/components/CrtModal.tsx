"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Code2, Power, Terminal, Shield } from "lucide-react";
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

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onPlaySfx("eject");
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose, onPlaySfx]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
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
      {/* Retro CRT Monitor Bezel */}
      <div className="animate-modal-pop w-full max-w-4xl border-4 border-bezel-border bg-bezel p-4 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
        {/* Top Bezel Header: Power LED + Screen Tabs */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="h-3 w-3 rounded-full bg-cyan-arcade animate-pulse shadow-[0_0_10px_#00F5D4]"
              aria-hidden="true"
            />
            <span className="font-pixel text-[9px] sm:text-[10px] text-lavender">
              CRT-WEB MONITOR {"//"} {project.tag}
            </span>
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

        {/* Inner CRT Screen */}
        <div className="relative min-h-[300px] sm:min-h-[360px] overflow-hidden border-4 border-[#05020A] bg-[#090412] p-4 sm:p-6 shadow-[inset_0_0_32px_rgba(0,0,0,0.95)]">
          <div className="crt-scanlines absolute inset-0 z-20" />
          <div className="crt-glare absolute inset-0 z-20" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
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

                  {project.liveUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        onPlaySfx("click");
                        setShowIframe((prev) => !prev);
                      }}
                      className="min-h-[44px] border border-pixel-border bg-surface-light px-3 py-1.5 font-pixel text-[8px] text-lavender hover:border-cyan-arcade hover:text-cyan-arcade cursor-pointer"
                    >
                      {showIframe ? "USE SANDBOX" : "TRY IFRAME"}
                    </button>
                  )}
                </div>

                {showIframe && project.liveUrl ? (
                  <div className="h-[240px] sm:h-[280px] w-full border-2 border-pixel-border bg-void">
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      className="h-full w-full"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    {/* Interactive Mini-UI Sandbox */}
                    <div className="sm:col-span-7 border-2 border-pixel-border bg-surface/80 p-4 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between border-b border-pixel-border pb-2">
                        <span className="inline-flex items-center gap-2 font-pixel text-[8px] text-cyan-arcade">
                          <Terminal className="h-3.5 w-3.5" />
                          MINI SANDBOX
                        </span>
                        <span className="font-pixel text-[8px] text-lavender">
                          ONLINE
                        </span>
                      </div>

                      <div className="font-vt text-xl leading-snug text-lilac space-y-1.5">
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

                    {/* Quest Highlights */}
                    <div className="sm:col-span-5 border-2 border-pixel-border bg-surface/60 p-4 space-y-3">
                      <div className="font-pixel text-[9px] text-lavender">
                        KEY HIGHLIGHTS
                      </div>
                      <ul className="space-y-2 font-body text-sm text-lilac/85">
                        {project.buffs.map((buff) => (
                          <li key={buff} className="flex items-start gap-2">
                            <span className="text-cyan-arcade">&gt;</span>
                            <span>{buff}</span>
                          </li>
                        ))}
                      </ul>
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
                      <span>SKILLS / BUFFS</span>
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
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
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
                <span>[ SOURCE CODE ]</span>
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
  );
}
