import React, { useEffect, useRef } from 'react';

const DURATION_MS = 3000;
const REDUCED_DURATION_MS = 600;

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// grow -> hold (small pulse) -> flood the screen
function radius(t, Rmax, R1, CELL) {
  if (t < 0.45) return ease(t / 0.45) * R1;
  if (t < 0.62) return R1 + Math.sin((t - 0.45) * 20) * CELL * 0.6;
  return R1 + ease((t - 0.62) / 0.38) * (Rmax - R1);
}

export default function PixelCircleOverlay({ wipeState, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!wipeState || wipeState.mode !== 'pixel-circle') return undefined;

    const cv = canvasRef.current;
    if (!cv) return undefined;

    const ctx = cv.getContext('2d');
    if (!ctx) {
      callbacksRef.current.onMidpoint?.();
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const W = (cv.width = window.innerWidth);
    const H = (cv.height = window.innerHeight);
    const CELL = Math.max(8, Math.round(W / 130));

    // Pixel-grid blue background with mosaic noise, drawn once per run
    const bg = document.createElement('canvas');
    bg.width = W;
    bg.height = H;
    const b = bg.getContext('2d');
    if (b) {
      const s = CELL;
      for (let y = 0; y < H; y += s) {
        for (let x = 0; x < W; x += s) {
          const v = Math.random();
          b.fillStyle =
            v < 0.35
              ? `rgba(255,255,255,${(Math.random() * 0.12).toFixed(3)})`
              : v < 0.5
                ? `rgba(0,10,120,${(Math.random() * 0.14).toFixed(3)})`
                : 'rgba(0,0,0,0)';
          b.fillRect(x, y, s, s);
        }
      }
      b.fillStyle = 'rgba(255,255,255,.16)';
      for (let x = 0; x < W; x += s) b.fillRect(x, 0, 1, H);
      for (let y = 0; y < H; y += s) b.fillRect(0, y, W, 1);
    }

    const label = (wipeState.label || 'work').toLowerCase();
    const Rmax = Math.hypot(W, H) / 2 + CELL * 12;
    const R1 = Math.min(W, H) * 0.27;
    const dur = reduced ? REDUCED_DURATION_MS : DURATION_MS;

    // Halftone circle: edge squares shrink with distance
    const draw = (R) => {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(bg, 0, 0);
      const cx = W / 2;
      const cy = H / 2;
      const B = CELL * 9;
      const s = CELL;
      ctx.fillStyle = '#f0f0ec';
      const x0 = Math.max(0, Math.floor((cx - R - B) / s) * s);
      const x1 = Math.min(W, cx + R + B);
      const y0 = Math.max(0, Math.floor((cy - R - B) / s) * s);
      const y1 = Math.min(H, cy + R + B);
      for (let y = y0; y < y1; y += s) {
        for (let x = x0; x < x1; x += s) {
          const d = Math.hypot(x + s / 2 - cx, y + s / 2 - cy);
          const v = Math.min(1, Math.max(0, (R - d) / B + 0.1));
          if (v <= 0) continue;
          const sz = v >= 1 ? s + 1 : Math.max(1, Math.round(v * s));
          ctx.fillRect(x + (s - sz) / 2, y + (s - sz) / 2, sz, sz);
        }
      }

      // Label fades as the halftone circle floods the viewport
      const a = Math.max(0, 1 - R / (Math.min(W, H) * 0.55));
      if (a > 0 && label) {
        ctx.globalAlpha = a;
        ctx.fillStyle = '#b4b4b0';
        const baseSize = Math.min(W, H) * 0.2;
        ctx.font = `800 ${baseSize}px system-ui, sans-serif`;
        const measured = ctx.measureText(label).width;
        const maxLabelW = Math.min(W, H) * 0.46;
        if (measured > maxLabelW && measured > 0) {
          ctx.font = `800 ${baseSize * (maxLabelW / measured)}px system-ui, sans-serif`;
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, cx, cy);
        ctx.globalAlpha = 1;
      }
    };

    const t0 = performance.now();
    let raf = 0;
    let fired = false;
    let completed = false;

    const finish = () => {
      if (!fired) {
        fired = true;
        callbacksRef.current.onMidpoint?.();
      }
      if (!completed) {
        completed = true;
        callbacksRef.current.onComplete?.();
      }
    };

    const frame = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      draw(radius(t, Rmax, R1, CELL));
      if (t > 0.9 && !fired) {
        fired = true;
        callbacksRef.current.onMidpoint?.();
      }
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        finish();
      }
    };

    frame(t0);
    const safetyTimer = window.setTimeout(finish, dur + 500);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safetyTimer);
    };
  }, [wipeState]);

  if (!wipeState || wipeState.mode !== 'pixel-circle') return null;

  return (
    <div className="work-halftone-root" aria-hidden="true">
      <div className="work-halftone-veil" />
      <canvas ref={canvasRef} className="work-halftone-cv" />
      <div className="work-halftone-grain" />
    </div>
  );
}
