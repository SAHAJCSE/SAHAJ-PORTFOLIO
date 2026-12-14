import React, { useEffect, useRef } from 'react';

// Retro warm-coral, tangerine, golden-mustard & teal ribbon palette inspired by the user's reference video
const RIBBON_PALETTE = [
  '#ef5953', // Coral Red
  '#f28d3d', // Warm Orange
  '#f4c842', // Golden Yellow
  '#18a695', // Retro Teal
];

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

// Build a smooth wavy S-curve polyline sweeping from top to bottom
function buildWaveRibbonPoints(baseX, W, H, ampX, phase, tiltX, steps = 42) {
  const pts = [];
  const startY = -H * 0.24;
  const endY = H * 1.26;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = startY + (endY - startY) * t;
    const wave =
      Math.sin(t * Math.PI * 2.15 + phase) * ampX +
      Math.cos(t * Math.PI * 1.15 - phase * 0.6) * (ampX * 0.36);
    const x = baseX + tiltX * (t - 0.5) + wave;
    pts.push({ x, y });
  }
  return pts;
}

function drawPartialPolyline(ctx, pts, startFrac, endFrac) {
  const s = Math.max(0, Math.min(1, startFrac));
  const e = Math.max(0, Math.min(1, endFrac));
  if (e <= s + 0.002) return;

  const lastIdx = pts.length - 1;
  const sf = s * lastIdx;
  const ef = e * lastIdx;
  const i0 = Math.floor(sf);
  const i1 = Math.ceil(ef);

  const interp = (idxFloat) => {
    const a = Math.max(0, Math.min(lastIdx, Math.floor(idxFloat)));
    const b = Math.max(0, Math.min(lastIdx, Math.ceil(idxFloat)));
    const f = idxFloat - a;
    return {
      x: pts[a].x + (pts[b].x - pts[a].x) * f,
      y: pts[a].y + (pts[b].y - pts[a].y) * f,
    };
  };

  const pStart = interp(sf);
  const pEnd = interp(ef);

  ctx.beginPath();
  ctx.moveTo(pStart.x, pStart.y);
  for (let i = i0 + 1; i < i1; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.lineTo(pEnd.x, pEnd.y);
  ctx.stroke();
}

export default function ScribbleRibbonOverlay({ activeRun, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!activeRun) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      callbacksRef.current.onMidpoint?.();
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    const canvas = canvasRef.current;
    const labelEl = labelRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      callbacksRef.current.onMidpoint?.();
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 10 lush overlapping thick rounded ribbons flowing top-to-bottom across the entire viewport
    const ribbonCount = W < 640 ? 8 : 11;
    const spacing = (W * 1.24) / Math.max(1, ribbonCount - 1);
    const strokeWidth = Math.max(spacing * 1.48, W < 640 ? 96 : 145);
    const ampX = Math.min(180, Math.max(70, W * 0.12));
    const tiltX = W * 0.16;

    const ribbons = Array.from({ length: ribbonCount }, (_, idx) => {
      const baseX = -W * 0.12 + idx * spacing;
      const phase = 0.55 + idx * 0.16;
      const pts = buildWaveRibbonPoints(baseX, W, H, ampX, phase, tiltX, 46);
      // Center-out or gentle cascading stagger so ribbons flow organically from top to bottom
      const delay = ((idx % 4) * 0.045) + (idx / ribbonCount) * 0.08;
      return {
        pts,
        color: RIBBON_PALETTE[idx % RIBBON_PALETTE.length],
        delay,
      };
    });

    const SWEEP_IN_MS = 480;
    const HOLD_MS = 140;
    const SWEEP_OUT_MS = 520;
    const TOTAL_MS = SWEEP_IN_MS + HOLD_MS + SWEEP_OUT_MS;

    let rafId = 0;
    let startTs = 0;
    let midpointFired = false;
    let completed = false;

    const finish = () => {
      if (!midpointFired) {
        midpointFired = true;
        callbacksRef.current.onMidpoint?.();
      }
      if (!completed) {
        completed = true;
        callbacksRef.current.onComplete?.();
      }
    };

    const draw = (ts) => {
      if (!startTs) startTs = ts;
      const elapsed = ts - startTs;
      ctx.clearRect(0, 0, W, H);

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = strokeWidth;

      if (elapsed <= SWEEP_IN_MS) {
        const raw = Math.min(1, elapsed / SWEEP_IN_MS);

        for (let i = 0; i < ribbons.length; i++) {
          const r = ribbons[i];
          const local = Math.max(0, Math.min(1, (raw * 1.24 - r.delay) / 0.94));
          const head = easeInOutCubic(local);
          ctx.strokeStyle = r.color;
          drawPartialPolyline(ctx, r.pts, 0, head);
        }

        if (labelEl) {
          const lp = Math.max(0, Math.min(1, (raw - 0.36) / 0.48));
          labelEl.style.opacity = String(lp);
          labelEl.style.transform = `translate3d(0, ${(1 - lp) * -22}px, 0) scale(${0.92 + lp * 0.08})`;
        }
      } else if (elapsed <= SWEEP_IN_MS + HOLD_MS) {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }

        for (let i = 0; i < ribbons.length; i++) {
          ctx.strokeStyle = ribbons[i].color;
          drawPartialPolyline(ctx, ribbons[i].pts, 0, 1);
        }

        if (labelEl) {
          labelEl.style.opacity = '1';
          labelEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
      } else {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }

        const rawOut = Math.min(1, (elapsed - SWEEP_IN_MS - HOLD_MS) / SWEEP_OUT_MS);

        // Tails sweep smoothly top-to-bottom leaving those signature round colorful scribble tips
        for (let i = 0; i < ribbons.length; i++) {
          const r = ribbons[i];
          const local = Math.max(0, Math.min(1, (rawOut * 1.24 - r.delay) / 0.94));
          const tail = easeInOutQuart(local);
          ctx.strokeStyle = r.color;
          drawPartialPolyline(ctx, r.pts, tail, 1);
        }

        if (labelEl) {
          const fadeOut = Math.max(0, 1 - rawOut * 2.6);
          labelEl.style.opacity = String(fadeOut);
          labelEl.style.transform = `translate3d(0, ${rawOut * 24}px, 0) scale(${1 + rawOut * 0.06})`;
        }
      }

      if (elapsed < TOTAL_MS) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, W, H);
        finish();
      }
    };

    rafId = requestAnimationFrame(draw);
    const safetyTimer = window.setTimeout(finish, TOTAL_MS + 450);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [activeRun]);

  if (!activeRun) return null;

  return (
    <div className="px-transition-overlay scribble-ribbon-overlay" aria-hidden="true">
      <canvas ref={canvasRef} className="px-transition-canvas" />
      <span ref={labelRef} className="px-transition-label scribble-ribbon-label">
        {activeRun.label || 'S-AI'}
      </span>
    </div>
  );
}
