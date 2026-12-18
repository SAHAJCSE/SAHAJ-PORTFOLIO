import React, { useEffect, useRef, useState } from 'react';

function hashCell(c, r) {
  let n = Math.imul(c + 1, 374761393) + Math.imul(r + 1, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function parseRgb(str, fallback) {
  const m = String(str || '').match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return fallback;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function hexToRgb(hex, fallback) {
  const clean = String(hex || '').trim().replace('#', '');
  if (clean.length !== 6) return fallback;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return fallback;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function readSurfaceShades(el) {
  const rootStyle = getComputedStyle(document.documentElement);
  const bgVar = rootStyle.getPropertyValue('--bg');
  const p50Var = rootStyle.getPropertyValue('--p50');
  const parentBg = el ? getComputedStyle(el).backgroundColor : '';

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const defBg = isDark ? [11, 11, 12] : [255, 255, 255];
  const defAlt = isDark ? [24, 24, 27] : [242, 243, 245];

  const base = bgVar.includes('#')
    ? hexToRgb(bgVar, defBg)
    : parseRgb(parentBg, defBg);
  const alt = p50Var.includes('#') ? hexToRgb(p50Var, defAlt) : defAlt;
  return { base, alt };
}

export default function PixelWaveReveal({ duration = 2400, pixelSize = 7 }) {
  const canvasRef = useRef(null);
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (done) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setDone(true);
      return undefined;
    }

    let cancelled = false;
    let rafId = 0;
    let started = false;
    let inView = false;
    let startTime = 0;

    const siblingImg = canvas.parentElement?.querySelector('img');
    let readyArmed = !siblingImg || (siblingImg.complete && siblingImg.naturalWidth > 0);

    const sizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return { w, h };
    };

    const drawFrame = (progress) => {
      const { w, h } = sizeCanvas();
      if (w <= 1 || h <= 1) return;

      const { base, alt } = readSurfaceShades(canvas.parentElement);
      const cell = Math.max(6, Math.min(9, Math.round(pixelSize)));
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);

      ctx.clearRect(0, 0, w, h);

      const easeInOut =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      const p = progress * 0.65 + easeInOut * 0.35;
      const front = p * 1.36 - 0.18;
      const band = 0.15;

      for (let r = 0; r < rows; r++) {
        const ny = (r + 0.5) / rows;
        const y0 = r * cell;
        const cellH = Math.min(cell, h - y0);

        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols;
          const wave =
            Math.sin(nx * Math.PI * 3.1 + p * 3.6) * 0.085 +
            Math.cos(nx * Math.PI * 6.4 - p * 2.2) * 0.032;
          const jitter = hashCell(c, r) * 0.13;
          const threshold = ny - wave - jitter * 0.6;

          if (threshold <= front - band) {
            continue;
          }

          let alpha = 1;
          let scale = 1;
          if (threshold < front) {
            alpha = Math.max(0, Math.min(1, (threshold - (front - band)) / band));
            scale = 0.35 + 0.65 * alpha;
          }

          const tint = hashCell(c + 97, r + 53);
          const mix = tint > 0.62 ? 0.85 : tint > 0.32 ? 0.4 : 0;
          const rr = Math.round(base[0] + (alt[0] - base[0]) * mix);
          const gg = Math.round(base[1] + (alt[1] - base[1]) * mix);
          const bb = Math.round(base[2] + (alt[2] - base[2]) * mix);

          ctx.globalAlpha = alpha;
          ctx.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;

          const x0 = c * cell;
          const cellW = Math.min(cell, w - x0);
          if (scale >= 0.99) {
            ctx.fillRect(x0, y0, cellW + 0.4, cellH + 0.4);
          } else {
            const dw = cellW * scale;
            const dh = cellH * scale;
            ctx.fillRect(x0 + (cellW - dw) * 0.5, y0 + (cellH - dh) * 0.5, dw, dh);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(1, Math.max(0, elapsed / duration));
      drawFrame(progress);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    };

    const tryStart = () => {
      if (cancelled || started || !inView || !readyArmed) return;
      started = true;
      startTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const checkRect = () => {
      if (cancelled || started) return;
      const rect = canvas.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.width > 0 && rect.top < vh * 0.96 && rect.bottom > 0) {
        inView = true;
        tryStart();
      }
    };

    const onImgLoad = () => {
      readyArmed = true;
      checkRect();
    };
    if (!readyArmed && siblingImg) {
      siblingImg.addEventListener('load', onImgLoad, { once: true });
    }

    drawFrame(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          inView = true;
          tryStart();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(canvas);

    const readyFallbackId = window.setTimeout(() => {
      readyArmed = true;
      checkRect();
    }, 280);

    const onScroll = () => checkRect();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkRect);
    checkRect();

    return () => {
      cancelled = true;
      window.clearTimeout(readyFallbackId);
      cancelAnimationFrame(rafId);
      observer.disconnect();
      siblingImg?.removeEventListener('load', onImgLoad);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', checkRect);
    };
  }, [done, duration, pixelSize]);

  if (done) return null;

  return <canvas ref={canvasRef} className="pixel-wave-canvas" aria-hidden="true" />;
}
