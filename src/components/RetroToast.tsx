"use client";

import { CheckCircle2 } from "lucide-react";

interface RetroToastProps {
  message: string | null;
}

export function RetroToast({ message }: RetroToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-up fixed bottom-6 right-6 z-50 pixel-box-lavender flex items-center gap-3 bg-surface px-4 py-3"
    >
      <CheckCircle2 className="h-4 w-4 text-cyan-arcade shrink-0" />
      <span className="font-pixel text-[9px] sm:text-[10px] text-lilac">
        {message}
      </span>
    </div>
  );
}
