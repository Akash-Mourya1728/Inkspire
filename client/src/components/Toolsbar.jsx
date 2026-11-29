
import {
  MousePointer2,
  Hand,
  Square,
  Circle,
  Diamond,
  ArrowUpRight,
  Minus,
  Pencil,
  Type,
  Eraser,
} from "lucide-react";

const tools = [
  { name: "Select", icon: MousePointer2, shortcut: "1" },
  { name: "Hand", icon: Hand, shortcut: "2" },
  { name: "Rectangle", icon: Square, shortcut: "3" },
  { name: "Circle", icon: Circle, shortcut: "4" },
  { name: "Diamond", icon: Diamond, shortcut: "5" },
  { name: "Arrow", icon: ArrowUpRight, shortcut: "6" },
  { name: "Line", icon: Minus, shortcut: "7" },
  { name: "Pencil", icon: Pencil, shortcut: "8" },
  { name: "Text", icon: Type, shortcut: "9" },
  { name: "Eraser", icon: Eraser, shortcut: "0" },
];

export default function Toolbar({activeTool, setActiveTool}) {
  return (
    <aside className="absolute left-5 top-1/2 -translate-y-1/2 z-20">
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/70 bg-white/85 p-2 shadow-xl shadow-purple-200/40 backdrop-blur-xl">
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.name;

          return (
            <button
              key={tool.name}
              title={`${tool.name} (${tool.shortcut})`}
              onClick={() => setActiveTool(tool.name)}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-violet-600 text-white shadow-md shadow-violet-300"
                  : "text-slate-500 hover:bg-violet-50 hover:text-violet-600"
              }`}
            >
              <Icon size={20} strokeWidth={1.8} />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
