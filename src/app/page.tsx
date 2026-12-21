"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectItem } from "@/types/project";
import { useRetroSfx } from "@/hooks/useRetroSfx";
import {
  StarfieldCanvas,
  IntroPortal,
  Navbar,
  Hero,
  ProjectGrid,
  CrtModal,
  GameBoyModal,
  StatsSection,
  ContactSection,
  RetroToast,
} from "@/components";

const INTRO_STORAGE_KEY = "nalaa_intro_seen";
const introListeners = new Set<() => void>();

function subscribeIntro(callback: () => void) {
  introListeners.add(callback);
  return () => {
    introListeners.delete(callback);
  };
}

function getIntroSnapshot() {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== "true";
}

function getIntroServerSnapshot() {
  return false;
}

function notifyIntroListeners() {
  introListeners.forEach((listener) => listener());
}

export default function Home() {
  const { sfxEnabled, toggleSfx, playSfx } = useRetroSfx(true);
  const showIntro = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCompleteIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    }
    notifyIntroListeners();
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    }
    notifyIntroListeners();
  }, []);

  const handleCopyEmail = useCallback(
    async (email: string) => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(`EMAIL COPIED: ${email}`);
      } catch {
        showToast(`CONTACT: ${email}`);
      }
    },
    [showToast]
  );

  const handleBackToTop = () => {
    playSfx("confirm");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-void bg-pixel-grid text-lilac">
      {/* Intro Splash Screen ("Enter Game World") */}
      {showIntro && (
        <IntroPortal onComplete={handleCompleteIntro} onPlaySfx={playSfx} />
      )}

      {/* Global Retro Background & Subtle CRT Scanline Atmosphere */}
      <StarfieldCanvas />
      <div
        aria-hidden="true"
        className="crt-scanlines pointer-events-none fixed inset-0 z-30 opacity-30"
      />

      {/* Sticky HUD Navbar */}
      <Navbar
        sfxEnabled={sfxEnabled}
        onToggleSfx={toggleSfx}
        onPlaySfx={playSfx}
        onReplayIntro={handleReplayIntro}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onPlaySfx={playSfx} />
        <ProjectGrid
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
          onPlaySfx={playSfx}
          isModalOpen={selectedProject !== null}
        />
        <StatsSection onPlaySfx={playSfx} />
        <ContactSection
          onCopyEmail={handleCopyEmail}
          onPlaySfx={playSfx}
        />
      </main>

      {/* Compact Retro Footer */}
      <footer className="relative z-10 border-t-4 border-pixel-border bg-surface/90">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
          <p className="text-center font-pixel text-[8px] sm:text-[9px] text-lilac/80">
            © 2026 NALAA.DEV <span className="text-lavender">{"//"}</span>{" "}
            <span className="text-cyan-arcade">INSERT COIN TO CONTINUE</span>
          </p>

          <button
            type="button"
            onMouseEnter={() => playSfx("hover")}
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="arcade-btn arcade-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-4 py-2 font-pixel text-[8px] sm:text-[9px] cursor-pointer"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5 text-cyan-arcade crisp-edges"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="7" y="2" width="2" height="12" />
              <rect x="5" y="4" width="2" height="2" />
              <rect x="9" y="4" width="2" height="2" />
              <rect x="3" y="6" width="2" height="2" />
              <rect x="11" y="6" width="2" height="2" />
            </svg>
            <span>BACK TO TOP</span>
          </button>
        </div>
      </footer>

      {/* Interactive Project Modals */}
      {selectedProject?.type === "web" && (
        <CrtModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onPlaySfx={playSfx}
        />
      )}

      {selectedProject?.type === "mobile" && (
        <GameBoyModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onPlaySfx={playSfx}
        />
      )}

      {/* Retro Toast */}
      <RetroToast message={toastMessage} />
    </div>
  );
}
