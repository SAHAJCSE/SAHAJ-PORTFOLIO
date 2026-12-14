import React, { useEffect, useRef, useState } from 'react';
import {
  Pencil,
  Eraser,
  PaintBucket,
  Sparkles,
  Undo2,
  RotateCcw,
  Download,
} from 'lucide-react';

const COLORS = [
  '#ff2d6a',
  '#ff7a45',
  '#ffc845',
  '#16a34a',
  '#14b8a6',
  '#0a78f5',
  '#6366f1',
  '#9333ea',
  '#ec4899',
  '#1f2328',
];

const TOOLS = [
  { id: 'fill', label: 'Fill Color', icon: PaintBucket },
  { id: 'pencil', label: 'Mandala Pen', icon: Pencil },
  { id: 'eraser', label: 'Eraser', icon: Eraser },
];

const MANDALA_TEMPLATES = [
  { id: 'lotus', label: 'Lotus Chakra' },
  { id: 'sun', label: 'Sacred Sun' },
  { id: 'bloom', label: 'Floral Bloom' },
];

const MAX_HISTORY = 30;
const INK_COLOR = '#181b20';

function getCanvasSize() {
  if (typeof window !== 'undefined' && window.innerWidth <= 720) {
    return { w: 920, h: 1120 };
  }
  return { w: 1080, h: 780 };
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function floodFillCanvas(ctx, startX, startY, fillHex, protectMandalaInk = true) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sy < 0 || sx >= width || sy >= height) return false;

  const img = ctx.getImageData(0, 0, width, height);
  const data = img.data;
  const startIdx = (sy * width + sx) * 4;
  const sr = data[startIdx];
  const sg = data[startIdx + 1];
  const sb = data[startIdx + 2];

  // Protect crisp Mandala ink outlines from accidental click
  if (protectMandalaInk && sr <= 48 && sg <= 50 && sb <= 58) {
    return false;
  }

  const [fr, fg, fb] = hexToRgb(fillHex);
  if (Math.abs(sr - fr) <= 4 && Math.abs(sg - fg) <= 4 && Math.abs(sb - fb) <= 4) {
    return false;
  }

  const tol = 46;
  const matchesSeed = (idx) => {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    if (protectMandalaInk && r <= 60 && g <= 62 && b <= 70) return false;
    return Math.abs(r - sr) <= tol && Math.abs(g - sg) <= tol && Math.abs(b - sb) <= tol;
  };

  const visited = new Uint8Array(width * height);
  const stack = new Int32Array(width * height);
  let sp = 0;
  stack[sp++] = sx + sy * width;

  while (sp > 0) {
    const pos = stack[--sp];
    if (visited[pos]) continue;

    let x = pos % width;
    const y = (pos - x) / width;

    while (x > 0 && !visited[y * width + (x - 1)] && matchesSeed((y * width + (x - 1)) * 4)) {
      x--;
    }

    let spanAbove = false;
    let spanBelow = false;

    while (x < width) {
      const p = y * width + x;
      const idx = p * 4;
      if (visited[p] || !matchesSeed(idx)) break;

      visited[p] = 1;
      data[idx] = fr;
      data[idx + 1] = fg;
      data[idx + 2] = fb;
      data[idx + 3] = 255;

      if (y > 0) {
        const up = p - width;
        const upMatches = !visited[up] && matchesSeed(up * 4);
        if (!spanAbove && upMatches) {
          stack[sp++] = up;
          spanAbove = true;
        } else if (spanAbove && !upMatches) {
          spanAbove = false;
        }
      }

      if (y < height - 1) {
        const down = p + width;
        const downMatches = !visited[down] && matchesSeed(down * 4);
        if (!spanBelow && downMatches) {
          stack[sp++] = down;
          spanBelow = true;
        } else if (spanBelow && !downMatches) {
          spanBelow = false;
        }
      }

      x++;
    }
  }

  ctx.putImageData(img, 0, 0);
  return true;
}

function drawMandalaTemplate(ctx, templateId) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) * 0.468;

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = INK_COLOR;
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = Math.max(3, Math.round(Math.min(w, h) * 0.0038));
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const circle = (r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  };

  if (templateId === 'lotus') {
    const outerCount = 16;
    circle(R);
    circle(R * 0.88);
    for (let i = 0; i < outerCount; i++) {
      const a0 = (i * Math.PI * 2) / outerCount;
      const a1 = ((i + 1) * Math.PI * 2) / outerCount;
      const am = (a0 + a1) / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a0) * R * 0.88, cy + Math.sin(a0) * R * 0.88);
      ctx.quadraticCurveTo(
        cx + Math.cos(am) * R * 1.04,
        cy + Math.sin(am) * R * 1.04,
        cx + Math.cos(a1) * R * 0.88,
        cy + Math.sin(a1) * R * 0.88
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a0) * R * 0.72, cy + Math.sin(a0) * R * 0.72);
      ctx.lineTo(cx + Math.cos(a0) * R * 0.88, cy + Math.sin(a0) * R * 0.88);
      ctx.stroke();
    }

    circle(R * 0.72);

    const lotusCount = 12;
    for (let i = 0; i < lotusCount; i++) {
      const a = (i * Math.PI * 2) / lotusCount;
      const spread = (Math.PI * 2) / (lotusCount * 1.9);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - spread) * R * 0.36, cy + Math.sin(a - spread) * R * 0.36);
      ctx.quadraticCurveTo(
        cx + Math.cos(a - spread * 0.6) * R * 0.58,
        cy + Math.sin(a - spread * 0.6) * R * 0.58,
        cx + Math.cos(a) * R * 0.72,
        cy + Math.sin(a) * R * 0.72
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(a + spread * 0.6) * R * 0.58,
        cy + Math.sin(a + spread * 0.6) * R * 0.58,
        cx + Math.cos(a + spread) * R * 0.36,
        cy + Math.sin(a + spread) * R * 0.36
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.39, cy + Math.sin(a) * R * 0.39);
      ctx.quadraticCurveTo(
        cx + Math.cos(a - spread * 0.35) * R * 0.53,
        cy + Math.sin(a - spread * 0.35) * R * 0.53,
        cx + Math.cos(a) * R * 0.64,
        cy + Math.sin(a) * R * 0.64
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(a + spread * 0.35) * R * 0.53,
        cy + Math.sin(a + spread * 0.35) * R * 0.53,
        cx + Math.cos(a) * R * 0.39,
        cy + Math.sin(a) * R * 0.39
      );
      ctx.stroke();
    }

    circle(R * 0.36);

    const innerCount = 8;
    for (let i = 0; i < innerCount; i++) {
      const a = (i * Math.PI * 2) / innerCount;
      const spread = (Math.PI * 2) / (innerCount * 2);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - spread) * R * 0.14, cy + Math.sin(a - spread) * R * 0.14);
      ctx.quadraticCurveTo(
        cx + Math.cos(a - spread * 0.5) * R * 0.28,
        cy + Math.sin(a - spread * 0.5) * R * 0.28,
        cx + Math.cos(a) * R * 0.36,
        cy + Math.sin(a) * R * 0.36
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(a + spread * 0.5) * R * 0.28,
        cy + Math.sin(a + spread * 0.5) * R * 0.28,
        cx + Math.cos(a + spread) * R * 0.14,
        cy + Math.sin(a + spread) * R * 0.14
      );
      ctx.stroke();
    }

    circle(R * 0.14);
    circle(R * 0.06);
  } else if (templateId === 'sun') {
    circle(R);
    circle(R * 0.84);
    circle(R * 0.64);
    circle(R * 0.42);
    circle(R * 0.22);
    circle(R * 0.09);

    const rays = 16;
    for (let i = 0; i < rays; i++) {
      const a = (i * Math.PI * 2) / rays;
      const aNext = ((i + 1) * Math.PI * 2) / rays;
      const aMid = (a + aNext) / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.84, cy + Math.sin(a) * R * 0.84);
      ctx.lineTo(cx + Math.cos(aMid) * R, cy + Math.sin(aMid) * R);
      ctx.lineTo(cx + Math.cos(aNext) * R * 0.84, cy + Math.sin(aNext) * R * 0.84);
      ctx.stroke();
    }

    const points = 8;
    for (let i = 0; i < points; i++) {
      const a = (i * Math.PI * 2) / points;
      const aHalf = Math.PI / points;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.84, cy + Math.sin(a) * R * 0.84);
      ctx.lineTo(cx + Math.cos(a + aHalf) * R * 0.64, cy + Math.sin(a + aHalf) * R * 0.64);
      ctx.lineTo(cx + Math.cos(a) * R * 0.42, cy + Math.sin(a) * R * 0.42);
      ctx.lineTo(cx + Math.cos(a - aHalf) * R * 0.64, cy + Math.sin(a - aHalf) * R * 0.64);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.lineTo(cx + Math.cos(a + aHalf) * R * 0.42, cy + Math.sin(a + aHalf) * R * 0.42);
      ctx.moveTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.lineTo(cx + Math.cos(a - aHalf) * R * 0.42, cy + Math.sin(a - aHalf) * R * 0.42);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(a + aHalf) * R * 0.74,
        cy + Math.sin(a + aHalf) * R * 0.74,
        R * 0.045,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.stroke();
    }

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.09, cy + Math.sin(a) * R * 0.09);
      ctx.lineTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.stroke();
    }
  } else {
    circle(R);
    circle(R * 0.85);
    circle(R * 0.52);
    circle(R * 0.24);
    circle(R * 0.1);

    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n;
      const half = Math.PI / n;

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - half) * R * 0.85, cy + Math.sin(a - half) * R * 0.85);
      ctx.arc(cx, cy, R, a - half, a + half);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - half) * R * 0.52, cy + Math.sin(a - half) * R * 0.52);
      ctx.lineTo(cx + Math.cos(a - half) * R, cy + Math.sin(a - half) * R);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.52, cy + Math.sin(a) * R * 0.52);
      ctx.quadraticCurveTo(
        cx + Math.cos(a - half * 0.85) * R * 0.72,
        cy + Math.sin(a - half * 0.85) * R * 0.72,
        cx + Math.cos(a) * R * 0.85,
        cy + Math.sin(a) * R * 0.85
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(a + half * 0.85) * R * 0.72,
        cy + Math.sin(a + half * 0.85) * R * 0.72,
        cx + Math.cos(a) * R * 0.52,
        cy + Math.sin(a) * R * 0.52
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.24, cy + Math.sin(a) * R * 0.24);
      ctx.quadraticCurveTo(
        cx + Math.cos(a - half * 0.9) * R * 0.39,
        cy + Math.sin(a - half * 0.9) * R * 0.39,
        cx + Math.cos(a) * R * 0.52,
        cy + Math.sin(a) * R * 0.52
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(a + half * 0.9) * R * 0.39,
        cy + Math.sin(a + half * 0.9) * R * 0.39,
        cx + Math.cos(a) * R * 0.24,
        cy + Math.sin(a) * R * 0.24
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.1, cy + Math.sin(a) * R * 0.1);
      ctx.lineTo(cx + Math.cos(a) * R * 0.24, cy + Math.sin(a) * R * 0.24);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export default function DrawingStudioModal() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });
  const historyRef = useRef([]);

  const [mandalaId, setMandalaId] = useState('lotus');
  const [symmetry, setSymmetry] = useState(true);
  const [tool, setTool] = useState('fill');
  const [color, setColor] = useState('#ff2d6a');
  const [brushSize, setBrushSize] = useState(5);
  const [undoCount, setUndoCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { w, h } = getCanvasSize();
    canvas.width = w;
    canvas.height = h;
    drawMandalaTemplate(ctx, 'lotus');

    const initialShot = ctx.getImageData(0, 0, w, h);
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

  const handleSelectMandala = (templateId) => {
    setMandalaId(templateId);
    setTool('fill');
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;
    drawMandalaTemplate(ctx, templateId);
    pushHistory();
  };

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height,
    };
  };

  const drawSymmetrySegment = (ctx, p0, p1, folds = 12) => {
    const cx = ctx.canvas.width / 2;
    const cy = ctx.canvas.height / 2;
    const dx0 = p0.x - cx;
    const dy0 = p0.y - cy;
    const dx1 = p1.x - cx;
    const dy1 = p1.y - cy;
    for (let i = 0; i < folds; i++) {
      const ang = (i * Math.PI * 2) / folds;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      ctx.beginPath();
      ctx.moveTo(cx + dx0 * cos - dy0 * sin, cy + dx0 * sin + dy0 * cos);
      ctx.lineTo(cx + dx1 * cos - dy1 * sin, cy + dx1 * sin + dy1 * cos);
      ctx.stroke();
    }
  };

  const handlePointerDown = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const pt = getPoint(e);

    if (tool === 'fill') {
      const didFill = floodFillCanvas(ctx, pt.x, pt.y, color, true);
      if (didFill) pushHistory();
      return;
    }

    canvas.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    lastRef.current = pt;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize * 1.4;
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;

    if (symmetry && tool === 'pencil') {
      drawSymmetrySegment(ctx, pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
    } else {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
      ctx.stroke();
    }
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;

    const pt = getPoint(e);
    if (symmetry && tool === 'pencil') {
      drawSymmetrySegment(ctx, lastRef.current, pt);
      lastRef.current = pt;
    } else {
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
  };

  const finishStroke = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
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

  const handleResetMandala = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;
    drawMandalaTemplate(ctx, mandalaId);
    pushHistory();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `sahaj-mandala-${mandalaId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="hobby-detail-body draw-studio">
      {/* Mandala Templates & Symmetry Bar */}
      <div className="draw-mode-bar">
        <div className="mandala-studio-heading">
          <Sparkles size={15} aria-hidden="true" />
          <span>Mandala Studio</span>
        </div>

        <div className="mandala-template-row" role="group" aria-label="Mandala templates">
          {MANDALA_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className={`mandala-tpl-btn ${mandalaId === tpl.id ? 'active' : ''}`}
              onClick={() => handleSelectMandala(tpl.id)}
            >
              {tpl.label}
            </button>
          ))}
          <button
            type="button"
            className={`mandala-sym-btn ${symmetry ? 'active' : ''}`}
            onClick={() => setSymmetry((s) => !s)}
            title="Mirror pen strokes radially around center"
          >
            12x Symmetry
          </button>
        </div>
      </div>

      <div className="draw-toolbar" role="toolbar" aria-label="Mandala coloring tools">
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

        <div className="draw-tool-group draw-colors" role="group" aria-label="Color palette">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`draw-swatch ${color === c && tool !== 'eraser' ? 'active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => {
                setColor(c);
                if (tool === 'eraser') setTool('fill');
              }}
              aria-label={`Color ${c}`}
              title={c}
            />
          ))}
          <label className="draw-color-picker" title="Custom color">
            <input
              type="color"
              value={color}
              onChange={(e) => {
                setColor(e.target.value);
                if (tool === 'eraser') setTool('fill');
              }}
              aria-label="Pick custom fill or brush color"
            />
          </label>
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
            aria-label="Undo last action"
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            className="draw-tool-btn"
            onClick={handleResetMandala}
            title="Reset Mandala"
            aria-label="Reset Mandala"
          >
            <RotateCcw size={16} />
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

      <p className="mandala-hint">
        Pick any color above and tap inside any Mandala petal, ring, or shape to fill it instantly
        {tool !== 'fill' ? ' — or switch back to Fill Color anytime.' : '.'}
      </p>

      <div className="draw-canvas-wrap">
        <canvas
          ref={canvasRef}
          className={`draw-canvas ${tool === 'fill' ? 'is-bucket' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        />
      </div>
    </div>
  );
}
