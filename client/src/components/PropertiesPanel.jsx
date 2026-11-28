
import { Palette, Minus, Plus, ChevronDown } from "lucide-react";

const colors = [
  "#1e1b4b",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#16a34a",
  "#2563eb",
  "#64748b",
  "#ffffff",
];

export default function PropertiesPanel() {
  return (
    <aside className="absolute right-5 top-24 z-20 w-64 rounded-2xl border border-white/80 bg-white/90 p-5 shadow-xl shadow-purple-200/30 backdrop-blur-xl">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">
          Properties
        </h3>
        <ChevronDown size={16} className="text-slate-400" />
      </div>

      {/* Empty state */}
      <div className="mb-5 rounded-xl bg-violet-50/70 px-3 py-4 text-center">
        <Palette size={22} className="mx-auto mb-2 text-violet-400" />
        <p className="text-xs font-medium text-slate-600">
          No selection
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          Select an element to edit
        </p>
      </div>

      {/* Colors */}
      <div className="mb-5">
        <p className="mb-3 text-xs font-semibold text-slate-500">
          COLOR
        </p>

        <div className="flex flex-wrap gap-2">
          {colors.map((color, index) => (
            <button
              key={color}
              title={color}
              className={`h-7 w-7 rounded-lg border transition hover:scale-110 ${
                index === 1
                  ? "ring-2 ring-violet-300 ring-offset-2"
                  : "border-slate-200"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Stroke width */}
      <div className="mb-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-500">
            STROKE WIDTH
          </p>
          <span className="text-xs font-medium text-slate-600">
            2 px
          </span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
          <Minus size={14} className="text-slate-400" />
          <div className="h-1 flex-1 rounded-full bg-violet-200">
            <div className="h-1 w-1/3 rounded-full bg-violet-500" />
          </div>
          <Plus size={14} className="text-slate-400" />
        </div>
      </div>

      {/* Opacity */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-500">
            OPACITY
          </p>
          <span className="text-xs font-medium text-slate-600">
            100%
          </span>
        </div>

        <div className="h-1.5 rounded-full bg-slate-100">
          <div className="h-1.5 w-full rounded-full bg-violet-500" />
        </div>
      </div>
    </aside>
  );
}
