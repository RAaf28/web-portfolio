"use client";

import { useState } from "react";
import { DESKTOP_APPS, type AppId } from "@/lib/data/apps";
import { profile } from "@/lib/data/profile";
import type { ProjectSlug } from "@/lib/data/projects";
import { AppIcon, RaflyOsLogo } from "@/components/icons/PixelIcons";
import { MobileAppView } from "./MobileAppView";

type MobileLauncherProps = {
  initialApp?: AppId;
  initialProject?: ProjectSlug;
  onReplayBoot: () => void;
};

export function MobileLauncher({
  initialApp,
  initialProject,
  onReplayBoot,
}: MobileLauncherProps) {
  const [activeTarget, setActiveTarget] = useState<
    { kind: "app"; appId: AppId } | { kind: "project"; slug: ProjectSlug } | null
  >(() => {
    if (initialProject) return { kind: "project", slug: initialProject };
    if (initialApp) return { kind: "app", appId: initialApp };
    return null;
  });

  if (activeTarget) {
    return (
      <MobileAppView
        activeTarget={activeTarget}
        onBack={() => setActiveTarget(null)}
        onSelectApp={(appId) => setActiveTarget({ kind: "app", appId })}
        onSelectProject={(slug) => setActiveTarget({ kind: "project", slug })}
      />
    );
  }

  return (
    <div className="xp-desktop flex min-h-screen flex-col justify-between pb-16">
      <header className="xp-taskbar sticky top-0 z-20 flex items-center justify-between border-b border-[#A8DDE0]/40 border-t-0 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <RaflyOsLogo size={22} />
          <span className="font-mono text-xs font-bold tracking-wider text-[#EAF4F1]">
            RAFLY OS
          </span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#35C98A]">
          <span className="h-2 w-2 rounded-full bg-[#35C98A]" aria-hidden="true" />
          System Online
        </span>
      </header>

      <main className="flex-1 space-y-4 p-4">
        <section className="xp-window overflow-hidden">
          <div className="xp-titlebar xp-titlebar-active px-3 py-2">
            <span className="xp-titlebar-text">Welcome to Rafly OS</span>
          </div>
          <div className="xp-window-body p-4">
            <h1 className="hero-name text-base text-[#EAF4F1]">{profile.name}</h1>
            <p className="mt-1.5 text-xs font-semibold text-[#E5B83F]">{profile.title}</p>
            <p className="mt-2 text-sm leading-6 text-[#B7D1CC]">{profile.shortBio}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTarget({ kind: "app", appId: "projects" })}
                className="xp-btn xp-btn-primary flex-1 text-xs"
              >
                View Projects
              </button>
              <a href={profile.resumePath} download className="xp-btn flex-1 text-xs">
                Download CV
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Portfolio applications">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-[#EAF4F1]">
            Applications (Tap to open)
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {DESKTOP_APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveTarget({ kind: "app", appId: app.id })}
                className="flex min-h-[96px] flex-col items-center justify-center rounded border border-[#A8DDE0]/35 bg-[#073B3A]/90 p-2.5 text-center active:border-[#E5B83F] active:bg-[#0B302F]"
              >
                <AppIcon name={app.id} size={32} />
                <span className="mt-2 text-xs font-semibold leading-tight text-[#EAF4F1]">
                  {app.label}
                </span>
                <span className="mt-0.5 font-mono text-[9px] text-[#B7D1CC]">
                  {app.fileName}
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={onReplayBoot}
            className="font-mono text-[11px] text-[#EAF4F1]/80 underline"
          >
            Replay startup screen
          </button>
        </div>
      </main>

      <nav
        aria-label="Mobile quick navigation"
        className="xp-taskbar fixed right-0 bottom-0 left-0 z-30 grid grid-cols-4 gap-1 px-2 py-1.5"
      >
        <button
          type="button"
          onClick={() => setActiveTarget({ kind: "app", appId: "projects" })}
          className="xp-taskbar-item justify-center text-[11px]"
        >
          Projects
        </button>
        <button
          type="button"
          onClick={() => setActiveTarget({ kind: "app", appId: "about" })}
          className="xp-taskbar-item justify-center text-[11px]"
        >
          About
        </button>
        <button
          type="button"
          onClick={() => setActiveTarget({ kind: "app", appId: "resume" })}
          className="xp-taskbar-item justify-center text-[11px]"
        >
          Resume
        </button>
        <button
          type="button"
          onClick={() => setActiveTarget({ kind: "app", appId: "contact" })}
          className="xp-taskbar-item justify-center text-[11px]"
        >
          Contact
        </button>
      </nav>
    </div>
  );
}
