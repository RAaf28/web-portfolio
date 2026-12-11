"use client";

export type ContextMenuState = {
  open: boolean;
  x: number;
  y: number;
};

type DesktopContextMenuProps = {
  menu: ContextMenuState;
  compactIcons: boolean;
  sortAlphabetical: boolean;
  onClose: () => void;
  onToggleCompact: () => void;
  onToggleSort: () => void;
  onRefresh: () => void;
  onAboutOs: () => void;
};

export function DesktopContextMenu({
  menu,
  compactIcons,
  sortAlphabetical,
  onClose,
  onToggleCompact,
  onToggleSort,
  onRefresh,
  onAboutOs,
}: DesktopContextMenuProps) {
  if (!menu.open) {
    return null;
  }

  return (
    <div
      role="menu"
      aria-label="Desktop actions"
      style={{
        left: menu.x,
        top: menu.y,
      }}
      onClick={(e) => e.stopPropagation()}
      className="xp-window fixed z-50 w-52 overflow-hidden p-1 shadow-2xl"
    >
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onToggleCompact();
          onClose();
        }}
        className="flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs text-[#EAF4F1] hover:bg-[#102B82]"
      >
        <span>View: {compactIcons ? "Compact icons" : "Default icons"}</span>
        <span className="font-mono text-[10px] text-[#E5B83F]">Toggle</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onToggleSort();
          onClose();
        }}
        className="flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs text-[#EAF4F1] hover:bg-[#102B82]"
      >
        <span>Sort icons: {sortAlphabetical ? "A–Z" : "Default"}</span>
        <span className="font-mono text-[10px] text-[#E5B83F]">Switch</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onRefresh();
          onClose();
        }}
        className="flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs text-[#EAF4F1] hover:bg-[#102B82]"
      >
        <span>Refresh Desktop</span>
      </button>

      <div className="my-1 border-t border-[#A8DDE0]/20" />

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onAboutOs();
          onClose();
        }}
        className="flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs text-[#EAF4F1] hover:bg-[#102B82]"
      >
        <span>About Rafly OS</span>
      </button>
    </div>
  );
}
