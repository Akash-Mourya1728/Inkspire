import { useState } from "react";
import { MousePointer2, Plus } from "lucide-react";

export default function Canvas({activeTool}) {

  const [shapes, setShapes] = useState([]);
  const [startPoint, setStartPoint] = useState(null);
  const [currentPoint, setCurrentPoint] = useState(null);

  function handlePointerDown(event) {
  if (activeTool !== "Rectangle") return;

  event.currentTarget.setPointerCapture(event.pointerId);

  const point = getPointerPosition(event);

    setStartPoint(point);
    setCurrentPoint(point);
  }

  function handlePointerMove(event) {
    if (activeTool !== "Rectangle") return;

    if (startPoint === null) return;

    const point = getPointerPosition(event);

    setCurrentPoint(point);
  }
  function getPointerPosition(event) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    return { x, y };
  }

  function handlePointerUp(event) {
  if (activeTool !== "Rectangle") return;

  if (startPoint === null || currentPoint === null) return;

  const newShape = {
    type: "Rectangle",

    x: Math.min(startPoint.x, currentPoint.x),
    y: Math.min(startPoint.y, currentPoint.y),

    width: Math.abs(currentPoint.x - startPoint.x),
    height: Math.abs(currentPoint.y - startPoint.y),
  };

  setShapes((prevShapes) => [...prevShapes, newShape]);

  setStartPoint(null);
  setCurrentPoint(null);
  }



  return (
  <section
    className="relative flex-1 overflow-hidden bg-[#faf9ff]"
    onPointerDown={handlePointerDown}
    onPointerMove={handlePointerMove}
    onPointerUp={handlePointerUp}
    style={{
      backgroundImage:
        "radial-gradient(circle, #d8d3e8 1px, transparent 1px)",
      backgroundSize: "22px 22px",
    }}
  >


      <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-xl border border-violet-100 bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
      <span className="text-xs text-slate-400">
        Active tool
      </span>

      <span className="ml-2 text-xs font-semibold text-violet-600">
        {activeTool}
      </span>
    </div>
    

    <svg
      className="absolute inset-0 h-full w-full"
      style={{ pointerEvents: "none" }}
    >
      {shapes.map((shape, index) => (
        <rect
          key={index}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          fill="rgba(139, 92, 246, 0.10)"
          stroke="#8b5cf6"
          strokeWidth={2}
          rx={4}
        />
      ))}

      {activeTool === "Rectangle" &&
  startPoint &&
  currentPoint && (
    <rect
      x={Math.min(startPoint.x, currentPoint.x)}
      y={Math.min(startPoint.y, currentPoint.y)}
      width={Math.abs(currentPoint.x - startPoint.x)}
      height={Math.abs(currentPoint.y - startPoint.y)}
      fill="rgba(139, 92, 246, 0.10)"
      stroke="#8b5cf6"
      strokeWidth={2}
      strokeDasharray="6 4"
      rx={4}
    />
  )}

    </svg>


      {/* Canvas welcome message */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg shadow-purple-100">
          <MousePointer2 size={28} className="text-violet-500" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-slate-700">
          Your ideas start here
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Select a tool and bring your imagination to life.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-white px-4 py-2.5 text-sm font-medium text-violet-600 shadow-sm">
          <Plus size={16} />
          Start creating
        </div>
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-xl border border-white bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur">
        <span className="text-sm font-medium text-slate-500">−</span>
        <span className="text-xs font-semibold text-slate-600">100%</span>
        <span className="text-sm font-medium text-slate-500">+</span>
      </div>
    </section>
  );
}
