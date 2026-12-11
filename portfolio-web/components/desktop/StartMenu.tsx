"use client";

import { START_MENU_APPS } from "@/lib/data/apps";
import { profile } from "@/lib/data/profile";
import { AppIcon, RaflyOsLogo } from "@/components/icons/PixelIcons";
import { useWindowManager } from "@/components/window/WindowContext";

type StartMenuProps = {
  onReplayBoot?: () => void;
};

export function StartMenu({ onReplayBoot }: StartMenuProps) {
  const { startMenuOpen, setStartMenuOpen, openApp } = useWindowManager();

  if (!startMenuOpen) {
    return null;
  }

  return (
    <nav
      aria-label="Start menu"
      className="xp-window fixed bottom-[52px] left-2 z-50 w-[min(430px,calc(100vw-16px))] overflow-hidden shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="xp-titlebar xp-titlebar-active flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <RaflyOsLogo size={28} />
          <div>
            <p className="text-sm font-bold leading-tight text-[#EAF4F1]">{profile.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A8DDE0]">
              Rafly OS • Portfolio Desktop
            </p>
          </div>
        </div>
        <button
          type="button"
          className="xp-win-btn xp-win-btn-close"
          aria-label="Close Start menu"
          onClick={() => setStartMenuOpen(false)}
        >
          ×
        </button>
      </div>

      <div className="grid bg-[#073B3A] sm:grid-cols-[1.2fr_0.9fr]">
        <div className="border-b border-[#A8DDE0]/25 p-2 sm:border-r sm:border-b-0">
          <p className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[#B7D1CC]">
            Applications
          </p>
          <ul className="mt-1 space-y-1">
            {START_MENU_APPS.map((app) => (
              <li key={app.id}>
                <button
                  type="button"
                  onClick={() => openApp(app.id)}
                  className="flex w-full items-center gap-2.5 rounded px-2.5 py-2 text-left text-sm text-[#EAF4F1] hover:bg-[#102B82] focus-visible:bg-[#102B82]"
                >
                  <AppIcon name={app.id} size={22} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold leading-tight">{app.label}</div>
                    <div className="truncate font-mono text-[10px] text-[#B7D1CC]">
                      {app.fileName}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between bg-[#0B302F] p-2.5">
          <div>
            <p className="px-1.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#E5B83F]">
              Quick Links
            </p>
            <ul className="mt-1 space-y-1 text-xs">
              <li>
                <a
                  href={profile.resumePath}
                  download
                  className="block rounded px-2 py-2 text-[#EAF4F1] hover:bg-[#102B82]"
                >
                  Download CV (PDF) ↓
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="block rounded px-2 py-2 text-[#EAF4F1] hover:bg-[#102B82]"
                >
                  Email Rafly ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded px-2 py-2 text-[#EAF4F1] hover:bg-[#102B82]"
                >
                  GitHub ({profile.githubHandle}) ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded px-2 py-2 text-[#EAF4F1] hover:bg-[#102B82]"
                >
                  LinkedIn Profile ↗
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => openApp("about-os")}
                  className="w-full rounded px-2 py-2 text-left text-[#B7D1CC] hover:bg-[#102B82] hover:text-[#EAF4F1]"
                >
                  About Rafly OS
                </button>
              </li>
            </ul>
          </div>

          {onReplayBoot && (
            <button
              type="button"
              onClick={() => {
                setStartMenuOpen(false);
                onReplayBoot();
              }}
              className="mt-3 rounded border border-[#A8DDE0]/30 bg-[#073B3A] px-2.5 py-1.5 text-left font-mono text-[11px] text-[#B7D1CC] hover:border-[#E5B83F] hover:text-[#EAF4F1]"
            >
              ↻ Replay Startup Screen
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#A8DDE0]/30 bg-[#062B2B] px-3 py-2 text-xs">
        <span className="font-mono text-[11px] text-[#35C98A]">● System Online</span>
        <button
          type="button"
          onClick={() => setStartMenuOpen(false)}
          className="rounded border border-[#A8DDE0]/40 bg-[#073B3A] px-2.5 py-1 text-xs font-semibold text-[#EAF4F1] hover:border-[#E5B83F]"
        >
          Close Menu
        </button>
      </div>
    </nav>
  );
}
