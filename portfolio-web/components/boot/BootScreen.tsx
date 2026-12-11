"use client";

import { useEffect } from "react";
import { RaflyOsLogo } from "@/components/icons/PixelIcons";

type BootScreenProps = {
  onComplete: (openProjects?: boolean) => void;
};

export function BootScreen({ onComplete }: BootScreenProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      onComplete(false);
      return;
    }

    const timer = window.setTimeout(() => {
      onComplete(false);
    }, 1450);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      role="region"
      aria-label="Rafly OS startup screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#061423] px-6 text-center text-[#EAF4F1]"
    >
      <div className="flex max-w-md flex-col items-center">
        <RaflyOsLogo size={64} />

        <h1 className="hero-name mt-6 text-2xl tracking-wider text-[#EAF4F1] sm:text-3xl">
          RAFLY OS
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-[#A8DDE0]">
          Personal Portfolio Environment
        </p>

        <div
          aria-hidden="true"
          className="mt-7 h-3 w-64 overflow-hidden rounded border border-[#A8DDE0]/50 bg-[#041D1C] p-0.5"
        >
          <div className="boot-progress-bar h-full rounded-xs bg-gradient-to-r from-[#087E8B] via-[#35C98A] to-[#E5B83F]" />
        </div>

        <p className="mt-3 font-mono text-xs text-[#B7D1CC]" role="status">
          Loading desktop...
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onComplete(true)}
            className="xp-btn xp-btn-primary text-xs"
          >
            View Projects
          </button>
          <button
            type="button"
            onClick={() => onComplete(false)}
            className="xp-btn text-xs"
          >
            Skip intro
          </button>
        </div>
      </div>
    </div>
  );
}
