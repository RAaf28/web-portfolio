"use client";

import dynamic from "next/dynamic";
import type { AppId } from "@/lib/data/apps";
import type { ProjectSlug } from "@/lib/data/projects";
import { useWindowManager } from "@/components/window/WindowContext";

function AppLoadingFallback() {
  return (
    <div className="flex h-40 items-center justify-center font-mono text-xs text-[#B7D1CC]">
      Loading application...
    </div>
  );
}

const AboutApp = dynamic(() => import("./AboutApp"), { loading: AppLoadingFallback });
const ProjectsApp = dynamic(() => import("./ProjectsApp"), { loading: AppLoadingFallback });
const ProjectDetailApp = dynamic(() => import("./ProjectDetailApp"), {
  loading: AppLoadingFallback,
});
const ExperienceApp = dynamic(() => import("./ExperienceApp"), { loading: AppLoadingFallback });
const LanguagesApp = dynamic(() => import("./LanguagesApp"), { loading: AppLoadingFallback });
const SkillsApp = dynamic(() => import("./SkillsApp"), { loading: AppLoadingFallback });
const ContactApp = dynamic(() => import("./ContactApp"), { loading: AppLoadingFallback });
const ResumeApp = dynamic(() => import("./ResumeApp"), { loading: AppLoadingFallback });
const TerminalApp = dynamic(() => import("./TerminalApp"), { loading: AppLoadingFallback });
const AsciiCamApp = dynamic(() => import("./AsciiCamApp"), {
  loading: AppLoadingFallback,
  ssr: false,
});
const AboutOsApp = dynamic(() => import("./AboutOsApp"), { loading: AppLoadingFallback });

type AppContentProps = {
  kind: "app" | "project";
  appId: AppId;
  projectSlug?: ProjectSlug;
  onMobileSelectApp?: (appId: AppId) => void;
  onMobileSelectProject?: (slug: ProjectSlug) => void;
};

export function AppContent({
  kind,
  appId,
  projectSlug,
  onMobileSelectApp,
  onMobileSelectProject,
}: AppContentProps) {
  const { openApp, openProject } = useWindowManager();

  const handleOpenApp = onMobileSelectApp ?? openApp;
  const handleOpenProject = onMobileSelectProject ?? openProject;

  if (kind === "project" && projectSlug) {
    return (
      <ProjectDetailApp
        slug={projectSlug}
        onBackToDirectory={() => handleOpenApp("projects")}
      />
    );
  }

  switch (appId) {
    case "about":
      return <AboutApp onOpenApp={handleOpenApp} />;
    case "projects":
      return <ProjectsApp onOpenProject={handleOpenProject} />;
    case "experience":
      return <ExperienceApp />;
    case "languages":
      return <LanguagesApp />;
    case "skills":
      return <SkillsApp />;
    case "contact":
      return <ContactApp />;
    case "resume":
      return <ResumeApp />;
    case "terminal":
      return <TerminalApp onOpenApp={handleOpenApp} onOpenProject={handleOpenProject} />;
    case "asciicam":
      return <AsciiCamApp />;
    case "about-os":
      return <AboutOsApp />;
    default:
      return null;
  }
}
