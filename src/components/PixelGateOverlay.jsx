import React, { useEffect, useRef } from 'react';

function hash1D(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function PixelGateOverlay({ wipeState, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!wipeState || wipeState.mode !== 'pixel-gate') return undefined;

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
    const rows = Math.ceil(H / cell);
    const halfW = W / 2;

    const isLightOverlay = wipeState.variant === 'light';
    const baseFill = isLightOverlay ? '#f7f5f0' : '#0d0e10';
    const edgeFill = isLightOverlay ? '#e1dcd2' : '#1b1d24';
    const accentFill = isLightOverlay ? '#2c2f38' : '#303542';

    // Deterministic interlocking pixel-tooth seam down the center + subtle per-row stagger
    const rowData = Array.from({ length: rows }, (_, r) => {
      const n1 = hash1D(r + 1);
      const n2 = hash1D(r * 3 + 19);
      const n3 = hash1D(r * 7 + 5);
      const toothPx = Math.round((n1 - 0.5) * 3.2) * cell; // interlocking pixel blocks along center seam
      const delay = n2 * 0.14;
      const trailGap = n3 > 0.52 ? cell : 0;
      return { toothPx, delay, noise: n2, trailGap };
    });

    const CLOSE_MS = 400;
    const HOLD_MS = 190;
    const OPEN_MS = 640;
    const TOTAL_MS = CLOSE_MS + HOLD_MS + OPEN_MS;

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

    const drawGates = (openFraction) => {
      // openFraction = 0 => both pixel gates interlocked closed at screen center
      // openFraction = 1 => both pixel gates slid completely open to left & right sides
      const maxTravel = halfW + cell * 4;

      for (let r = 0; r < rows; r++) {
        const { toothPx, delay, noise, trailGap } = rowData[r];
        const y = r * cell;

        const localOpen = Math.max(
          0,
          Math.min(1, (openFraction * 1.14 - delay) / 1.0)
        );
        const easedOpen = easeInOutCubic(localOpen);
        const shiftPx = easedOpen * maxTravel;

        const seamX = halfW + toothPx;
        const leftEdgeX = seamX - shiftPx;
        const rightEdgeX = seamX + shiftPx;

        // Left Pixel Gate (slides from center to left side)
        if (leftEdgeX > -cell * 2) {
          const bodyEnd = Math.max(0, leftEdgeX - cell);
          if (bodyEnd > 0) {
            ctx.fillStyle = baseFill;
            ctx.fillRect(0, y, bodyEnd + 0.6, cell + 0.6);
          }
          if (leftEdgeX > 0) {
            ctx.fillStyle = noise > 0.74 ? accentFill : edgeFill;
            ctx.fillRect(leftEdgeX - cell, y, cell + 0.6, cell + 0.6);
          }
          // Subtle detached trailing pixel block when gate is moving
          if (easedOpen > 0.05 && easedOpen < 0.92 && trailGap > 0) {
            ctx.fillStyle = noise > 0.8 ? accentFill : edgeFill;
            ctx.fillRect(leftEdgeX + trailGap * 0.65, y, cell * 0.82, cell * 0.82);
          }
        }

        // Right Pixel Gate (slides from center to right side)
        if (rightEdgeX < W + cell * 2) {
          const bodyStart = Math.min(W, rightEdgeX + cell);
          if (rightEdgeX < W) {
            ctx.fillStyle = noise < 0.26 ? accentFill : edgeFill;
            ctx.fillRect(rightEdgeX, y, cell + 0.6, cell + 0.6);
          }
          if (bodyStart < W) {
            ctx.fillStyle = baseFill;
            ctx.fillRect(bodyStart, y, W - bodyStart + 1, cell + 0.6);
          }
          if (easedOpen > 0.05 && easedOpen < 0.92 && trailGap > 0) {
            ctx.fillStyle = noise < 0.2 ? accentFill : edgeFill;
            ctx.fillRect(rightEdgeX - cell - trailGap * 0.65, y, cell * 0.82, cell * 0.82);
          }
        }
      }
    };

    const draw = (ts) => {
      if (!startTs) startTs = ts;
      const elapsed = ts - startTs;
      ctx.clearRect(0, 0, W, H);

      if (elapsed <= CLOSE_MS) {
        const p = easeOutQuart(Math.min(1, elapsed / CLOSE_MS));
        drawGates(1 - p);

        if (labelEl) {
          const lp = Math.max(0, Math.min(1, (p - 0.42) / 0.5));
          labelEl.style.opacity = String(lp);
          labelEl.style.transform = `translate3d(0, ${(1 - lp) * 14}px, 0) scale(${0.92 + lp * 0.08})`;
        }
      } else if (elapsed <= CLOSE_MS + HOLD_MS) {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }
        drawGates(0);

        if (labelEl) {
          labelEl.style.opacity = '1';
          labelEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
      } else {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }
        // Smoothly open both pixel gates from center outward to left & right sides
        const op = Math.min(1, (elapsed - CLOSE_MS - HOLD_MS) / OPEN_MS);
        drawGates(op);

        if (labelEl) {
          const fadeOut = Math.max(0, 1 - op * 2.8);
          labelEl.style.opacity = String(fadeOut);
          labelEl.style.transform = `translate3d(0, 0, 0) scale(${1 + op * 0.1})`;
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

  if (!wipeState || wipeState.mode !== 'pixel-gate') return null;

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
