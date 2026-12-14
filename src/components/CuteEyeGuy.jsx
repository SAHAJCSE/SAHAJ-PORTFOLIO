import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function buildScallopedBlobPath() {
  const pts = [];
  for (let i = 0; i <= 200; i++) {
    const a = (i / 200) * Math.PI * 2;
    const r = 86 + 6 * Math.cos(9 * a);
    pts.push(`${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a) * 0.94).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

export default function CuteEyeGuy() {
  const palRef = useRef(null);
  const eLRef = useRef(null);
  const pLRef = useRef(null);
  const eRRef = useRef(null);
  const pRRef = useRef(null);
  const heartIntervalRef = useRef(null);
  const squishTimerRef = useRef(null);
  const burstTimersRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, initialized: false });

  const [happy, setHappy] = useState(false);
  const [squishKey, setSquishKey] = useState(0);
  const [squishing, setSquishing] = useState(false);
  const [hearts, setHearts] = useState([]);

  const blobPath = useMemo(() => buildScallopedBlobPath(), []);

  const updatePupils = useCallback(() => {
    const eyes = [
      { e: eLRef.current, p: pLRef.current, r: 9 },
      { e: eRRef.current, p: pRRef.current, r: 8 },
    ];
    const mx = pointerRef.current.initialized
      ? pointerRef.current.x
      : window.innerWidth / 2;
    const my = pointerRef.current.initialized
      ? pointerRef.current.y
      : window.innerHeight / 2;

    eyes.forEach(({ e, p, r }) => {
      if (!e || !p) return;
      const b = e.getBoundingClientRect();
      if (!b.width && !b.height) return;
      const cx = b.left + b.width / 2;
      const cy = b.top + b.height / 2;
      const dx = mx - cx;
      const dy = my - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(r, dist / 18);
      p.style.transform = `translate(${(dx / dist) * k}px, ${(dy / dist) * k}px)`;
    });
  }, []);

  useEffect(() => {
    const onPointerMove = (e) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, initialized: true };
      updatePupils();
    };
    const onScroll = () => {
      if (pointerRef.current.initialized) updatePupils();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    updatePupils();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [updatePupils]);

  useEffect(() => {
    return () => {
      if (heartIntervalRef.current) window.clearInterval(heartIntervalRef.current);
      if (squishTimerRef.current) window.clearTimeout(squishTimerRef.current);
      burstTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnHeart = useCallback(() => {
    const el = palRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const id = `${Date.now()}-${Math.random()}`;
    const left = r.left + r.width * (0.25 + Math.random() * 0.5);
    const top = r.top + r.height * 0.15;
    const driftX = (Math.random() - 0.5) * 64;

    setHearts((prev) => [...prev.slice(-18), { id, left, top, driftX }]);
    const removeTimer = window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1220);
    burstTimersRef.current.push(removeTimer);
  }, []);

  const handlePointerEnter = () => {
    setHappy(true);
    spawnHeart();
    if (heartIntervalRef.current) window.clearInterval(heartIntervalRef.current);
    heartIntervalRef.current = window.setInterval(spawnHeart, 260);
  };

  const handlePointerLeave = () => {
    setHappy(false);
    if (heartIntervalRef.current) {
      window.clearInterval(heartIntervalRef.current);
      heartIntervalRef.current = null;
    }
  };

  const triggerSquish = () => {
    setSquishing(false);
    setSquishKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      setSquishing(true);
    });
    if (squishTimerRef.current) window.clearTimeout(squishTimerRef.current);
    squishTimerRef.current = window.setTimeout(() => setSquishing(false), 620);

    for (let i = 0; i < 5; i++) {
      const t = window.setTimeout(spawnHeart, i * 70);
      burstTimersRef.current.push(t);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSquish();
    }
  };

  return (
    <>
      <span
        ref={palRef}
        className={`eyeguy-pal${happy ? ' happy' : ''}${squishing ? ' squish' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="A friendly green blob that follows your cursor — click to squish"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={triggerSquish}
        onKeyDown={handleKeyDown}
      >
        <svg viewBox="-110 -110 220 220" aria-hidden="true">
          <defs>
            <pattern
              id="eyeguy-dots"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <circle cx="3" cy="3" r="1.5" fill="#2f6d00" />
            </pattern>
            <linearGradient id="eyeguy-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset=".25" stopColor="#000" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <mask id="eyeguy-m">
              <rect x="-110" y="-110" width="220" height="220" fill="url(#eyeguy-g)" />
            </mask>

            <pattern id="eyeguy-lt" width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="2.5" cy="2.5" r="1" fill="#d4ff7a" />
            </pattern>
            <linearGradient id="eyeguy-g2" x1="1" y1="1" x2="0" y2="0">
              <stop offset=".55" stopColor="#000" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <mask id="eyeguy-m2">
              <rect x="-110" y="-110" width="220" height="220" fill="url(#eyeguy-g2)" />
            </mask>
          </defs>

          <ellipse className="eyeguy-shadow" cx="0" cy="98" rx="62" ry="8" fill="#1c1e24" opacity=".22" />

          <g key={squishing ? `sq-${squishKey}` : 'idle'} className="eyeguy-body">
            <path d={blobPath} fill="#9be32a" />
            <path d={blobPath} fill="url(#eyeguy-dots)" mask="url(#eyeguy-m)" />
            <path d={blobPath} fill="url(#eyeguy-lt)" mask="url(#eyeguy-m2)" />

            {/* cheeks + smile (hover) */}
            <g className="eyeguy-cheek">
              <ellipse cx="-52" cy="18" rx="12" ry="7" fill="#ff7aa8" opacity=".75" />
              <ellipse cx="52" cy="14" rx="12" ry="7" fill="#ff7aa8" opacity=".75" />
            </g>
            <path
              className="eyeguy-smile"
              d="M-14 22Q0 44 14 22Z"
              fill="#1c1e24"
              stroke="#1c1e24"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* open eyes */}
            <g className="eyeguy-open">
              <g className="eyeguy-blink">
                <ellipse
                  ref={eLRef}
                  cx="-27"
                  cy="-14"
                  rx="21"
                  ry="23"
                  fill="#fff"
                  transform="rotate(-12 -27 -14)"
                />
                <circle ref={pLRef} cx="-27" cy="-14" r="10" fill="#111" />
              </g>
              <g className="eyeguy-blink">
                <ellipse
                  ref={eRRef}
                  cx="25"
                  cy="-20"
                  rx="19"
                  ry="21"
                  fill="#fff"
                  transform="rotate(14 25 -20)"
                />
                <circle ref={pRRef} cx="25" cy="-20" r="9" fill="#111" />
              </g>
            </g>

            {/* happy ^ ^ eyes (hover) */}
            <g
              className="eyeguy-joy"
              fill="none"
              stroke="#1c1e24"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M-46 -8Q-27 -36 -8 -8" />
              <path d="M8 -14Q27 -42 44 -14" />
            </g>
          </g>
        </svg>
      </span>

      {typeof document !== 'undefined' &&
        hearts.length > 0 &&
        createPortal(
          <>
            {hearts.map((h) => (
              <span
                key={h.id}
                className="eyeguy-floating-heart"
                style={{
                  left: `${h.left}px`,
                  top: `${h.top}px`,
                  '--eg-x': `${h.driftX}px`,
                  '--eg-rot': `${h.driftX / 3}deg`,
                }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="#ff3d6e"
                    d="M12 21C3 14.5 1.5 8.5 6 5.3c2.8-1.8 5 0 6 2 1-2 3.2-3.8 6-2 4.5 3.2 3 9.2-6 15.7z"
                  />
                </svg>
              </span>
            ))}
          </>,
          document.body
        )}
    </>
  );
}
