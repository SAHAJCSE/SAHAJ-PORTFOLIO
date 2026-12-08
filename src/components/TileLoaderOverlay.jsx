import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TILES = [0, 1, 2, 3, 4];

export default function TileLoaderOverlay({ activeRun, onMidpoint, onComplete }) {
  const [phase, setPhase] = useState('idle'); // idle | entering | active | leaving

  useEffect(() => {
    if (!activeRun) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onMidpoint?.();
      onComplete?.();
      return;
    }

    setPhase('entering');
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase('active'));
    });

    const midTimer = setTimeout(() => {
      onMidpoint?.();
    }, 1150);

    const leaveTimer = setTimeout(() => {
      setPhase('leaving');
    }, 1550);

    const doneTimer = setTimeout(() => {
      setPhase('idle');
      onComplete?.();
    }, 2650);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(midTimer);
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, [activeRun]);

  if (!activeRun && phase === 'idle') return null;

  const isActive = phase === 'active';

  return (
    <div
      className={`loader ${isActive ? 'loader--active' : ''}`}
      aria-hidden="true"
    >
      <div className="loader__icon">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="loader__spinner"
        >
          <circle
            cx="24"
            cy="24"
            r="18"
            className="loader__ring-track"
            strokeWidth="3.5"
          />
          <path
            d="M24 6 A18 18 0 0 1 42 24"
            className="loader__ring-arc"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="loader__label">About</span>
      </div>
      {TILES.map((idx) => (
        <div
          key={idx}
          className="loader__tile"
          style={{
            top: `${idx * 20}%`,
            transitionDelay: `${idx * 0.14}s`,
          }}
        />
      ))}
    </div>
  );
}
