
import { Command, Keyboard, ZoomIn, ZoomOut } from "lucide-react";

export default function BottomBar() {
  return (
    <footer className="relative z-30 flex h-14 shrink-0 items-center justify-between border-t border-violet-100/80 bg-white/80 px-6 backdrop-blur-xl">
      {/* Left status */}
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />

        <span className="text-xs font-medium text-slate-500">
          All changes saved
        </span>
      </div>

      {/* Center shortcut hint */}
      <div className="hidden items-center gap-2 rounded-lg bg-violet-50 px-3 py-1.5 sm:flex">
        <Keyboard size={14} className="text-violet-500" />

        <span className="text-xs text-slate-500">
          Press
        </span>

        <kbd className="rounded border border-violet-100 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-violet-600">
          ?
        </kbd>

        <span className="text-xs text-slate-500">
          for shortcuts
        </span>
      </div>

      {/* Right zoom controls */}
      <div className="flex items-center gap-3">
        <button
          title="Zoom out"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
        >
          <ZoomOut size={16} />
        </button>

        <span className="text-xs font-semibold text-slate-600">
          100%
        </span>

        <button
          title="Zoom in"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
        >
          <ZoomIn size={16} />
        </button>
      </div>
    </footer>
  );
}
