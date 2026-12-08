import React, { useEffect, useRef, useState } from 'react';
import {
  Pencil,
  Eraser,
  PaintBucket,
  Sparkles,
  Square,
  Circle,
  Triangle,
  Minus,
  Star,
  Undo2,
  Trash2,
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
  { id: 'pencil', label: 'Pencil', icon: Pencil },
  { id: 'fill', label: 'Fill Color', icon: PaintBucket },
  { id: 'eraser', label: 'Eraser', icon: Eraser },
  { id: 'line', label: 'Line', icon: Minus },
  { id: 'rect', label: 'Rectangle', icon: Square },
  { id: 'circle', label: 'Circle', icon: Circle },
  { id: 'triangle', label: 'Triangle', icon: Triangle },
  { id: 'star', label: 'Star', icon: Star },
];

const MANDALA_TEMPLATES = [
  { id: 'lotus', label: 'Lotus Chakra' },
  { id: 'sun', label: 'Sacred Sun' },
  { id: 'bloom', label: 'Floral Bloom' },
];

const CANVAS_W = 960;
const CANVAS_H = 560;
const MAX_HISTORY = 30;
const INK_COLOR = '#181b20';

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

function floodFillCanvas(ctx, startX, startY, fillHex, protectMandalaInk = false) {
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
  const R = Math.min(w, h) * 0.44; // ~246px radius, leaves breathing room

  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = INK_COLOR;
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const circle = (r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  };

  if (templateId === 'lotus') {
    // Outer scalloped 16-petal crown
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

      // Radial divider inside outer ring
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a0) * R * 0.72, cy + Math.sin(a0) * R * 0.72);
      ctx.lineTo(cx + Math.cos(a0) * R * 0.88, cy + Math.sin(a0) * R * 0.88);
      ctx.stroke();
    }

    circle(R * 0.72);

    // 12 pointed lotus petals between 0.36R and 0.72R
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

      // Inner petal vein teardrop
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

    // Inner 8-petal flower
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

    // 16 outer sun rays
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

    // 8 large sacred star diamonds across middle bands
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

      // Inner spokes & mid petals
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.lineTo(cx + Math.cos(a + aHalf) * R * 0.42, cy + Math.sin(a + aHalf) * R * 0.42);
      ctx.moveTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.lineTo(cx + Math.cos(a - aHalf) * R * 0.42, cy + Math.sin(a - aHalf) * R * 0.42);
      ctx.stroke();

      // Decorative gem circles in ring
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

    // Center spokes
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.09, cy + Math.sin(a) * R * 0.09);
      ctx.lineTo(cx + Math.cos(a) * R * 0.22, cy + Math.sin(a) * R * 0.22);
      ctx.stroke();
    }
  } else {
    // Floral Bloom: 12-fold ornamental overlapping arches + teardrop ring
    circle(R);
    circle(R * 0.85);
    circle(R * 0.52);
    circle(R * 0.24);
    circle(R * 0.1);

    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n;
      const half = Math.PI / n;

      // Outer rounded arch petals
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - half) * R * 0.85, cy + Math.sin(a - half) * R * 0.85);
      ctx.arc(cx, cy, R, a - half, a + half);
      ctx.stroke();

      // Radial spokes in outer band
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - half) * R * 0.52, cy + Math.sin(a - half) * R * 0.52);
      ctx.lineTo(cx + Math.cos(a - half) * R, cy + Math.sin(a - half) * R);
      ctx.stroke();

      // Rounded blossom petals in middle ring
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

      // Inner spokes & petals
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
  const lastRef = useRef({ x: 0, y: 0 });
  const snapshotRef = useRef(null);
  const historyRef = useRef([]);

  const [mode, setMode] = useState('sketch'); // 'sketch' | 'mandala'
  const [mandalaId, setMandalaId] = useState('lotus');
  const [symmetry, setSymmetry] = useState(true);
  const [tool, setTool] = useState('pencil');
  const [color, setColor] = useState('#ff2d6a');
  const [brushSize, setBrushSize] = useState(5);
  const [undoCount, setUndoCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const initialShot = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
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

  const loadMandala = (templateId) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !ctx) return;
    drawMandalaTemplate(ctx, templateId);
    pushHistory();
  };

  const handleSelectMode = (nextMode) => {
    setMode(nextMode);
    if (nextMode === 'mandala') {
      setTool('fill');
      loadMandala(mandalaId);
    }
  };

  const handleSelectMandala = (templateId) => {
    setMandalaId(templateId);
    setMode('mandala');
    setTool('fill');
    loadMandala(templateId);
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
    const cx = CANVAS_W / 2;
    const cy = CANVAS_H / 2;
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
      const didFill = floodFillCanvas(ctx, pt.x, pt.y, color, mode === 'mandala');
      if (didFill) pushHistory();
      return;
    }

    canvas.setPointerCapture?.(e.pointerId);
    drawingRef.current = true;
    startRef.current = pt;
    lastRef.current = pt;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize * 1.4;
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;

    if (tool === 'pencil' || tool === 'eraser') {
      if (mode === 'mandala' && symmetry && tool === 'pencil') {
        drawSymmetrySegment(ctx, pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
      } else {
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
        ctx.stroke();
      }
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
      if (mode === 'mandala' && symmetry && tool === 'pencil') {
        drawSymmetrySegment(ctx, lastRef.current, pt);
        lastRef.current = pt;
      } else {
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }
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
    if (mode === 'mandala') {
      drawMandalaTemplate(ctx, mandalaId);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    pushHistory();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = mode === 'mandala' ? `sahaj-mandala-${mandalaId}.png` : 'sahaj-sketch.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="hobby-detail-body draw-studio">
      {/* Mode bar: Free Sketch vs Mandala Art Try */}
      <div className="draw-mode-bar">
        <div className="draw-mode-tabs" role="tablist" aria-label="Canvas mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'sketch'}
            className={`draw-mode-tab ${mode === 'sketch' ? 'active' : ''}`}
            onClick={() => handleSelectMode('sketch')}
          >
            <Pencil size={14} />
            <span>Free Sketch</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'mandala'}
            className={`draw-mode-tab mandala ${mode === 'mandala' ? 'active' : ''}`}
            onClick={() => handleSelectMode('mandala')}
          >
            <Sparkles size={14} />
            <span>Mandala Art Try</span>
          </button>
        </div>

        {mode === 'mandala' && (
          <div className="mandala-template-row">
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
        )}
      </div>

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
                if (tool === 'eraser') setTool(mode === 'mandala' ? 'fill' : 'pencil');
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
                if (tool === 'eraser') setTool(mode === 'mandala' ? 'fill' : 'pencil');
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
            aria-label="Undo last stroke"
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            className="draw-tool-btn"
            onClick={handleClear}
            title={mode === 'mandala' ? 'Reset Mandala' : 'Clear canvas'}
            aria-label={mode === 'mandala' ? 'Reset Mandala' : 'Clear canvas'}
          >
            {mode === 'mandala' ? <RotateCcw size={16} /> : <Trash2 size={16} />}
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

      {mode === 'mandala' && (
        <p className="mandala-hint">
          Pick any color above and tap inside any Mandala petal, ring, or shape to fill it instantly
          {tool !== 'fill' ? ' — or switch to Fill Bucket anytime.' : '.'}
        </p>
      )}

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
