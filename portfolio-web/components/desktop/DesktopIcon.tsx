"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import type { AppDefinition } from "@/lib/data/apps";
import { AppIcon } from "@/components/icons/PixelIcons";

type DesktopIconProps = {
  app: AppDefinition;
  isSelected: boolean;
  compact?: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onArrowMove?: (direction: "up" | "down" | "left" | "right") => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
};

export function DesktopIcon({
  app,
  isSelected,
  compact = false,
  onSelect,
  onOpen,
  onArrowMove,
  buttonRef,
}: DesktopIconProps) {
  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch") {
      onSelect();
      onOpen();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      onArrowMove?.("down");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      onArrowMove?.("up");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onArrowMove?.("right");
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      onArrowMove?.("left");
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={`${app.label} (${app.fileName})`}
      aria-pressed={isSelected}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`group flex flex-col items-center rounded border px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#E5B83F] ${
        compact ? "w-[92px]" : "w-[104px]"
      } ${
        isSelected
          ? "border-[#E5B83F] bg-[#073B3A]/90 shadow-[0_0_0_1px_rgba(229,184,63,0.4)]"
          : "border-transparent bg-transparent hover:border-[#A8DDE0]/45 hover:bg-[#073B3A]/55"
      }`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded bg-[#073B3A]/60 p-1 shadow-sm group-hover:bg-[#0B302F]">
        <AppIcon name={app.id} size={compact ? 30 : 36} />
      </div>
      <span className="mt-1.5 rounded bg-[#062828]/85 px-1.5 py-0.5 text-xs font-semibold leading-tight text-[#EAF4F1]">
        {app.label}
      </span>
      <span className="mt-0.5 font-mono text-[10px] tracking-wider text-[#B7D1CC] drop-shadow-[0_1px_1px_rgba(0,0,0,0.85)]">
        {app.fileName}
      </span>
    </button>
  );
}
