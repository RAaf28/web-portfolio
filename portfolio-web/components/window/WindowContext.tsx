"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { getAppDefinition, type AppId } from "@/lib/data/apps";
import { getProjectBySlug, type ProjectSlug } from "@/lib/data/projects";

export const TASKBAR_HEIGHT = 48;
const VIEWPORT_PADDING = 12;

export type WindowId = AppId | `project:${ProjectSlug}`;

export type WindowState = {
  id: WindowId;
  kind: "app" | "project";
  appId: AppId;
  projectSlug?: ProjectSlug;
  title: string;
  fileName: string;
  isMinimized: boolean;
  isMaximized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  zIndex: number;
};

type ManagerState = {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  topZ: number;
  welcomeDismissed: boolean;
  startMenuOpen: boolean;
  quickSearchOpen: boolean;
  announcement: string;
};

type Action =
  | { type: "OPEN_APP"; appId: AppId; viewport: { width: number; height: number } }
  | { type: "OPEN_PROJECT"; slug: ProjectSlug; viewport: { width: number; height: number } }
  | { type: "CLOSE_WINDOW"; id: WindowId }
  | { type: "FOCUS_WINDOW"; id: WindowId }
  | { type: "MINIMIZE_WINDOW"; id: WindowId }
  | { type: "TOGGLE_TASKBAR_WINDOW"; id: WindowId }
  | { type: "TOGGLE_MAXIMIZE"; id: WindowId }
  | {
      type: "MOVE_WINDOW";
      id: WindowId;
      x: number;
      y: number;
      viewport: { width: number; height: number };
    }
  | {
      type: "RESIZE_WINDOW";
      id: WindowId;
      width: number;
      height: number;
      viewport: { width: number; height: number };
    }
  | { type: "CLAMP_ALL"; viewport: { width: number; height: number } }
  | { type: "DISMISS_WELCOME" }
  | { type: "SET_START_MENU"; open: boolean }
  | { type: "SET_QUICK_SEARCH"; open: boolean }
  | { type: "CYCLE_NEXT_WINDOW" }
  | { type: "RESET_DESKTOP" };

function getViewport(): { width: number; height: number } {
  if (typeof window === "undefined") {
    return { width: 1280, height: 800 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function clampPosition(
  x: number,
  y: number,
  width: number,
  viewport: { width: number; height: number }
): { x: number; y: number } {
  const maxY = Math.max(VIEWPORT_PADDING, viewport.height - TASKBAR_HEIGHT - 44);
  const minX = -Math.max(0, width - 140);
  const maxX = Math.max(VIEWPORT_PADDING, viewport.width - 140);
  return {
    x: Math.min(Math.max(x, minX), maxX),
    y: Math.min(Math.max(y, VIEWPORT_PADDING), maxY),
  };
}

function computeDefaultBounds(
  defaultSize: { width: number; height: number },
  minSize: { width: number; height: number },
  existingCount: number,
  viewport: { width: number; height: number }
) {
  const safeMaxWidth = Math.max(320, viewport.width - 148);
  const safeMaxHeight = Math.max(300, viewport.height - TASKBAR_HEIGHT - 36);
  const width = Math.min(defaultSize.width, safeMaxWidth);
  const height = Math.min(defaultSize.height, safeMaxHeight);

  const cascade = (existingCount % 5) * 26;
  const preferredLeft = viewport.width >= 980 ? 136 : 24;
  const maxStartX = Math.max(preferredLeft, viewport.width - width - 24);
  const rawX = Math.min(preferredLeft + cascade + 40, maxStartX);
  const rawY = Math.min(28 + cascade, Math.max(16, viewport.height - TASKBAR_HEIGHT - height - 16));

  return {
    x: Math.max(12, rawX),
    y: Math.max(12, rawY),
    width,
    height,
    minWidth: Math.min(minSize.width, safeMaxWidth),
    minHeight: Math.min(minSize.height, safeMaxHeight),
  };
}

function findNextTopVisibleWindow(windows: WindowState[], excludeId?: WindowId): WindowId | null {
  const candidates = windows
    .filter((w) => w.id !== excludeId && !w.isMinimized)
    .sort((a, b) => b.zIndex - a.zIndex);
  return candidates[0]?.id ?? null;
}

function reducer(state: ManagerState, action: Action): ManagerState {
  switch (action.type) {
    case "OPEN_APP": {
      const existing = state.windows.find((w) => w.id === action.appId);
      const nextZ = state.topZ + 1;
      if (existing) {
        return {
          ...state,
          windows: state.windows.map((w) =>
            w.id === action.appId ? { ...w, isMinimized: false, zIndex: nextZ } : w
          ),
          activeWindowId: existing.id,
          topZ: nextZ,
          startMenuOpen: false,
          quickSearchOpen: false,
          announcement: `Focused ${existing.title} window`,
        };
      }

      const def = getAppDefinition(action.appId);
      const bounds = computeDefaultBounds(
        def.defaultSize,
        def.minSize,
        state.windows.length,
        action.viewport
      );
      const newWindow: WindowState = {
        id: def.id,
        kind: "app",
        appId: def.id,
        title: def.label,
        fileName: def.fileName,
        isMinimized: false,
        isMaximized: false,
        ...bounds,
        zIndex: nextZ,
      };
      return {
        ...state,
        windows: [...state.windows, newWindow],
        activeWindowId: newWindow.id,
        topZ: nextZ,
        startMenuOpen: false,
        quickSearchOpen: false,
        announcement: `Opened ${def.label} window`,
      };
    }

    case "OPEN_PROJECT": {
      const id: WindowId = `project:${action.slug}`;
      const existing = state.windows.find((w) => w.id === id);
      const nextZ = state.topZ + 1;
      if (existing) {
        return {
          ...state,
          windows: state.windows.map((w) =>
            w.id === id ? { ...w, isMinimized: false, zIndex: nextZ } : w
          ),
          activeWindowId: id,
          topZ: nextZ,
          startMenuOpen: false,
          quickSearchOpen: false,
          announcement: `Focused ${existing.title} project window`,
        };
      }

      const project = getProjectBySlug(action.slug);
      if (!project) return state;

      const bounds = computeDefaultBounds(
        { width: 780, height: 560 },
        { width: 460, height: 360 },
        state.windows.length,
        action.viewport
      );
      const newWindow: WindowState = {
        id,
        kind: "project",
        appId: "projects",
        projectSlug: project.slug,
        title: `${project.name} — Case View`,
        fileName: project.folderName,
        isMinimized: false,
        isMaximized: false,
        ...bounds,
        zIndex: nextZ,
      };

      return {
        ...state,
        windows: [...state.windows, newWindow],
        activeWindowId: id,
        topZ: nextZ,
        startMenuOpen: false,
        quickSearchOpen: false,
        announcement: `Opened ${project.name} project details`,
      };
    }

    case "CLOSE_WINDOW": {
      const target = state.windows.find((w) => w.id === action.id);
      const remaining = state.windows.filter((w) => w.id !== action.id);
      const nextActive =
        state.activeWindowId === action.id
          ? findNextTopVisibleWindow(remaining)
          : state.activeWindowId;
      return {
        ...state,
        windows: remaining,
        activeWindowId: nextActive,
        announcement: target ? `Closed ${target.title} window` : "",
      };
    }

    case "FOCUS_WINDOW": {
      const target = state.windows.find((w) => w.id === action.id);
      if (!target) return state;
      const nextZ = state.topZ + 1;
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        ),
        activeWindowId: action.id,
        topZ: nextZ,
        startMenuOpen: false,
      };
    }

    case "MINIMIZE_WINDOW": {
      const target = state.windows.find((w) => w.id === action.id);
      if (!target) return state;
      const nextActive =
        state.activeWindowId === action.id
          ? findNextTopVisibleWindow(state.windows, action.id)
          : state.activeWindowId;
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isMinimized: true } : w
        ),
        activeWindowId: nextActive,
        announcement: `Minimized ${target.title} window`,
      };
    }

    case "TOGGLE_TASKBAR_WINDOW": {
      const target = state.windows.find((w) => w.id === action.id);
      if (!target) return state;
      if (target.isMinimized || state.activeWindowId !== action.id) {
        const nextZ = state.topZ + 1;
        return {
          ...state,
          windows: state.windows.map((w) =>
            w.id === action.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
          ),
          activeWindowId: action.id,
          topZ: nextZ,
          startMenuOpen: false,
        };
      }
      const nextActive = findNextTopVisibleWindow(state.windows, action.id);
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isMinimized: true } : w
        ),
        activeWindowId: nextActive,
        startMenuOpen: false,
      };
    }

    case "TOGGLE_MAXIMIZE": {
      const nextZ = state.topZ + 1;
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, isMaximized: !w.isMaximized, isMinimized: false, zIndex: nextZ }
            : w
        ),
        activeWindowId: action.id,
        topZ: nextZ,
      };
    }

    case "MOVE_WINDOW": {
      return {
        ...state,
        windows: state.windows.map((w) => {
          if (w.id !== action.id || w.isMaximized) return w;
          const clamped = clampPosition(action.x, action.y, w.width, action.viewport);
          return { ...w, x: clamped.x, y: clamped.y };
        }),
      };
    }

    case "RESIZE_WINDOW": {
      return {
        ...state,
        windows: state.windows.map((w) => {
          if (w.id !== action.id || w.isMaximized) return w;
          const maxWidth = Math.max(w.minWidth, action.viewport.width - w.x - VIEWPORT_PADDING);
          const maxHeight = Math.max(
            w.minHeight,
            action.viewport.height - TASKBAR_HEIGHT - w.y - VIEWPORT_PADDING
          );
          return {
            ...w,
            width: Math.min(Math.max(action.width, w.minWidth), maxWidth),
            height: Math.min(Math.max(action.height, w.minHeight), maxHeight),
          };
        }),
      };
    }

    case "CLAMP_ALL": {
      return {
        ...state,
        windows: state.windows.map((w) => {
          const safeMaxW = Math.max(300, action.viewport.width - 24);
          const safeMaxH = Math.max(260, action.viewport.height - TASKBAR_HEIGHT - 24);
          const width = Math.min(w.width, safeMaxW);
          const height = Math.min(w.height, safeMaxH);
          const clamped = clampPosition(w.x, w.y, width, action.viewport);
          return { ...w, width, height, x: clamped.x, y: clamped.y };
        }),
      };
    }

    case "DISMISS_WELCOME":
      return { ...state, welcomeDismissed: true };

    case "SET_START_MENU":
      return {
        ...state,
        startMenuOpen: action.open,
        quickSearchOpen: action.open ? false : state.quickSearchOpen,
      };

    case "SET_QUICK_SEARCH":
      return {
        ...state,
        quickSearchOpen: action.open,
        startMenuOpen: action.open ? false : state.startMenuOpen,
      };

    case "CYCLE_NEXT_WINDOW": {
      if (state.windows.length === 0) return state;
      const sorted = [...state.windows].sort((a, b) => b.zIndex - a.zIndex);
      const currentIdx = sorted.findIndex((w) => w.id === state.activeWindowId);
      const nextWin = sorted[(currentIdx + 1) % sorted.length];
      if (!nextWin) return state;
      const nextZ = state.topZ + 1;
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === nextWin.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        ),
        activeWindowId: nextWin.id,
        topZ: nextZ,
      };
    }

    case "RESET_DESKTOP":
      return {
        ...state,
        windows: [],
        activeWindowId: null,
        welcomeDismissed: false,
        startMenuOpen: false,
        quickSearchOpen: false,
        announcement: "Desktop workspace reset",
      };

    default:
      return state;
  }
}

type WindowContextValue = {
  windows: WindowState[];
  activeWindowId: WindowId | null;
  welcomeDismissed: boolean;
  startMenuOpen: boolean;
  quickSearchOpen: boolean;
  announcement: string;
  openApp: (appId: AppId) => void;
  openProject: (slug: ProjectSlug) => void;
  closeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  toggleTaskbarWindow: (id: WindowId) => void;
  toggleMaximize: (id: WindowId) => void;
  moveWindow: (id: WindowId, x: number, y: number) => void;
  resizeWindow: (id: WindowId, width: number, height: number) => void;
  dismissWelcome: () => void;
  setStartMenuOpen: (open: boolean) => void;
  setQuickSearchOpen: (open: boolean) => void;
  cycleNextWindow: () => void;
  resetDesktop: () => void;
};

const WindowContext = createContext<WindowContextValue | null>(null);

export function WindowProvider({
  children,
  initialApp,
  initialProject,
}: {
  children: ReactNode;
  initialApp?: AppId;
  initialProject?: ProjectSlug;
}) {
  const [state, dispatch] = useReducer(reducer, {
    windows: [],
    activeWindowId: null,
    topZ: 10,
    welcomeDismissed: false,
    startMenuOpen: false,
    quickSearchOpen: false,
    announcement: "",
  });

  useEffect(() => {
    const viewport = getViewport();
    if (initialProject) {
      dispatch({ type: "OPEN_PROJECT", slug: initialProject, viewport });
    } else if (initialApp) {
      dispatch({ type: "OPEN_APP", appId: initialApp, viewport });
    }
  }, [initialApp, initialProject]);

  useEffect(() => {
    const handleResize = () => {
      dispatch({ type: "CLAMP_ALL", viewport: getViewport() });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        dispatch({ type: "SET_QUICK_SEARCH", open: !state.quickSearchOpen });
      } else if (event.altKey && event.key === "Tab") {
        if (state.windows.length > 0) {
          event.preventDefault();
          dispatch({ type: "CYCLE_NEXT_WINDOW" });
        }
      } else if (event.key === "Escape") {
        if (state.quickSearchOpen) {
          dispatch({ type: "SET_QUICK_SEARCH", open: false });
        } else if (state.startMenuOpen) {
          dispatch({ type: "SET_START_MENU", open: false });
        }
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [state.quickSearchOpen, state.startMenuOpen, state.windows.length]);

  const openApp = useCallback((appId: AppId) => {
    dispatch({ type: "OPEN_APP", appId, viewport: getViewport() });
  }, []);

  const openProject = useCallback((slug: ProjectSlug) => {
    dispatch({ type: "OPEN_PROJECT", slug, viewport: getViewport() });
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    dispatch({ type: "CLOSE_WINDOW", id });
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    dispatch({ type: "FOCUS_WINDOW", id });
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    dispatch({ type: "MINIMIZE_WINDOW", id });
  }, []);

  const toggleTaskbarWindow = useCallback((id: WindowId) => {
    dispatch({ type: "TOGGLE_TASKBAR_WINDOW", id });
  }, []);

  const toggleMaximize = useCallback((id: WindowId) => {
    dispatch({ type: "TOGGLE_MAXIMIZE", id });
  }, []);

  const moveWindow = useCallback((id: WindowId, x: number, y: number) => {
    dispatch({ type: "MOVE_WINDOW", id, x, y, viewport: getViewport() });
  }, []);

  const resizeWindow = useCallback((id: WindowId, width: number, height: number) => {
    dispatch({ type: "RESIZE_WINDOW", id, width, height, viewport: getViewport() });
  }, []);

  const dismissWelcome = useCallback(() => {
    dispatch({ type: "DISMISS_WELCOME" });
  }, []);

  const setStartMenuOpen = useCallback((open: boolean) => {
    dispatch({ type: "SET_START_MENU", open });
  }, []);

  const setQuickSearchOpen = useCallback((open: boolean) => {
    dispatch({ type: "SET_QUICK_SEARCH", open });
  }, []);

  const cycleNextWindow = useCallback(() => {
    dispatch({ type: "CYCLE_NEXT_WINDOW" });
  }, []);

  const resetDesktop = useCallback(() => {
    dispatch({ type: "RESET_DESKTOP" });
  }, []);

  const value = useMemo<WindowContextValue>(
    () => ({
      ...state,
      openApp,
      openProject,
      closeWindow,
      focusWindow,
      minimizeWindow,
      toggleTaskbarWindow,
      toggleMaximize,
      moveWindow,
      resizeWindow,
      dismissWelcome,
      setStartMenuOpen,
      setQuickSearchOpen,
      cycleNextWindow,
      resetDesktop,
    }),
    [
      state,
      openApp,
      openProject,
      closeWindow,
      focusWindow,
      minimizeWindow,
      toggleTaskbarWindow,
      toggleMaximize,
      moveWindow,
      resizeWindow,
      dismissWelcome,
      setStartMenuOpen,
      setQuickSearchOpen,
      cycleNextWindow,
      resetDesktop,
    ]
  );

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
}

export function useWindowManager(): WindowContextValue {
  const ctx = useContext(WindowContext);
  if (!ctx) {
    throw new Error("useWindowManager must be used within a WindowProvider");
  }
  return ctx;
}
