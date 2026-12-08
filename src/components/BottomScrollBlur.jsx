import React, { useEffect, useState } from 'react';

export default function BottomScrollBlur({ currentPage }) {
  const [intensity, setIntensity] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setIntensity(0);
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 12) {
        setIntensity(0);
        return;
      }
      const remaining = Math.max(0, maxScroll - window.scrollY);
      // Smoothly fades from 1 down to 0 over the last 220px of scroll
      const next = Math.min(1, Math.max(0, (remaining - 12) / 210));
      setIntensity(next);
    };

    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    const lateTimer = setTimeout(update, 180);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const ro = new ResizeObserver(scheduleUpdate);
    ro.observe(document.body);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(lateTimer);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      ro.disconnect();
    };
  }, [currentPage]);

  if (intensity <= 0.01) return null;

  return (
    <div
      className="bottom-scroll-blur"
      aria-hidden="true"
      style={{
        opacity: intensity.toFixed(3),
        transform: `translateY(${((1 - intensity) * 24).toFixed(1)}px)`,
      }}
    />
  );
}

