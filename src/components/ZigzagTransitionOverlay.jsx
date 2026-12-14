import React, { useEffect, useRef } from 'react';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

export default function ZigzagTransitionOverlay({ wipeState, onMidpoint, onComplete }) {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!wipeState || wipeState.mode !== 'zigzag') return undefined;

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

    const bands = W < 640 ? 7 : 9;
    const bandH = H / bands;
    const toothDepth = Math.min(84, Math.max(44, W * 0.065));
    const subTeeth = 2; // zigzag sawtooth notches along each band's leading edge

    const baseFill = '#0d0e10';
    const altFill = '#14161b';
    const rimStroke = '#2b303c';

    const COVER_MS = 460;
    const HOLD_MS = 190;
    const REVEAL_MS = 500;
    const TOTAL_MS = COVER_MS + HOLD_MS + REVEAL_MS;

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

    const drawZigzagBand = (bandIndex, progress, phase) => {
      // Alternating direction: even bands sweep right-to-left, odd bands sweep left-to-right
      const fromRight = bandIndex % 2 === 0;
      const y0 = Math.floor(bandIndex * bandH) - 1;
      const y1 = Math.ceil((bandIndex + 1) * bandH) + 1;
      const h = y1 - y0;
      const stepH = h / (subTeeth * 2);

      // Slight vertical cascade delay per band for dynamic zigzag wave
      const stagger = (bandIndex / Math.max(1, bands - 1)) * 0.22;
      const local = Math.max(0, Math.min(1, (progress * 1.22 - stagger) / 1.0));
      const eased = phase === 'cover' ? easeInOutCubic(local) : easeOutQuart(local);

      const travel = W + toothDepth * 2;
      let startX = 0;
      let endX = 0;
      let edgeX = 0;
      let dir = 1;

      if (phase === 'cover') {
        if (fromRight) {
          edgeX = W + toothDepth - eased * travel;
          startX = W + toothDepth;
          endX = edgeX;
          dir = -1;
        } else {
          edgeX = -toothDepth + eased * travel;
          startX = -toothDepth;
          endX = edgeX;
          dir = 1;
        }
      } else {
        // Reveal: continue sweeping out in the same zigzag direction
        if (fromRight) {
          edgeX = W + toothDepth - eased * travel;
          startX = -toothDepth;
          endX = edgeX;
          dir = 1;
        } else {
          edgeX = -toothDepth + eased * travel;
          startX = W + toothDepth;
          endX = edgeX;
          dir = -1;
        }
      }

      if (phase === 'cover' && eased <= 0.001) return;
      if (phase === 'reveal' && eased >= 0.999) return;

      ctx.beginPath();
      ctx.moveTo(startX, y0);
      ctx.lineTo(endX, y0);

      // Zigzag leading sawtooth edge
      for (let t = 0; t < subTeeth * 2; t++) {
        const ny = y0 + (t + 1) * stepH;
        const isPeak = t % 2 === 0;
        const zx = endX + (isPeak ? dir * toothDepth : 0);
        ctx.lineTo(zx, ny);
      }

      ctx.lineTo(startX, y1);
      ctx.closePath();

      ctx.fillStyle = bandIndex % 2 === 0 ? baseFill : altFill;
      ctx.fill();

      // Subtle sharp zigzag highlight rim along the leading teeth
      ctx.beginPath();
      ctx.moveTo(endX, y0);
      for (let t = 0; t < subTeeth * 2; t++) {
        const ny = y0 + (t + 1) * stepH;
        const isPeak = t % 2 === 0;
        const zx = endX + (isPeak ? dir * toothDepth : 0);
        ctx.lineTo(zx, ny);
      }
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const draw = (ts) => {
      if (!startTs) startTs = ts;
      const elapsed = ts - startTs;
      ctx.clearRect(0, 0, W, H);

      if (elapsed <= COVER_MS) {
        const p = Math.min(1, elapsed / COVER_MS);
        for (let i = 0; i < bands; i++) {
          drawZigzagBand(i, p, 'cover');
        }

        if (labelEl) {
          const lp = Math.max(0, Math.min(1, (p - 0.38) / 0.48));
          labelEl.style.opacity = String(lp);
          labelEl.style.transform = `translate3d(${(1 - lp) * 24}px, 0, 0) scale(${0.94 + lp * 0.06})`;
        }
      } else if (elapsed <= COVER_MS + HOLD_MS) {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }

        ctx.fillStyle = baseFill;
        ctx.fillRect(0, 0, W, H);

        if (labelEl) {
          labelEl.style.opacity = '1';
          labelEl.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
      } else {
        if (!midpointFired) {
          midpointFired = true;
          callbacksRef.current.onMidpoint?.();
        }

        const rp = Math.min(1, (elapsed - COVER_MS - HOLD_MS) / REVEAL_MS);
        for (let i = 0; i < bands; i++) {
          drawZigzagBand(i, rp, 'reveal');
        }

        if (labelEl) {
          const fadeOut = Math.max(0, 1 - rp * 2.6);
          labelEl.style.opacity = String(fadeOut);
          labelEl.style.transform = `translate3d(${-rp * 26}px, 0, 0) scale(${1 + rp * 0.05})`;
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

  if (!wipeState || wipeState.mode !== 'zigzag') return null;

  return (
    <div className="px-transition-overlay is-dark" aria-hidden="true">
      <canvas ref={canvasRef} className="px-transition-canvas" />
      <span ref={labelRef} className="px-transition-label">
        {wipeState.label}
      </span>
    </div>
  );
}
