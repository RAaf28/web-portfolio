"use client";

import { useWindowManager } from "./WindowContext";
import { AppWindow } from "./AppWindow";
import { AppContent } from "@/components/apps/AppContent";

export function WindowManager({ isTablet = false }: { isTablet?: boolean }) {
  const { windows, activeWindowId } = useWindowManager();

  return (
    <>
      {windows.map((win) => (
        <AppWindow
          key={win.id}
          win={win}
          isActive={win.id === activeWindowId}
          isTablet={isTablet}
        >
          <AppContent kind={win.kind} appId={win.appId} projectSlug={win.projectSlug} />
        </AppWindow>
      ))}
    </>
  );
}
