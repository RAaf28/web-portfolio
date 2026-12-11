"use client";

import { useCallback, useEffect, useState } from "react";
import { APP_REGISTRY, type AppId } from "@/lib/data/apps";
import { projects, type ProjectSlug } from "@/lib/data/projects";
import { WindowProvider } from "@/components/window/WindowContext";
import { BootScreen } from "@/components/boot/BootScreen";
import { Desktop } from "@/components/desktop/Desktop";
import { MobileLauncher } from "@/components/mobile/MobileLauncher";

const BOOT_SKIP_KEY = "rafly_os_boot_skipped";

function parseInitialDeepLink(): { app?: AppId; project?: ProjectSlug } {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const projectParam = params.get("project")?.toLowerCase();
  if (projectParam && projects.some((p) => p.slug === projectParam)) {
    return { project: projectParam as ProjectSlug };
  }

  const appParam = params.get("app")?.toLowerCase();
  if (appParam && APP_REGISTRY.some((a) => a.id === appParam)) {
    return { app: appParam as AppId };
  }

  const hash = window.location.hash.replace(/^#/, "").toLowerCase();
  if (hash && APP_REGISTRY.some((a) => a.id === hash)) {
    return { app: hash as AppId };
  }

  return {};
}

export function RaflyOSShell() {
  const [bootDone, setBootDone] = useState<boolean>(false);
  const [bootTargetApp, setBootTargetApp] = useState<AppId | undefined>(undefined);
  const [deepLinkProject, setDeepLinkProject] = useState<ProjectSlug | undefined>(undefined);
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");

  useEffect(() => {
    const syncClientEnvironment = () => {
      const deepLink = parseInitialDeepLink();
      if (deepLink.project) {
        setDeepLinkProject(deepLink.project);
        setBootDone(true);
      } else if (deepLink.app) {
        setBootTargetApp(deepLink.app);
        setBootDone(true);
      } else {
        try {
          if (window.sessionStorage.getItem(BOOT_SKIP_KEY) === "1") {
            setBootDone(true);
          }
        } catch {
          // ignore restricted storage
        }
      }

      const w = window.innerWidth;
      if (w < 768) {
        setViewportMode("mobile");
      } else if (w < 1024) {
        setViewportMode("tablet");
      } else {
        setViewportMode("desktop");
      }
    };

    const rafId = window.requestAnimationFrame(syncClientEnvironment);

    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setViewportMode("mobile");
      } else if (w < 1024) {
        setViewportMode("tablet");
      } else {
        setViewportMode("desktop");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleBootComplete = useCallback((openProjects?: boolean) => {
    try {
      window.sessionStorage.setItem(BOOT_SKIP_KEY, "1");
    } catch {
      // ignore storage errors
    }
    if (openProjects) {
      setBootTargetApp("projects");
    }
    setBootDone(true);
  }, []);

  const handleReplayBoot = useCallback(() => {
    try {
      window.sessionStorage.removeItem(BOOT_SKIP_KEY);
    } catch {
      // ignore storage errors
    }
    setBootDone(false);
  }, []);

  if (!bootDone) {
    return <BootScreen onComplete={handleBootComplete} />;
  }

  if (viewportMode === "mobile") {
    return (
      <WindowProvider initialApp={bootTargetApp} initialProject={deepLinkProject}>
        <MobileLauncher
          initialApp={bootTargetApp}
          initialProject={deepLinkProject}
          onReplayBoot={handleReplayBoot}
        />
      </WindowProvider>
    );
  }

  return (
    <WindowProvider initialApp={bootTargetApp} initialProject={deepLinkProject}>
      <Desktop isTablet={viewportMode === "tablet"} onReplayBoot={handleReplayBoot} />
    </WindowProvider>
  );
}
