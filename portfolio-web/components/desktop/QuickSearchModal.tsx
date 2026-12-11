"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DESKTOP_APPS } from "@/lib/data/apps";
import { projects } from "@/lib/data/projects";
import { AppIcon } from "@/components/icons/PixelIcons";
import { useWindowManager } from "@/components/window/WindowContext";

function QuickSearchDialog() {
  const { setQuickSearchOpen, openApp, openProject } = useWindowManager();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const appItems = DESKTOP_APPS.map((app) => ({
      key: `app:${app.id}`,
      label: app.label,
      subtitle: `${app.fileName} — ${app.description}`,
      icon: app.id,
      action: () => openApp(app.id),
    }));
    const projectItems = projects.map((project) => ({
      key: `project:${project.slug}`,
      label: project.name,
      subtitle: `${project.folderName} — ${project.label}`,
      icon: "project-folder" as const,
      action: () => openProject(project.slug),
    }));
    const all = [...appItems, ...projectItems];
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [query, openApp, openProject]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20"
      onClick={() => setQuickSearchOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick app launcher"
        onClick={(e) => e.stopPropagation()}
        className="xp-window w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="xp-titlebar xp-titlebar-active px-3 py-2">
          <span className="xp-titlebar-text">Quick Launch (Ctrl+K)</span>
          <button
            type="button"
            className="xp-win-btn xp-win-btn-close"
            aria-label="Close Quick Launch"
            onClick={() => setQuickSearchOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="bg-[#073B3A] p-3">
          <label htmlFor="quick-launch-input" className="sr-only">
            Search applications and projects
          </label>
          <input
            ref={inputRef}
            id="quick-launch-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps or projects (e.g. Clynic, Resume, Terminal)..."
            className="w-full rounded border border-[#A8DDE0]/50 bg-[#041918] px-3 py-2 text-sm text-[#EAF4F1] placeholder-[#B7D1CC]/60 focus:border-[#E5B83F] focus:outline-none"
          />

          <ul className="mt-2.5 max-h-72 space-y-1 overflow-y-auto">
            {results.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-[#B7D1CC]">
                No matching applications or projects found.
              </li>
            ) : (
              results.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center gap-3 rounded px-3 py-2 text-left hover:bg-[#102B82] focus-visible:bg-[#102B82]"
                  >
                    <AppIcon name={item.icon} size={22} className="shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#EAF4F1]">{item.label}</div>
                      <div className="truncate font-mono text-[11px] text-[#B7D1CC]">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function QuickSearchModal() {
  const { quickSearchOpen } = useWindowManager();
  if (!quickSearchOpen) return null;
  return <QuickSearchDialog />;
}
