"use client";

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { TASKBAR_HEIGHT, useWindowManager, type WindowState } from "./WindowContext";
import { WindowTitleBar } from "./WindowTitleBar";

type AppWindowProps = {
  win: WindowState;
  isActive: boolean;
  isTablet?: boolean;
  children: ReactNode;
};

export function AppWindow({ win, isActive, isTablet = false, children }: AppWindowProps) {
  const { focusWindow, minimizeWindow, toggleMaximize, closeWindow, moveWindow, resizeWindow } =
    useWindowManager();
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus({ preventScroll: true });

    return () => {
      if (openerRef.current && openerRef.current.isConnected) {
        openerRef.current.focus({ preventScroll: true });
      }
    };
  }, []);

  if (win.isMinimized) {
    return null;
  }

  const handleTitlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || win.isMaximized || event.pointerType === "touch") return;
    focusWindow(win.id);

    const startX = event.clientX;
    const startY = event.clientY;
    const originX = win.x;
    const originY = win.y;

    const handleMove = (moveEvent: PointerEvent) => {
      moveWindow(win.id, originX + (moveEvent.clientX - startX), originY + (moveEvent.clientY - startY));
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  const handleResizePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || win.isMaximized) return;
    event.stopPropagation();
    focusWindow(win.id);

    const startX = event.clientX;
    const startY = event.clientY;
    const originW = win.width;
    const originH = win.height;

    const handleMove = (moveEvent: PointerEvent) => {
      resizeWindow(
        win.id,
        originW + (moveEvent.clientX - startX),
        originH + (moveEvent.clientY - startY)
      );
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  const titleId = `win-title-${win.id.replace(":", "-")}`;

  const positionStyle = win.isMaximized
    ? {
        left: 6,
        top: 6,
        width: "calc(100vw - 12px)",
        height: `calc(100vh - ${TASKBAR_HEIGHT + 12}px)`,
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <section
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      style={positionStyle}
      className={`xp-window fixed flex flex-col outline-none ${
        isActive ? "xp-window-active" : "xp-window-inactive"
      }`}
      onPointerDown={() => {
        if (!isActive) focusWindow(win.id);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          closeWindow(win.id);
        }
      }}
    >
      <WindowTitleBar
        title={win.title}
        fileName={win.fileName}
        iconName={win.kind === "project" ? "project-folder" : win.appId}
        isActive={isActive}
        isMaximized={win.isMaximized}
        canDrag={!isTablet}
        titleId={titleId}
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => toggleMaximize(win.id)}
        onMinimize={() => minimizeWindow(win.id)}
        onToggleMaximize={() => toggleMaximize(win.id)}
        onClose={() => closeWindow(win.id)}
      />

      <div className="xp-window-body min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">{children}</div>

      {!win.isMaximized && !isTablet && (
        <div
          aria-hidden="true"
          title="Drag to resize"
          onPointerDown={handleResizePointerDown}
          className="absolute right-0 bottom-0 h-4 w-4 cursor-nwse-resize"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="pointer-events-none ml-auto mt-0.5 mr-0.5 opacity-60"
          >
            <path d="M12 4L4 12M12 8L8 12" stroke="#A8DDE0" strokeWidth="1.4" />
          </svg>
        </div>
      )}
    </section>
  );
}
