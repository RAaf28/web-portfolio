"use client";

import { useWindowManager } from "@/components/window/WindowContext";
import { WindowTitleBar } from "@/components/window/WindowTitleBar";

export function WelcomeWindow() {
  const { windows, welcomeDismissed, dismissWelcome, openApp } = useWindowManager();

  if (welcomeDismissed || windows.length > 0) {
    return null;
  }

  return (
    <aside
      aria-label="Welcome to Rafly OS"
      className="xp-window fixed right-6 top-8 z-[4] hidden w-[min(430px,calc(100vw-270px))] flex-col md:flex"
    >
      <WindowTitleBar
        title="Welcome to Rafly OS"
        fileName="WELCOME.TXT"
        iconName="rafly-os"
        isActive={true}
        isMaximized={false}
        canDrag={false}
        titleId="welcome-window-title"
        onMinimize={dismissWelcome}
        onToggleMaximize={() => openApp("about")}
        onClose={dismissWelcome}
      />

      <div className="xp-window-body space-y-4 p-5">
        <div>
          <p className="mono-label">PERSONAL PORTFOLIO ENVIRONMENT</p>
          <h2 id="welcome-window-title" className="hero-name mt-2 text-base text-[#EAF4F1]">
            Welcome to Rafly OS
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-[#B7D1CC]">
            A personal portfolio showcasing my projects, experience, and work across software
            development and IT support.
          </p>
        </div>

        <div className="inset-card px-3.5 py-2.5 text-xs text-[#B7D1CC]">
          Double-click any desktop icon on the left, or use the <strong className="text-[#EAF4F1]">Start</strong>{" "}
          menu below to open applications.
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            className="xp-btn xp-btn-primary"
            onClick={() => openApp("projects")}
          >
            Open Projects
          </button>
          <button type="button" className="xp-btn" onClick={() => openApp("about")}>
            About Me
          </button>
          <button type="button" className="xp-btn" onClick={dismissWelcome}>
            Close
          </button>
        </div>
      </div>
    </aside>
  );
}
