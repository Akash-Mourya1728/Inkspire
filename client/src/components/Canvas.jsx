import { MousePointer2, Plus } from "lucide-react";
import { useState, useRef ,useEffect} from "react";

export default function Canvas({ activeTool }) {
  const [shapes, setShapes] = useState([]);
  const [startPoint, setStartPoint] = useState(null);
  const [currentPoint, setCurrentPoint] = useState(null);
  const [selectedShapeId, setSelectedShapeId] = useState(null);
  const [dragOffset, setDragOffset] = useState(null);
  const [resizeHandle, setResizeHandle] = useState(null);
  const [resizeStart, setResizeStart] = useState(null);
  const [history, setHistory] = useState([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const actionStartShapesRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

const panStartRef = useRef(null);


  useEffect(() => {
function handleKeyDown(event) {
  const target = event.target;

  if (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA")
  ) {
    return;
  }

  // Undo: Ctrl + Z
if (
  (event.ctrlKey || event.metaKey) &&
  event.key.toLowerCase() === "z" &&
  !event.shiftKey
) {
  event.preventDefault();
  undo();
  return;
}

// Redo: Ctrl + Y or Ctrl + Shift + Z
if (
  (event.ctrlKey || event.metaKey) &&
  (event.key.toLowerCase() === "y" ||
    (event.key.toLowerCase() === "z" && event.shiftKey))
) {
  event.preventDefault();
  redo();
  return;
}


  // Duplicate: Ctrl + D
  if (
    (event.ctrlKey || event.metaKey) &&
    event.key.toLowerCase() === "d"
  ) {
    event.preventDefault();

    if (selectedShapeId === null) return;

    const selectedShape = shapes.find(
      (shape) => shape.id === selectedShapeId
    );

    if (!selectedShape) return;

    const duplicatedShape = {
      ...selectedShape,
      id: crypto.randomUUID(),
      x: selectedShape.x + 20,
      y: selectedShape.y + 20,
    };

    const updatedShapes = [...shapes, duplicatedShape];

    setShapes(updatedShapes);
    saveHistory(updatedShapes);
    setSelectedShapeId(duplicatedShape.id);

    return;
  }

  // Delete: Delete / Backspace
  if (event.key !== "Delete" && event.key !== "Backspace") {
    return;
  }

  if (selectedShapeId === null) return;

  const updatedShapes = shapes.filter(
    (shape) => shape.id !== selectedShapeId
  );

  if (updatedShapes.length === shapes.length) return;

  event.preventDefault();

  setShapes(updatedShapes);
  saveHistory(updatedShapes);
  setSelectedShapeId(null);
}

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [selectedShapeId, shapes, history, historyIndex]);



  function saveHistory(nextShapes) {
  const updatedHistory = history.slice(0, historyIndex + 1);

  updatedHistory.push(nextShapes);

  setHistory(updatedHistory);
  setHistoryIndex(updatedHistory.length - 1);
}

function undo() {
  if (historyIndex === 0) return;

  const nextIndex = historyIndex - 1;

  setHistoryIndex(nextIndex);
  setShapes(history[nextIndex]);
  setSelectedShapeId(null);
}

function redo() {
  if (historyIndex === history.length - 1) return;

  const nextIndex = historyIndex + 1;

  setHistoryIndex(nextIndex);
  setShapes(history[nextIndex]);
  setSelectedShapeId(null);
}

function zoomIn() {
  setZoom((prevZoom) => Math.min(prevZoom + 0.1, 2));
}

function zoomOut() {
  setZoom((prevZoom) => Math.max(prevZoom - 0.1, 0.25));
}

function resetZoom() {
  setZoom(1);
}

function getPointerPosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = (event.clientX - rect.left - pan.x) / zoom;
  const y = (event.clientY - rect.top - pan.y) / zoom;

  return { x, y };
}
// pointer Down

function handlePointerDown(event) {
  const point = getPointerPosition(event);

  // Hand Tool: Start Canvas Pan
if (activeTool === "Hand") {
  event.currentTarget.setPointerCapture(event.pointerId);

  panStartRef.current = {
    mouseX: event.clientX,
    mouseY: event.clientY,
    panX: pan.x,
    panY: pan.y,
  };

  return;
}

  if (activeTool === "Select") {
    const selectedShape = shapes.find(
      (shape) => shape.id === selectedShapeId
    );

    // Resize handles
    if (selectedShape) {
      const handles = [
        { name: "top-left", x: selectedShape.x, y: selectedShape.y },
        { name: "top-right", x: selectedShape.x + selectedShape.width, y: selectedShape.y },
        { name: "bottom-left", x: selectedShape.x, y: selectedShape.y + selectedShape.height },
        { name: "bottom-right", x: selectedShape.x + selectedShape.width, y: selectedShape.y + selectedShape.height },
      ];

      const clickedHandle = handles.find((handle) =>
        Math.abs(point.x - handle.x) <= 10 &&
        Math.abs(point.y - handle.y) <= 10
      );

      if (clickedHandle) {
        event.currentTarget.setPointerCapture(event.pointerId);

        actionStartShapesRef.current = [...shapes];

        setResizeHandle(clickedHandle.name);
        setResizeStart({ ...selectedShape });
        setDragOffset(null);

        return;
      }
    }

const clickedShape = [...shapes].reverse().find((shape) => {
  if (shape.type === "Circle") {
    const centerX = shape.x + shape.width / 2;
    const centerY = shape.y + shape.height / 2;

    const radiusX = shape.width / 2;
    const radiusY = shape.height / 2;

    if (radiusX === 0 || radiusY === 0) return false;

    const dx = (point.x - centerX) / radiusX;
    const dy = (point.y - centerY) / radiusY;

    return dx * dx + dy * dy <= 1;
  }

  return (
    point.x >= shape.x &&
    point.x <= shape.x + shape.width &&
    point.y >= shape.y &&
    point.y <= shape.y + shape.height
  );
});

    setSelectedShapeId(clickedShape ? clickedShape.id : null);

    setResizeHandle(null);
    setResizeStart(null);

    if (clickedShape) {
      event.currentTarget.setPointerCapture(event.pointerId);

      actionStartShapesRef.current = [...shapes];

      setDragOffset({
        x: point.x - clickedShape.x,
        y: point.y - clickedShape.y,
      });
    } else {
      setDragOffset(null);
      actionStartShapesRef.current = null;
    }

    return;
  }

if (activeTool !== "Rectangle" && activeTool !== "Circle") {
  return;
}

  event.currentTarget.setPointerCapture(event.pointerId);

  setStartPoint(point);
  setCurrentPoint(point);
}


function handlePointerMove(event) {
  const point = getPointerPosition(event);

  // Hand Tool: Move Canvas
if (activeTool === "Hand" && panStartRef.current) {
  const dx = event.clientX - panStartRef.current.mouseX;
  const dy = event.clientY - panStartRef.current.mouseY;

  setPan({
    x: panStartRef.current.panX + dx,
    y: panStartRef.current.panY + dy,
  });

  return;
}

  // Resize selected rectangle
  if (activeTool === "Select" && resizeHandle && resizeStart) {
    const original = resizeStart;

    let x1 = original.x;
    let y1 = original.y;
    let x2 = original.x + original.width;
    let y2 = original.y + original.height;

    if (resizeHandle.includes("left")) x1 = point.x;
    if (resizeHandle.includes("right")) x2 = point.x;
    if (resizeHandle.includes("top")) y1 = point.y;
    if (resizeHandle.includes("bottom")) y2 = point.y;

    setShapes((prevShapes) =>
      prevShapes.map((shape) =>
        shape.id === selectedShapeId
          ? {
              ...shape,
              x: Math.min(x1, x2),
              y: Math.min(y1, y2),
              width: Math.abs(x2 - x1),
              height: Math.abs(y2 - y1),
            }
          : shape
      )
    );

    return;
  }

  // Move selected rectangle
  if (activeTool === "Select") {
    if (selectedShapeId === null || dragOffset === null) return;

    setShapes((prevShapes) =>
      prevShapes.map((shape) =>
        shape.id === selectedShapeId
          ? {
              ...shape,
              x: point.x - dragOffset.x,
              y: point.y - dragOffset.y,
            }
          : shape
      )
    );

    return;
  }

// Rectangle and Circle preview
if (activeTool !== "Rectangle" && activeTool !== "Circle") {
  return;
}

if (startPoint === null) return;

setCurrentPoint(point);
}

 function handlePointerUp(event) {
  // Hand Tool: Stop Canvas Pan
if (activeTool === "Hand") {
  panStartRef.current = null;
  return;
}


  if (activeTool === "Select") {
    const originalShapes = actionStartShapesRef.current;

    if (originalShapes !== null) {
      const hasChanged =
        JSON.stringify(originalShapes) !== JSON.stringify(shapes);

      if (hasChanged) {
        saveHistory(shapes);
      }
    }

    actionStartShapesRef.current = null;

    setDragOffset(null);
    setResizeHandle(null);
    setResizeStart(null);

    return;
  }
if (activeTool !== "Rectangle" && activeTool !== "Circle") {
  return;
}
  if (startPoint === null) return;

  const point = getPointerPosition(event);

  const newShape = {
    id: crypto.randomUUID(),
    type: activeTool,
    x: Math.min(startPoint.x, point.x),
    y: Math.min(startPoint.y, point.y),
    width: Math.abs(point.x - startPoint.x),
    height: Math.abs(point.y - startPoint.y),
  };

  if (newShape.width > 0 && newShape.height > 0) {
    const updatedShapes = [...shapes, newShape];

    setShapes(updatedShapes);
    saveHistory(updatedShapes);
  }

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
        backgroundSize: `${22 * zoom}px ${22 * zoom}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
      }}
    >
      <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-xl border border-violet-100 bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
        <span className="text-xs text-slate-400">Active tool</span>

        <span className="ml-2 text-xs font-semibold text-violet-600">
          {activeTool}
        </span>
      </div>

      <div className="absolute left-5 top-20 z-50 flex gap-2">
  <button onClick={undo} className="rounded bg-white px-3 py-2 shadow">
    Undo
  </button>

  <button onClick={redo} className="rounded bg-white px-3 py-2 shadow">
    Redo
  </button>
</div>

      <svg
        className="absolute inset-0 h-full w-full"
        style={{ pointerEvents: "none" }}
      >
      <g transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}>
{shapes.map((shape, index) => (
  shape.type === "Circle" ? (
    <ellipse
      key={index}
      cx={shape.x + shape.width / 2}
      cy={shape.y + shape.height / 2}
      rx={shape.width / 2}
      ry={shape.height / 2}
      fill="rgba(139, 92, 246, 0.10)"
      stroke={shape.id === selectedShapeId ? "#ec4899" : "#8b5cf6"}
      strokeWidth={shape.id === selectedShapeId ? 3 : 2}
    />
  ) : (
    <rect
      key={index}
      x={shape.x}
      y={shape.y}
      width={shape.width}
      height={shape.height}
      fill="rgba(139, 92, 246, 0.10)"
      stroke={shape.id === selectedShapeId ? "#ec4899" : "#8b5cf6"}
      strokeWidth={shape.id === selectedShapeId ? 3 : 2}
      rx={4}
    />
  )
))}

              {shapes
        .filter((shape) => shape.id === selectedShapeId)
        .map((shape) => {
          const handles = [
            { x: shape.x, y: shape.y },
            { x: shape.x + shape.width, y: shape.y },
            { x: shape.x, y: shape.y + shape.height },
            { x: shape.x + shape.width, y: shape.y + shape.height },
          ];

          return handles.map((handle, index) => (
            <circle
              key={index}
              cx={handle.x}
              cy={handle.y}
              r={5}
              fill="white"
              stroke="#ec4899"
              strokeWidth={2}
            />
          ));
        })}

        {activeTool === "Rectangle" && startPoint && currentPoint && (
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
        {/* Circle Preview */}
        {activeTool === "Circle" && startPoint && currentPoint && (
          <ellipse
            cx={(startPoint.x + currentPoint.x) / 2}
            cy={(startPoint.y + currentPoint.y) / 2}
            rx={Math.abs(currentPoint.x - startPoint.x) / 2}
            ry={Math.abs(currentPoint.y - startPoint.y) / 2}
            fill="rgba(139, 92, 246, 0.10)"
            stroke="#8b5cf6"
            strokeWidth={2}
            strokeDasharray="6 4"
          />
        )}
      </g>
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
    <div
      className="absolute bottom-5 right-5 flex items-center gap-3 rounded-xl border border-white bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        onClick={zoomOut}
        className="text-lg font-semibold text-slate-600"
      >
        −
      </button>

      <button
        onClick={resetZoom}
        className="text-xs font-semibold text-slate-600"
      >
        {Math.round(zoom * 100)}%
      </button>

      <button
        onClick={zoomIn}
        className="text-lg font-semibold text-slate-600"
      >
        +
      </button>
    </div>
    </section>
  );
}
