"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ProjectItem } from "@/types/project";
import { RetroSfxType } from "@/hooks/useRetroSfx";

type FilterCategory = "all" | "web" | "mobile";

interface ProjectGridProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onPlaySfx: (type: RetroSfxType) => void;
  isModalOpen?: boolean;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "web", label: "WEB QUESTS" },
  { id: "mobile", label: "MOBILE APKS" },
];

const AUTO_SLIDE_MS = 4500;

function CartridgePreview({
  project,
  previewSrc,
}: {
  project: ProjectItem;
  previewSrc?: string;
}) {
  const [hasError, setHasError] = useState(false);
  const isWeb = project.type === "web";

  if (!previewSrc || hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-3 text-center">
        <span className="font-pixel text-[8px] text-lavender">NO SIGNAL</span>
        <span className="font-pixel text-[7px] text-lilac/55">
          PREVIEW UNAVAILABLE
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={previewSrc}
      alt={`${project.title} preview`}
      style={{ imageRendering: "auto" }}
      onError={() => setHasError(true)}
      className={
        isWeb
          ? "h-full w-full object-cover object-top"
          : "h-full w-full object-contain"
      }
    />
  );
}

export function ProjectGrid({
  projects,
  onSelectProject,
  onPlaySfx,
  isModalOpen = false,
}: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.type === activeFilter);
  }, [projects, activeFilter]);

  const total = filteredProjects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;

  // Auto-slide every 4500ms unless paused, modal is open, or <= 1 item
  useEffect(() => {
    if (total <= 1 || isPaused || isModalOpen) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [total, isPaused, isModalOpen, timerResetKey]);

  const goToIndex = useCallback(
    (nextIdx: number, playSound: boolean) => {
      if (total <= 1) return;
      const normalized = (nextIdx + total) % total;
      setActiveIndex(normalized);
      setTimerResetKey((k) => k + 1);
      if (playSound) {
        onPlaySfx("dpad");
      }
    },
    [total, onPlaySfx]
  );

  // Keyboard ArrowLeft / ArrowRight when no modal is open
  useEffect(() => {
    if (isModalOpen || total <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToIndex(safeIndex - 1, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToIndex(safeIndex + 1, true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, total, safeIndex, goToIndex]);

  const handleFilterChange = (category: FilterCategory) => {
    onPlaySfx("click");
    setActiveFilter(category);
    setActiveIndex(0);
    setTimerResetKey((k) => k + 1);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (total <= 1) return;
    if (info.offset.x < -45) {
      goToIndex(safeIndex + 1, true);
    } else if (info.offset.x > 45) {
      goToIndex(safeIndex - 1, true);
    }
  };

  // Build visible slots without duplicating items on 1 or 2 results
  const visibleSlots = useMemo(() => {
    if (total === 0) return [];
    if (total === 1) {
      return [{ project: filteredProjects[0], index: 0, role: "active" as const }];
    }
    if (total === 2) {
      const otherIdx = (safeIndex + 1) % 2;
      return [
        { project: filteredProjects[safeIndex], index: safeIndex, role: "active" as const },
        { project: filteredProjects[otherIdx], index: otherIdx, role: "next" as const },
      ];
    }
    const prevIdx = (safeIndex - 1 + total) % total;
    const nextIdx = (safeIndex + 1) % total;
    return [
      { project: filteredProjects[prevIdx], index: prevIdx, role: "prev" as const },
      { project: filteredProjects[safeIndex], index: safeIndex, role: "active" as const },
      { project: filteredProjects[nextIdx], index: nextIdx, role: "next" as const },
    ];
  }, [filteredProjects, safeIndex, total]);

  return (
    <section
      id="quests"
      className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Header & RPG Filter Menu */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-pixel text-[9px] text-cyan-arcade tracking-widest mb-2">
            STAGE 01 {"//"} PROJECT ARCHIVE
          </p>
          <h2 className="font-pixel text-lg sm:text-2xl text-lilac">
            SELECT CARTRIDGE
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-3"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => handleFilterChange(tab.id)}
                className={`arcade-btn min-h-[44px] px-4 py-2.5 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
                  isActive
                    ? "arcade-btn-primary"
                    : "arcade-btn-secondary opacity-90 hover:opacity-100"
                }`}
              >
                {isActive ? `> ${tab.label}` : tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Coverflow Carousel Stage */}
      {total === 0 ? (
        <div className="pixel-box p-8 text-center">
          <p className="font-pixel text-xs text-lavender">
            NO CARTRIDGES FOUND IN THIS SLOT.
          </p>
        </div>
      ) : (
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="relative"
        >
          <div className="flex items-center justify-center gap-3 md:gap-4">
            {/* Left Pixel Arrow */}
            {total > 1 && (
              <button
                type="button"
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => goToIndex(safeIndex - 1, true)}
                aria-label="Previous cartridge"
                className="arcade-btn arcade-btn-secondary flex h-11 w-11 shrink-0 items-center justify-center font-pixel text-xs text-cyan-arcade cursor-pointer z-20"
              >
                &lt;
              </button>
            )}

            {/* 3-Card Coverflow Track (1 Card on Mobile, up to 3 on Desktop) */}
            <div className="flex flex-1 items-center justify-center gap-4 overflow-hidden py-4 px-1">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleSlots.map(({ project, index, role }) => {
                  const isActive = role === "active";
                  const isWeb = project.type === "web";

                  return (
                    <motion.button
                      key={`${activeFilter}-${project.id}`}
                      layout
                      type="button"
                      drag={isActive && total > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={isActive ? handleDragEnd : undefined}
                      initial={{
                        opacity: 0,
                        scale: isActive ? 0.92 : 0.78,
                      }}
                      animate={{
                        opacity: isActive ? 1 : 0.5,
                        scale: isActive ? 1 : 0.84,
                      }}
                      exit={{ opacity: 0, scale: 0.78 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      onMouseEnter={() => onPlaySfx("hover")}
                      onClick={() => {
                        if (isActive) {
                          onPlaySfx("confirm");
                          onSelectProject(project);
                        } else {
                          goToIndex(index, true);
                        }
                      }}
                      data-carousel-role={role}
                      aria-label={
                        isActive
                          ? `Open ${project.title} (${project.tag})`
                          : `Focus ${project.title} cartridge`
                      }
                      className={`relative flex-col justify-between p-4 text-left cursor-pointer ${
                        isActive
                          ? "flex w-full max-w-[460px] shrink-0 bg-surface border-2 border-cyan-arcade shadow-[0_0_24px_rgba(0,245,212,0.38)] z-10"
                          : "hidden md:flex md:w-[240px] lg:w-[270px] shrink-0 pixel-box hover:opacity-75"
                      }`}
                    >
                      {/* Pixel Corner Brackets on Active Card */}
                      {isActive && (
                        <>
                          <span
                            aria-hidden="true"
                            className="absolute -top-1.5 -left-1.5 h-3 w-3 bg-cyan-arcade"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute -top-1.5 -right-1.5 h-3 w-3 bg-cyan-arcade"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-cyan-arcade"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-cyan-arcade"
                          />
                        </>
                      )}

                      {/* Top Cartridge Grip + Type Tag */}
                      <div className="mb-4 flex w-full items-center gap-3">
                        <div className="cartridge-grip h-4 flex-1 opacity-80" />
                        <span
                          className={`px-2.5 py-1 font-pixel text-[8px] ${
                            isWeb
                              ? "bg-cyan-arcade/15 text-cyan-arcade border border-cyan-arcade/60"
                              : "bg-magenta-retro/15 text-magenta-retro border border-magenta-retro/60"
                          }`}
                        >
                          {project.tag}
                        </span>
                        <div className="cartridge-grip h-4 w-6 opacity-80" />
                      </div>

                      {/* Sticker Label with Live Screenshot Preview */}
                      <div className="flex w-full flex-1 flex-col border-2 border-pixel-border bg-void p-3.5 sm:p-4">
                        <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-sm border border-[#B77BFF]/30 bg-[#0B0614]">
                          <CartridgePreview
                            project={project}
                            previewSrc={
                              project.previewImage ??
                              project.screens?.[0]?.imageUrl
                            }
                          />

                          {/* Year & Archived Badges on Top-Right */}
                          <div className="absolute top-2 right-2 flex items-center gap-1.5">
                            {project.status === "archived" && (
                              <span className="border border-magenta-retro/70 bg-void/85 px-1.5 py-0.5 font-pixel text-[7px] text-magenta-retro backdrop-blur-xs">
                                ARCHIVED
                              </span>
                            )}
                            <span className="border border-pixel-border bg-void/85 px-2 py-0.5 font-pixel text-[8px] text-lavender backdrop-blur-xs">
                              {project.year}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-pixel text-xs sm:text-sm leading-relaxed text-lilac">
                          {project.title}
                        </h3>

                        <p className="mt-2 font-body text-sm leading-relaxed text-lilac/80 line-clamp-2">
                          {project.shortDesc}
                        </p>

                        {/* Max 3 Tech Stack Mini Badges */}
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                          {project.gear.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="border border-pixel-border bg-surface-light px-2 py-0.5 font-pixel text-[7px] text-lilac/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Connector Pins & Action Label */}
                      <div className="mt-4 flex w-full items-center justify-between pt-1">
                        <div
                          className="flex items-center gap-1.5"
                          aria-hidden="true"
                        >
                          <span
                            className={`h-2.5 w-2.5 ${
                              isActive ? "bg-cyan-arcade" : "bg-pixel-border"
                            }`}
                          />
                          <span
                            className={`h-2.5 w-2.5 ${
                              isActive ? "bg-lavender" : "bg-pixel-border"
                            }`}
                          />
                          <span className="h-2.5 w-2.5 bg-pixel-border" />
                        </div>
                        <span
                          className={`font-pixel text-[8px] sm:text-[9px] ${
                            isWeb ? "text-cyan-arcade" : "text-magenta-retro"
                          }`}
                        >
                          {isActive
                            ? isWeb
                              ? "BOOT CRT >"
                              : "PLAY HANDHELD >"
                            : "SELECT >"}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Right Pixel Arrow */}
            {total > 1 && (
              <button
                type="button"
                onMouseEnter={() => onPlaySfx("hover")}
                onClick={() => goToIndex(safeIndex + 1, true)}
                aria-label="Next cartridge"
                className="arcade-btn arcade-btn-secondary flex h-11 w-11 shrink-0 items-center justify-center font-pixel text-xs text-cyan-arcade cursor-pointer z-20"
              >
                &gt;
              </button>
            )}
          </div>

          {/* Pixel Pagination Dots + Active Progress Fill */}
          {total > 1 && (
            <div
              role="tablist"
              aria-label="Carousel pagination"
              className="mt-6 flex items-center justify-center gap-2.5"
            >
              {filteredProjects.map((proj, idx) => {
                const isDotActive = idx === safeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isDotActive}
                    aria-label={`Go to ${proj.title}`}
                    onClick={() => goToIndex(idx, true)}
                    className={`relative h-2.5 overflow-hidden cursor-pointer transition-all ${
                      isDotActive
                        ? "w-10 bg-pixel-border border border-cyan-arcade/80"
                        : "w-2.5 bg-pixel-border/80 hover:bg-lavender"
                    }`}
                  >
                    {isDotActive && (
                      <motion.span
                        key={`prog-${safeIndex}-${timerResetKey}-${isPaused || isModalOpen}`}
                        initial={{ scaleX: 0 }}
                        animate={{
                          scaleX: isPaused || isModalOpen ? 0.35 : 1,
                        }}
                        transition={{
                          duration:
                            isPaused || isModalOpen
                              ? 0.2
                              : AUTO_SLIDE_MS / 1000,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="block h-full w-full bg-cyan-arcade"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
