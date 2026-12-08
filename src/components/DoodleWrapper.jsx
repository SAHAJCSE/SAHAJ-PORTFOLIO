import React, { useState, useRef, useEffect } from 'react';

const DOODLE_COLORS = ['#ff2d6a', '#0a78f5', '#22a050', '#f59e0b', '#8a3fd0'];

function Star({ x, y, r, delay }) {
  const d = `M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28}Z`;
  return <path className="sp" style={{ animationDelay: `${delay}s` }} d={d} />;
}

function DoodleGraphic({ type }) {
  if (type === 'underline') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          className="st"
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          d="M2 96 C25 88 45 100 70 92 S92 94 98 90"
        />
      </svg>
    );
  }
  if (type === 'circle') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          className="st"
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          d="M50 4 C88 2 99 30 97 55 C94 85 62 98 36 94 C8 90 0 60 6 38 C12 14 40 6 70 10"
        />
      </svg>
    );
  }
  if (type === 'scribble') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          className="st"
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          d="M0 80 L100 70 M4 50 L96 38 M0 22 L100 10"
        />
      </svg>
    );
  }
  if (type === 'arrow') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ inset: 0, left: '100%', width: 44 }}>
        <path
          className="st"
          pathLength="1"
          vectorEffect="non-scaling-stroke"
          d="M-10 54 C30 20 50 80 90 44 M70 24 L94 44 L66 62"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <g>
        <Star x={-4} y={-4} r={9} delay={0.02} />
        <Star x={104} y={6} r={7} delay={0.08} />
        <Star x={98} y={102} r={10} delay={0.14} />
        <Star x={-6} y={98} r={6} delay={0.18} />
        <Star x={50} y={-10} r={6} delay={0.22} />
      </g>
    </svg>
  );
}

export default function DoodleWrapper({
  as: Component = 'span',
  doodle,
  children,
  className = '',
  style = {},
  ...rest
}) {
  const [status, setStatus] = useState('idle'); // idle | visible | leaving
  const [color, setColor] = useState(DOODLE_COLORS[0]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const show = () => {
    if (!doodle) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setColor(DOODLE_COLORS[Math.floor(Math.random() * DOODLE_COLORS.length)]);
    setStatus('visible');
  };

  const hide = () => {
    if (status === 'idle') return;
    setStatus('leaving');
    timerRef.current = setTimeout(() => {
      setStatus('idle');
    }, 240);
  };

  const ddStyle = { '--c': color };
  if (doodle === 'underline') {
    ddStyle.inset = 'auto 0 -8px 0';
    ddStyle.height = '14px';
  } else if (doodle === 'arrow') {
    ddStyle.inset = 0;
  }

  return (
    <Component
      className={className}
      style={{ position: 'relative', ...style }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...rest}
    >
      {children}
      {status !== 'idle' && (
        <span className={`dd ${status === 'leaving' ? 'out' : ''}`} style={ddStyle} aria-hidden="true">
          <DoodleGraphic type={doodle} />
        </span>
      )}
    </Component>
  );
}

