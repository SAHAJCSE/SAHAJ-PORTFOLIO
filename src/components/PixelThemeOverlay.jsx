import React, { useEffect, useState } from 'react';
import PixelTransition from './PixelTransition';

export default function PixelThemeOverlay({ wipeState, onMidpoint, onComplete }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!wipeState || wipeState.mode !== 'pixel') {
      setActive(false);
      document.documentElement.classList.remove('pixel-theme-snap');
      return undefined;
    }

    document.documentElement.classList.add('pixel-theme-snap');
    setActive(false);
    const id = requestAnimationFrame(() => {
      setActive(true);
    });
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.classList.remove('pixel-theme-snap');
    };
  }, [wipeState]);

  if (!wipeState || wipeState.mode !== 'pixel') return null;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const pixelColor = wipeState.variant === 'dark' ? '#0d0e10' : '#ffffff';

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
        onMidpoint={onMidpoint}
        onTransitionEnd={onComplete}
      />
    </div>
  );
}
