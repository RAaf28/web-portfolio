"use client";

import { useMemo, useRef, useState, type MouseEvent } from "react";
import { DESKTOP_APPS } from "@/lib/data/apps";
import { useWindowManager } from "@/components/window/WindowContext";
import { WindowManager } from "@/components/window/WindowManager";
import { DesktopIcon } from "./DesktopIcon";
import { WelcomeWindow } from "./WelcomeWindow";
import { Taskbar } from "./Taskbar";
import { StartMenu } from "./StartMenu";
import { DesktopContextMenu, type ContextMenuState } from "./DesktopContextMenu";
import { QuickSearchModal } from "./QuickSearchModal";

type DesktopProps = {
  isTablet: boolean;
  onReplayBoot: () => void;
};

export function Desktop({ isTablet, onReplayBoot }: DesktopProps) {
  const { openApp, setStartMenuOpen, resetDesktop, announcement } = useWindowManager();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [compactIcons, setCompactIcons] = useState(false);
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({ open: false, x: 0, y: 0 });
  const iconRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const orderedApps = useMemo(() => {
    if (!sortAlphabetical) return DESKTOP_APPS;
    return [...DESKTOP_APPS].sort((a, b) => a.label.localeCompare(b.label));
  }, [sortAlphabetical]);

  const rowsPerColumn = isTablet ? 5 : 6;

  const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    const menuWidth = 208;
    const menuHeight = 160;
    const x = Math.min(event.clientX, window.innerWidth - menuWidth - 8);
    const y = Math.min(event.clientY, window.innerHeight - menuHeight - 56);
    setContextMenu({ open: true, x: Math.max(8, x), y: Math.max(8, y) });
  };

  const handleArrowMove = (index: number, direction: "up" | "down" | "left" | "right") => {
    const count = orderedApps.length;
    let next = index;
    if (direction === "down") next = (index + 1) % count;
    if (direction === "up") next = (index - 1 + count) % count;
    if (direction === "right") next = Math.min(count - 1, index + rowsPerColumn);
    if (direction === "left") next = Math.max(0, index - rowsPerColumn);
    const targetApp = orderedApps[next];
    if (targetApp) {
      setSelectedId(targetApp.id);
      iconRefs.current[next]?.focus();
    }
  };

  return (
    <div
      className="xp-desktop relative h-screen w-screen overflow-hidden select-none"
      onContextMenu={handleContextMenu}
      onClick={() => {
        setSelectedId(null);
        setStartMenuOpen(false);
        if (contextMenu.open) {
          setContextMenu((prev) => ({ ...prev, open: false }));
        }
      }}
    >
      {/* Subtle original abstract hills wallpaper (decorative only) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        className="pointer-events-none fixed right-0 bottom-12 left-0 h-[42vh] w-full opacity-35"
      >
        <path
          d="M0 320 C260 220, 520 380, 820 270 C1080 180, 1280 280, 1440 230 L1440 500 L0 500 Z"
          fill="#073B3A"
        />
        <path
          d="M0 380 C340 310, 640 430, 980 340 C1190 290, 1340 360, 1440 330 L1440 500 L0 500 Z"
          fill="#052A2A"
        />
      </svg>

      {/* Top-right desktop actions button for touch/tablet & keyboard convenience */}
      <div className="fixed top-3 right-3 z-[3] flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            setContextMenu({
              open: !contextMenu.open,
              x: Math.max(8, rect.right - 208),
              y: rect.bottom + 6,
            });
          }}
          className="rounded border border-[#A8DDE0]/40 bg-[#073B3A]/85 px-2.5 py-1.5 font-mono text-[11px] text-[#EAF4F1] hover:border-[#E5B83F]"
        >
          Desktop Options
        </button>
      </div>

      {/* Desktop Icon Grid */}
      <main aria-label="Rafly OS Desktop">
        <div
          className="relative z-[2] grid w-fit grid-flow-col gap-2 p-4"
          style={{
            gridTemplateRows: `repeat(${rowsPerColumn}, minmax(0, auto))`,
          }}
        >
          {orderedApps.map((app, index) => (
            <DesktopIcon
              key={app.id}
              app={app}
              compact={compactIcons}
              isSelected={selectedId === app.id}
              onSelect={() => setSelectedId(app.id)}
              onOpen={() => openApp(app.id)}
              onArrowMove={(dir) => handleArrowMove(index, dir)}
              buttonRef={(el) => {
                iconRefs.current[index] = el;
              }}
            />
          ))}
        </div>

        <WelcomeWindow />
        <WindowManager isTablet={isTablet} />
      </main>

      <DesktopContextMenu
        menu={contextMenu}
        compactIcons={compactIcons}
        sortAlphabetical={sortAlphabetical}
        onClose={() => setContextMenu((prev) => ({ ...prev, open: false }))}
        onToggleCompact={() => setCompactIcons((prev) => !prev)}
        onToggleSort={() => setSortAlphabetical((prev) => !prev)}
        onRefresh={resetDesktop}
        onAboutOs={() => openApp("about-os")}
      />

      <StartMenu onReplayBoot={onReplayBoot} />
      <QuickSearchModal />
      <Taskbar />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </div>
  );
}
