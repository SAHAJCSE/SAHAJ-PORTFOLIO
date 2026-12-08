import React, { useEffect, useRef, useState } from 'react';
import PixelTransition from './PixelTransition';

export default function PixelThemeOverlay({ wipeState, onMidpoint, onComplete }) {
  const [active, setActive] = useState(false);
  const midpointFiredRef = useRef(false);
  const completedRef = useRef(false);
  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    midpointFiredRef.current = false;
    completedRef.current = false;

    if (!wipeState || wipeState.mode !== 'pixel') {
      setActive(false);
      document.documentElement.classList.remove('pixel-theme-snap');
      return undefined;
    }

    document.documentElement.classList.add('pixel-theme-snap');
    setActive(false);

    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setActive(true);
      });
    });

    // Safety fallback in case RAF is throttled in a background tab
    const safetyTimer = setTimeout(() => {
      if (!midpointFiredRef.current) {
        midpointFiredRef.current = true;
        callbacksRef.current.onMidpoint?.();
      }
      if (!completedRef.current) {
        completedRef.current = true;
        document.documentElement.classList.remove('pixel-theme-snap');
        callbacksRef.current.onComplete?.();
      }
    }, 1500);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(safetyTimer);
      document.documentElement.classList.remove('pixel-theme-snap');
    };
  }, [wipeState]);

  if (!wipeState || wipeState.mode !== 'pixel') return null;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const pixelColor = wipeState.variant === 'dark' ? '#0d0e10' : '#ffffff';

  const handleMidpoint = () => {
    if (midpointFiredRef.current) return;
    midpointFiredRef.current = true;
    callbacksRef.current.onMidpoint?.();
  };

  const handleComplete = () => {
    if (!midpointFiredRef.current) {
      midpointFiredRef.current = true;
      callbacksRef.current.onMidpoint?.();
    }
    if (completedRef.current) return;
    completedRef.current = true;
    document.documentElement.classList.remove('pixel-theme-snap');
    callbacksRef.current.onComplete?.();
  };

  return (
    <div className="pixel-theme-backdrop" aria-hidden="true">
      <PixelTransition
        key={wipeState.id}
        firstContent={null}
        secondContent={null}
        active={active}
        interactive={false}
        trigger="click"
        pattern="wipe"
        wipeEdge="top"
        pixelColor={pixelColor}
        mosaic={0.14}
        gridSize={isMobile ? 12 : 20}
        pixelShape="square"
        pixelAnimation="pop"
        randomness={0.28}
        animationStepDuration={0.42}
        gap={0}
        fps={0}
        aspectRatio="auto"
        className="pixel-theme-stage"
        onMidpoint={handleMidpoint}
        onTransitionEnd={handleComplete}
      />
    </div>
  );
}
