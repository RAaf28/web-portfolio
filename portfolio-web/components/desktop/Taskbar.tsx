"use client";

import { useEffect, useState } from "react";
import { AppIcon, RaflyOsLogo } from "@/components/icons/PixelIcons";
import { useWindowManager } from "@/components/window/WindowContext";

function useLocalClock() {
  const [timeText, setTimeText] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTimeText(
        new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
      );
    };

    const rafId = window.requestAnimationFrame(update);
    const intervalId = window.setInterval(update, 15000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, []);

  return timeText;
}

export function Taskbar() {
  const {
    windows,
    activeWindowId,
    startMenuOpen,
    setStartMenuOpen,
    setQuickSearchOpen,
    toggleTaskbarWindow,
  } = useWindowManager();
  const timeText = useLocalClock();

  return (
    <footer
      aria-label="Desktop taskbar"
      className="xp-taskbar fixed right-0 bottom-0 left-0 z-40 flex h-12 items-center gap-2 px-2"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-expanded={startMenuOpen}
        aria-haspopup="menu"
        onClick={() => setStartMenuOpen(!startMenuOpen)}
        className={`xp-start-btn flex shrink-0 items-center gap-2 ${
          startMenuOpen ? "xp-start-btn-active" : ""
        }`}
      >
        <RaflyOsLogo size={18} />
        <span>Start</span>
      </button>

      <div
        className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1"
        role="group"
        aria-label="Open application windows"
      >
        {windows.length === 0 ? (
          <span className="px-2 font-mono text-[11px] text-[#B7D1CC]">
            No active windows — click an icon or Start
          </span>
        ) : (
          windows.map((win) => {
            const isActive = win.id === activeWindowId && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => toggleTaskbarWindow(win.id)}
                className={`xp-taskbar-item flex shrink-0 items-center gap-2 ${
                  isActive ? "xp-taskbar-item-active" : ""
                }`}
              >
                <AppIcon
                  name={win.kind === "project" ? "project-folder" : win.appId}
                  size={16}
                  className="shrink-0"
                />
                <span className="max-w-[140px] truncate text-xs font-medium">{win.title}</span>
              </button>
            );
          })
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => setQuickSearchOpen(true)}
          title="Quick App Search (Ctrl+K)"
          className="hidden items-center gap-1.5 rounded border border-[#A8DDE0]/35 bg-[#073B3A] px-2.5 py-1.5 font-mono text-[11px] text-[#B7D1CC] hover:border-[#E5B83F] hover:text-[#EAF4F1] lg:inline-flex"
        >
          <span>Search</span>
          <kbd className="rounded bg-[#041D1C] px-1 text-[10px] text-[#E5B83F]">Ctrl+K</kbd>
        </button>

        <div className="flex items-center gap-2 rounded border border-[#A8DDE0]/30 bg-[#062828] px-2.5 py-1.5 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-[#35C98A]">
            <span className="h-2 w-2 rounded-full bg-[#35C98A]" aria-hidden="true" />
            <span className="hidden sm:inline">System Online</span>
          </span>
          {timeText && (
            <time className="border-l border-[#A8DDE0]/25 pl-2 text-[#EAF4F1]" suppressHydrationWarning>
              {timeText}
            </time>
          )}
        </div>
      </div>
    </footer>
  );
}
