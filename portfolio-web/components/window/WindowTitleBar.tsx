"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { AppIcon, type IconName } from "@/components/icons/PixelIcons";

type WindowTitleBarProps = {
  title: string;
  fileName: string;
  iconName: IconName;
  isActive: boolean;
  isMaximized: boolean;
  canDrag?: boolean;
  titleId: string;
  onPointerDown?: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onDoubleClick?: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
};

export function WindowTitleBar({
  title,
  fileName,
  iconName,
  isActive,
  isMaximized,
  canDrag = true,
  titleId,
  onPointerDown,
  onDoubleClick,
  onMinimize,
  onToggleMaximize,
  onClose,
}: WindowTitleBarProps) {
  return (
    <div
      className={`xp-titlebar ${isActive ? "xp-titlebar-active" : "xp-titlebar-inactive"} ${
        canDrag && !isMaximized ? "cursor-grab active:cursor-grabbing" : ""
      }`}
      onPointerDown={onPointerDown}
      onDoubleClick={onDoubleClick}
    >
      <div className="flex min-w-0 items-center gap-2">
        <AppIcon name={iconName} size={18} className="shrink-0" />
        <h2 id={titleId} className="xp-titlebar-text truncate">
          {title}
        </h2>
        <span className="hidden rounded border border-[#A8DDE0]/30 bg-[#051F1E]/60 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-[#B7D1CC] sm:inline-block">
          {fileName}
        </span>
      </div>

      <div
        className="flex shrink-0 items-center gap-1"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="xp-win-btn"
          aria-label={`Minimize ${title}`}
          title="Minimize"
          onClick={onMinimize}
        >
          <span aria-hidden="true">_</span>
        </button>
        <button
          type="button"
          className="xp-win-btn"
          aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
          title={isMaximized ? "Restore" : "Maximize"}
          onClick={onToggleMaximize}
        >
          <span aria-hidden="true">{isMaximized ? "❐" : "□"}</span>
        </button>
        <button
          type="button"
          className="xp-win-btn xp-win-btn-close"
          aria-label={`Close ${title}`}
          title="Close"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
