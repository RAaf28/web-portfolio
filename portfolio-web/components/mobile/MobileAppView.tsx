"use client";

import type { AppId } from "@/lib/data/apps";
import { getAppDefinition } from "@/lib/data/apps";
import { getProjectBySlug, type ProjectSlug } from "@/lib/data/projects";
import { AppIcon } from "@/components/icons/PixelIcons";
import { AppContent } from "@/components/apps/AppContent";

type MobileAppViewProps = {
  activeTarget: { kind: "app"; appId: AppId } | { kind: "project"; slug: ProjectSlug };
  onBack: () => void;
  onSelectApp: (appId: AppId) => void;
  onSelectProject: (slug: ProjectSlug) => void;
};

export function MobileAppView({
  activeTarget,
  onBack,
  onSelectApp,
  onSelectProject,
}: MobileAppViewProps) {
  const isProject = activeTarget.kind === "project";
  const project = isProject ? getProjectBySlug(activeTarget.slug) : undefined;
  const appDef = !isProject ? getAppDefinition(activeTarget.appId) : undefined;

  const title = isProject ? (project?.name ?? "Project") : (appDef?.label ?? "Application");
  const fileName = isProject
    ? (project?.folderName ?? "PROJECT.PRJ")
    : (appDef?.fileName ?? "APP.EXE");

  return (
    <div className="flex min-h-screen flex-col bg-[#073B3A] text-[#EAF4F1]">
      <header className="xp-titlebar xp-titlebar-active sticky top-0 z-30 flex items-center justify-between gap-2 px-3 py-2.5 shadow-md">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#A8DDE0]/50 bg-[#073B3A] px-2.5 py-1 text-xs font-semibold text-[#EAF4F1]"
        >
          <span aria-hidden="true">←</span>
          <span>Desktop</span>
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <AppIcon
            name={isProject ? "project-folder" : activeTarget.appId}
            size={18}
            className="shrink-0"
          />
          <div className="min-w-0">
            <h1 className="truncate text-xs font-bold text-[#EAF4F1]">{title}</h1>
            <p className="truncate font-mono text-[10px] text-[#B7D1CC]">{fileName}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBack}
          aria-label={`Close ${title}`}
          className="xp-win-btn xp-win-btn-close h-8 w-8 text-base"
        >
          ×
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-3.5 pb-10">
        <AppContent
          kind={activeTarget.kind}
          appId={isProject ? "projects" : activeTarget.appId}
          projectSlug={isProject ? activeTarget.slug : undefined}
          onMobileSelectApp={onSelectApp}
          onMobileSelectProject={onSelectProject}
        />
      </main>
    </div>
  );
}
