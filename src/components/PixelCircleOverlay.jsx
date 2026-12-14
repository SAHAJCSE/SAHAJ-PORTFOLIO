import React, { useEffect, useRef } from 'react';

function hash2D(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

// Organic, hand-wobbled imperfect circle radius multiplier
function imperfectRadiusFactor(angle, phase = 0) {
  return (
    1 +
    0.088 * Math.sin(3 * angle + 0.55 + phase) +
    0.056 * Math.cos(5 * angle - 1.15 - phase * 0.7) +
    0.034 * Math.sin(7 * angle + 2.25 + phase * 0.4)
  );
}

function traceImperfectCircle(ctx, cx, cy, baseRadius, phase = 0, segments = 96) {
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const r = Math.max(0, baseRadius * imperfectRadiusFactor(angle, phase));
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export default function PixelCircleOverlay({ wipeState, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!wipeState || wipeState.mode !== 'pixel-circle') return undefined;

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

    const cell = W < 640 ? 18 : 24;
    const cols = Math.ceil(W / cell);
    const rows = Math.ceil(H / cell);
    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.hypot(cx, cy) * 1.18 + cell * 2;

    const isLightOverlay = wipeState.variant === 'light';
    const baseFill = isLightOverlay ? '#f7f5f0' : '#0d0e10';
    const shadeFill = isLightOverlay ? '#e3dfd6' : '#1b1d24';
    const accentFill = isLightOverlay ? '#da5168' : '#2d313d';

    // Precompute pixel cells focusing especially on all 4 corners + outer perimeter
    const cornerPixels = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = c * cell + cell * 0.5;
        const py = r * cell + cell * 0.5;
        const dx = px - cx;
        const dy = py - cy;
        const nx = Math.abs(dx) / Math.max(1, cx);
        const ny = Math.abs(dy) / Math.max(1, cy);
        const cornerWeight = nx * ny; // 0 along axes/center, 1 in the 4 corners

        if (cornerWeight < 0.24) continue;

        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const noise = hash2D(c + 7, r + 13);
        const wobble = imperfectRadiusFactor(angle, 0);
        const triggerDist = dist / wobble + (noise - 0.5) * cell * (1.8 + cornerWeight * 3.2);

        cornerPixels.push({
          x: c * cell,
          y: r * cell,
          triggerDist,
          cornerWeight,
          noise,
        });
      }
    }

    const EXPAND_MS = 560;
    const HOLD_MS = 180;
    const REVEAL_MS = 580;
    const TOTAL_MS = EXPAND_MS + HOLD_MS + REVEAL_MS;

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

      if (elapsed <= EXPAND_MS) {
        const p = easeInOutCubic(Math.min(1, elapsed / EXPAND_MS));
        const currentR = p * maxR;
        const phase = p * 0.65;

        // 1. Smooth organic imperfect circle expanding from center
        ctx.save();
        ctx.beginPath();
        traceImperfectCircle(ctx, cx, cy, currentR, phase);
        ctx.fillStyle = baseFill;
        ctx.fill();
        ctx.restore();

        // 2. Pixelated mosaic effect emerging in the 4 corners as the circle reaches outward
        const rimBand = cell * 4.5;
        for (let i = 0; i < cornerPixels.length; i++) {
          const item = cornerPixels[i];
          const delta = currentR - item.triggerDist + cell * 2.2;
          if (delta <= 0) continue;

          const activeWindow = delta < rimBand || item.cornerWeight > 0.56;
          if (!activeWindow) continue;

          if (item.noise > 0.8 && delta < cell * 2.6) {
            ctx.fillStyle = accentFill;
          } else if (item.noise > 0.36) {
            ctx.fillStyle = shadeFill;
          } else {
            ctx.fillStyle = baseFill;
          }
          const scale = Math.min(1, Math.max(0.42, delta / (cell * 1.9)));
          const size = Math.ceil(cell * scale);
          const offset = Math.floor((cell - size) / 2);
          ctx.fillRect(item.x + offset, item.y + offset, size, size);
        }

        if (labelEl) {
          const lp = Math.max(0, Math.min(1, (p - 0.34) / 0.5));
          labelEl.style.opacity = String(lp);
          labelEl.style.transform = `translate3d(0, ${(1 - lp) * 18}px, 0) scale(${0.92 + lp * 0.08})`;
        }
      } else if (elapsed <= EXPAND_MS + HOLD_MS) {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }
        ctx.fillStyle = baseFill;
        ctx.fillRect(0, 0, W, H);

        // Crisp corner pixel blocks holding at the 4 corners
        for (let i = 0; i < cornerPixels.length; i++) {
          const item = cornerPixels[i];
          if (item.cornerWeight > 0.52 && item.noise > 0.52) {
            ctx.fillStyle = item.noise > 0.86 ? accentFill : shadeFill;
            ctx.fillRect(item.x, item.y, cell, cell);
          }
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
        const rp = easeOutQuart(Math.min(1, (elapsed - EXPAND_MS - HOLD_MS) / REVEAL_MS));
        const holeR = rp * maxR;
        const phase = 0.65 + rp * 0.6;

        // 1. Cut an organic imperfect circle opening from center to whole page (evenodd fill)
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, H);
        traceImperfectCircle(ctx, cx, cy, holeR, phase);
        ctx.fillStyle = baseFill;
        ctx.fill('evenodd');
        ctx.restore();

        // 2. Pixel mosaic lingering in the 4 corners and dissolving last
        for (let i = 0; i < cornerPixels.length; i++) {
          const item = cornerPixels[i];
          const remaining = item.triggerDist - holeR + cell * 1.4;
          if (remaining <= 0) continue;

          if (remaining < cell * 4.4 || item.cornerWeight > 0.55) {
            if (item.noise > 0.82 && remaining < cell * 2.4) {
              ctx.fillStyle = accentFill;
            } else if (item.noise > 0.4) {
              ctx.fillStyle = shadeFill;
            } else {
              ctx.fillStyle = baseFill;
            }
            const scale = Math.min(1, Math.max(0.35, remaining / (cell * 2.1)));
            const size = Math.ceil(cell * scale);
            const offset = Math.floor((cell - size) / 2);
            ctx.fillRect(item.x + offset, item.y + offset, size, size);
          }
        }

        if (labelEl) {
          const fadeOut = Math.max(0, 1 - rp * 2.5);
          labelEl.style.opacity = String(fadeOut);
          labelEl.style.transform = `translate3d(0, ${-rp * 14}px, 0) scale(${1 + rp * 0.08})`;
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
  }, [wipeState]);

  if (!wipeState || wipeState.mode !== 'pixel-circle') return null;

  const isLightOverlay = wipeState.variant === 'light';

  return (
    <div
      className={`px-transition-overlay ${isLightOverlay ? 'is-light' : 'is-dark'}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="px-transition-canvas" />
      <span ref={labelRef} className="px-transition-label">
        {wipeState.label}
      </span>
    </div>
  );
}
