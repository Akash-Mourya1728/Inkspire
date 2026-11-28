import { PenLine, Sparkles, Undo2, Redo2, Share2 } from "lucide-react";

function Navbar() {
  return (
    <header className="h-16 w-full border-b border-violet-100/80 bg-white/90 px-6 flex items-center justify-between">

      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md shadow-violet-200">
          <PenLine size={21} strokeWidth={2.2} />

          <Sparkles
            size={11}
            className="absolute right-1 top-1 text-violet-100"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-[21px] font-bold tracking-[-0.8px] text-gray-900">
            Inkspire
          </span>

          <span className="-mt-1 text-[10px] font-medium tracking-[1.8px] text-violet-500 uppercase">
            creative space
          </span>
        </div>
      </div>

      {/* Drawing title */}
      <div className="rounded-lg px-3 py-2 text-sm font-medium tracking-tight text-gray-500 hover:bg-gray-50">
        Untitled drawing
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          className="rounded-lg p-2 text-gray-500 transition hover:bg-violet-50 hover:text-violet-600"
          title="Undo"
        >
          <Undo2 size={18} />
        </button>

        <button
          className="rounded-lg p-2 text-gray-500 transition hover:bg-violet-50 hover:text-violet-600"
          title="Redo"
        >
          <Redo2 size={18} />
        </button>

        <button className="ml-2 rounded-xl border border-violet-100 bg-white px-4 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50">
          Save
        </button>

        <button className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-violet-200 transition hover:bg-violet-700">
          <Share2 size={15} />
          Share
        </button>
      </div>
    </header>
  );
}

export default Navbar;