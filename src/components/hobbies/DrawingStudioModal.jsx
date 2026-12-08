import React, { useEffect, useRef, useState } from 'react';
import {
  Pencil,
  Eraser,
  Square,
  Circle,
  Triangle,
  Minus,
  Star,
  Undo2,
  Trash2,
  Download,
} from 'lucide-react';

const COLORS = [
  '#1f2328',
  '#ff2d6a',
  '#0a78f5',
  '#2ed8a7',
  '#ffc845',
  '#8c6eff',
  '#ff8a5b',
  '#16a34a',
];

const TOOLS = [
  { id: 'pencil', label: 'Pencil', icon: Pencil },
  { id: 'eraser', label: 'Eraser', icon: Eraser },
  { id: 'line', label: 'Line', icon: Minus },
  { id: 'rect', label: 'Rectangle', icon: Square },
  { id: 'circle', label: 'Circle', icon: Circle },
  { id: 'triangle', label: 'Triangle', icon: Triangle },
  { id: 'star', label: 'Star', icon: Star },
];

const MAX_HISTORY = 25;

function drawShapePath(ctx, tool, x0, y0, x1, y1) {
  ctx.beginPath();
  if (tool === 'line') {
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    return;
  }
  if (tool === 'rect') {
    ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    return;
  }
  if (tool === 'circle') {
    const rx = Math.abs(x1 - x0) / 2;
    const ry = Math.abs(y1 - y0) / 2;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    ctx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }
  if (tool === 'triangle') {
    const midX = (x0 + x1) / 2;
    ctx.moveTo(midX, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x0, y1);
    ctx.closePath();
    ctx.stroke();
    return;
  }
  if (tool === 'star') {
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const outerR = Math.max(6, Math.hypot(x1 - x0, y1 - y0) / 2);
    const innerR = outerR * 0.44;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const px = cx + r * Math.cos(angle);
      const py = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

export default function DrawingStudioModal() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const snapshotRef = useRef(null);
  const historyRef = useRef([]);

  const [tool, setTool] = useState('pencil');
  const [color, setColor] = useState('#1f2328');
  const [brushSize, setBrushSize] = useState(5);
  const [undoCount, setUndoCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = 960;
    canvas.height = 560;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const initialShot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = [initialShot];
    setUndoCount(0);
  }, []);

  const pushHistory = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const next = [...historyRef.current, snap].slice(-MAX_HISTORY);
    historyRef.current = next;
    setUndoCount(Math.max(0, next.length - 1));
  };

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height,
    };
  };

  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    canvas.setPointerCapture?.(e.pointerId);
    const pt = getPoint(e);
    drawingRef.current = true;
    startRef.current = pt;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize * 1.4;
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;

    if (tool === 'pencil' || tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
      ctx.stroke();
    } else {
      snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const pt = getPoint(e);
    if (tool === 'pencil' || tool === 'eraser') {
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else if (snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
      drawShapePath(ctx, tool, startRef.current.x, startRef.current.y, pt.x, pt.y);
    }
  };

  const finishStroke = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    snapshotRef.current = null;
    if (e?.pointerId != null) {
      try {
        canvasRef.current?.releasePointerCapture?.(e.pointerId);
      } catch {
        // pointer capture already released
      }
    }
    pushHistory();
  };

  const handleUndo = () => {
    if (historyRef.current.length <= 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const next = historyRef.current.slice(0, -1);
    historyRef.current = next;
    ctx.putImageData(next[next.length - 1], 0, 0);
    setUndoCount(Math.max(0, next.length - 1));
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    pushHistory();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'sahaj-sketch.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="hobby-detail-body draw-studio">
      <div className="draw-toolbar" role="toolbar" aria-label="Drawing tools">
        <div className="draw-tool-group">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`draw-tool-btn ${tool === t.id ? 'active' : ''}`}
                onClick={() => setTool(t.id)}
                title={t.label}
                aria-label={t.label}
                aria-pressed={tool === t.id}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </div>

        <div className="draw-tool-group draw-colors" role="group" aria-label="Brush color">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`draw-swatch ${color === c && tool !== 'eraser' ? 'active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => {
                setColor(c);
                if (tool === 'eraser') setTool('pencil');
              }}
              aria-label={`Color ${c}`}
              title={c}
            />
          ))}
        </div>

        <div className="draw-tool-group draw-size-group">
          <label className="draw-size-label" htmlFor="brush-size-range">
            <span>Size {brushSize}px</span>
            <input
              id="brush-size-range"
              type="range"
              min="2"
              max="28"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="draw-tool-group draw-actions">
          <button
            type="button"
            className="draw-tool-btn"
            onClick={handleUndo}
            disabled={undoCount === 0}
            title="Undo"
            aria-label="Undo last stroke"
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            className="draw-tool-btn"
            onClick={handleClear}
            title="Clear canvas"
            aria-label="Clear canvas"
          >
            <Trash2 size={16} />
          </button>
          <button
            type="button"
            className="draw-download-btn"
            onClick={handleDownload}
            title="Download PNG"
          >
            <Download size={15} />
            <span>PNG</span>
          </button>
        </div>
      </div>

      <div className="draw-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="draw-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        />
      </div>
    </div>
  );
}
