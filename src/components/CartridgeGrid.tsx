"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProjectItem } from "@/types/project";
import { RetroSfxType } from "@/hooks/useRetroSfx";

type FilterCategory = "all" | "web" | "mobile";

interface CartridgeGridProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onPlaySfx: (type: RetroSfxType) => void;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "web", label: "WEB QUESTS" },
  { id: "mobile", label: "MOBILE APKS" },
];

function CartridgePixelIcon({ type }: { type: ProjectItem["type"] }) {
  if (type === "web") {
    return (
      <svg
        viewBox="0 0 16 16"
        className="h-12 w-12 shrink-0 crisp-edges"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="12" height="9" fill="#3B1E66" />
        <rect x="3" y="3" width="10" height="7" fill="#0B0614" />
        <rect x="4" y="4" width="5" height="1" fill="#00F5D4" />
        <rect x="4" y="6" width="8" height="1" fill="#B77BFF" />
        <rect x="4" y="8" width="4" height="1" fill="#F3E8FF" />
        <rect x="6" y="11" width="4" height="2" fill="#3B1E66" />
        <rect x="4" y="13" width="8" height="2" fill="#B77BFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 16 16"
      className="h-12 w-12 shrink-0 crisp-edges"
      aria-hidden="true"
    >
      <rect x="4" y="1" width="8" height="14" fill="#3B1E66" />
      <rect x="5" y="2" width="6" height="6" fill="#0B0614" />
      <rect x="6" y="3" width="4" height="2" fill="#FF4D8D" />
      <rect x="6" y="6" width="3" height="1" fill="#00F5D4" />
      <rect x="5" y="10" width="2" height="2" fill="#B77BFF" />
      <rect x="9" y="10" width="2" height="1" fill="#FF4D8D" />
      <rect x="9" y="12" width="2" height="1" fill="#00F5D4" />
    </svg>
  );
}

export function CartridgeGrid({
  projects,
  onSelectProject,
  onPlaySfx,
}: CartridgeGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.type === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section
      id="cartridges"
      className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-pixel text-[9px] text-cyan-arcade tracking-widest mb-2">
            STAGE 01 // PROJECT ARCHIVE
          </p>
          <h2 className="font-pixel text-lg sm:text-2xl text-lilac">
            SELECT CARTRIDGE
          </h2>
        </div>

        {/* RPG Filter Tabs */}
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
                onClick={() => {
                  onPlaySfx("click");
                  setActiveFilter(tab.id);
                }}
                className={`arcade-btn px-4 py-2.5 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
                  isActive
                    ? "arcade-btn-primary"
                    : "arcade-btn-secondary opacity-85 hover:opacity-100"
                }`}
              >
                {isActive ? `> ${tab.label}` : tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cartridge Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const isWeb = project.type === "web";
          return (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => {
                onPlaySfx("confirm");
                onSelectProject(project);
              }}
              onMouseEnter={() => onPlaySfx("hover")}
              whileHover={{
                y: -8,
                transition: { duration: 0.14, ease: "linear" },
              }}
              whileTap={{ y: -2 }}
              aria-label={`Open ${project.title} (${project.tag})`}
              className="pixel-box group flex flex-col justify-between p-4 text-left cursor-pointer transition-shadow hover:shadow-[0_-4px_0_0_#B77BFF,0_4px_0_0_#B77BFF,-4px_0_0_0_#B77BFF,4px_0_0_0_#B77BFF,0_12px_28px_rgba(183,123,255,0.4)]"
            >
              {/* 1. Top Grip + Type Tag */}
              <div className="mb-4 flex items-center gap-3">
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

              {/* 2. Sticker Label */}
              <div className="border-2 border-pixel-border bg-void p-4 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <CartridgePixelIcon type={project.type} />
                  <span className="font-pixel text-[8px] text-lavender bg-surface-light px-2 py-1 border border-pixel-border">
                    {project.year}
                  </span>
                </div>

                <h3 className="font-pixel text-xs sm:text-sm text-lilac group-hover:text-cyan-arcade transition-colors leading-relaxed">
                  {project.title}
                </h3>

                <p className="mt-2 font-body text-sm text-lilac/80 line-clamp-2 leading-relaxed">
                  {project.shortDesc}
                </p>

                {/* Max 3 Tech Stack Mini Badges */}
                <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                  {project.gear.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-surface-light px-2 py-0.5 font-pixel text-[7px] text-lilac/90 border border-pixel-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3. Bottom Connector */}
              <div className="mt-4 flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 bg-pixel-border group-hover:bg-lavender" />
                  <span className="h-2.5 w-2.5 bg-pixel-border group-hover:bg-lavender" />
                  <span className="h-2.5 w-2.5 bg-pixel-border group-hover:bg-lavender" />
                </div>
                <span
                  className={`font-pixel text-[8px] sm:text-[9px] ${
                    isWeb ? "text-cyan-arcade" : "text-magenta-retro"
                  }`}
                >
                  {isWeb ? "BOOT CRT >" : "PLAY HANDHELD >"}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
