import React from 'react';

function LovableLogo({ uid }) {
  const g1 = `tm-lov-1-${uid}`;
  const g2 = `tm-lov-2-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <defs>
        <linearGradient id={g1} x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#ff9a2e" />
          <stop offset="42%" stopColor="#ff4d6d" />
          <stop offset="76%" stopColor="#7b4dff" />
          <stop offset="100%" stopColor="#2f6bff" />
        </linearGradient>
        <radialGradient id={g2} cx="26%" cy="22%" r="65%">
          <stop offset="0%" stopColor="#ffb347" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#ff4d6d" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2f6bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M9 17.5C9 10.6 14.6 5 21.5 5C28.4 5 34 10.6 34 17.5V19H35.5C41.3 19 46 23.7 46 29.5C46 35.3 41.3 40 35.5 40H12C10.34 40 9 38.66 9 37V17.5Z"
        fill={`url(#${g1})`}
      />
      <path
        d="M9 17.5C9 10.6 14.6 5 21.5 5C28.4 5 34 10.6 34 17.5V19H35.5C41.3 19 46 23.7 46 29.5C46 35.3 41.3 40 35.5 40H12C10.34 40 9 38.66 9 37V17.5Z"
        fill={`url(#${g2})`}
      />
    </svg>
  );
}

function GeminiLogo({ uid }) {
  const gBlue = `tm-gem-b-${uid}`;
  const gRed = `tm-gem-r-${uid}`;
  const gYellow = `tm-gem-y-${uid}`;
  const gGreen = `tm-gem-g-${uid}`;
  const clip = `tm-gem-c-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d="M24 3C25.5 14.6 33.4 22.5 45 24C33.4 25.5 25.5 33.4 24 45C22.5 33.4 14.6 25.5 3 24C14.6 22.5 22.5 14.6 24 3Z" />
        </clipPath>
        <radialGradient id={gRed} cx="50%" cy="10%" r="55%">
          <stop offset="0%" stopColor="#ff4c4c" />
          <stop offset="100%" stopColor="#ff4c4c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gYellow} cx="10%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#ffce1f" />
          <stop offset="100%" stopColor="#ffce1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gGreen} cx="50%" cy="90%" r="55%">
          <stop offset="0%" stopColor="#19c964" />
          <stop offset="100%" stopColor="#19c964" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gBlue} cx="88%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#2f80ff" />
          <stop offset="100%" stopColor="#3b9eff" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="48" height="48" fill={`url(#${gBlue})`} />
        <rect width="48" height="48" fill={`url(#${gRed})`} />
        <rect width="48" height="48" fill={`url(#${gYellow})`} />
        <rect width="48" height="48" fill={`url(#${gGreen})`} />
      </g>
    </svg>
  );
}

function CloudTerminalLogo({ uid }) {
  const g = `tm-term-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="16%" y1="8%" x2="84%" y2="92%">
          <stop offset="0%" stopColor="#9aa7ff" />
          <stop offset="52%" stopColor="#6975ff" />
          <stop offset="100%" stopColor="#4652f0" />
        </linearGradient>
      </defs>
      {/* Scalloped cloud silhouette */}
      <path
        d="M24 5.5C28.2 5.5 31.6 8.1 32.8 11.7C36.6 11.7 39.8 14.5 40.3 18.2C42.9 20.1 44.3 23.6 43.3 27.1C42.5 29.8 40.5 31.8 38.1 32.8C37.6 36.8 34.2 39.9 30.1 39.9C28.4 39.9 26.8 39.3 25.5 38.4C24.3 40.8 21.8 42.5 18.9 42.5C15.1 42.5 12 39.7 11.5 36.1C7.6 35.6 4.6 32.2 4.6 28.2C4.6 25.5 6 23.1 8.1 21.7C7.5 17.8 10 14 13.8 12.9C15.1 8.6 19.2 5.5 24 5.5Z"
        fill={`url(#${g})`}
      />
      {/* Terminal >_ prompt */}
      <path
        d="M15.8 19.5L22.2 24.4L15.8 29.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="24.5"
        y1="30.2"
        x2="33.2"
        y2="30.2"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NextJsLogo({ uid }) {
  const m = `tm-next-m-${uid}`;
  const g1 = `tm-next-g1-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <defs>
        <linearGradient id={g1} x1="50%" y1="30%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="var(--tm-mono-inv)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--tm-mono-inv)" stopOpacity="0.15" />
        </linearGradient>
        <mask id={m}>
          <circle cx="24" cy="24" r="21" fill="#ffffff" />
        </mask>
      </defs>
      <circle cx="24" cy="24" r="21" fill="var(--tm-mono)" />
      <g mask={`url(#${m})`}>
        <rect x="14.5" y="14.2" width="3.5" height="19.6" fill="var(--tm-mono-inv)" />
        <rect x="30" y="14.2" width="3.5" height="14.6" fill="var(--tm-mono-inv)" />
        <path
          d="M17.5 14.2L35.8 39.2L33 41.2L15.2 17.5Z"
          fill={`url(#${g1})`}
        />
      </g>
    </svg>
  );
}

function FigmaLogo() {
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <path d="M17.5 4H24V17.33H17.5C13.82 17.33 10.83 14.35 10.83 10.67C10.83 6.98 13.82 4 17.5 4Z" fill="#f24e1e" />
      <path d="M24 4H30.5C34.18 4 37.17 6.98 37.17 10.67C37.17 14.35 34.18 17.33 30.5 17.33H24V4Z" fill="#ff7262" />
      <path d="M24 17.33H30.5C34.18 17.33 37.17 20.32 37.17 24C37.17 27.68 34.18 30.67 30.5 30.67C26.82 30.67 24 27.68 24 24V17.33Z" fill="#1abcfe" />
      <path d="M10.83 24C10.83 20.32 13.82 17.33 17.5 17.33H24V30.67H17.5C13.82 30.67 10.83 27.68 10.83 24Z" fill="#a259ff" />
      <path d="M10.83 37.33C10.83 33.65 13.82 30.67 17.5 30.67H24V37.33C24 41.02 21.02 44 17.33 44C13.65 44 10.83 41.02 10.83 37.33Z" fill="#0acf83" />
    </svg>
  );
}

function CursorLogo() {
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <polygon points="24,3 42.5,13.6 42.5,34.4 24,45 5.5,34.4 5.5,13.6" fill="var(--tm-mono)" />
      {/* Subtle 3D cube facets */}
      <polygon points="24,3 42.5,13.6 24,24 5.5,13.6" fill="var(--tm-cursor-top)" />
      <polygon points="42.5,13.6 42.5,34.4 24,45 24,24" fill="var(--tm-cursor-side)" />
      {/* Bold inner cursor triangle */}
      <polygon points="10.5,16 37.5,16 24,40 24,24" fill="var(--tm-mono-inv)" />
    </svg>
  );
}

function ClaudeCodeLogo() {
  return (
    <span className="tm-claude-wordmark" aria-hidden="true">
      <span>CLAUDE</span>
      <span>CODE</span>
    </span>
  );
}

function WindsurfDevLogo({ uid }) {
  const gBg = `tm-ws-bg-${uid}`;
  const gWave = `tm-ws-w-${uid}`;
  return (
    <svg viewBox="0 0 48 48" className="tm-logo-svg" aria-hidden="true">
      <defs>
        <linearGradient id={gBg} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#162848" />
          <stop offset="100%" stopColor="#0b1324" />
        </linearGradient>
        <linearGradient id={gWave} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill={`url(#${gBg})`} stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
      <path
        d="M14 16.5C18.5 16.5 21 20.5 24 25.5C26.5 29.8 29.5 32 34 32V25.5C31.2 25.5 29.5 23.6 27.4 20.2C25 16.2 21.8 12.5 14 12.5V16.5ZM14 27.5C17.5 27.5 19.6 30.2 21.8 34H27.2C24.5 29.2 21.3 23.5 14 23.5V27.5Z"
        fill={`url(#${gWave})`}
      />
    </svg>
  );
}

const TOOL_LOGOS = [
  { id: 'lovable', label: 'Lovable', render: (uid) => <LovableLogo uid={uid} /> },
  { id: 'gemini', label: 'Gemini', render: (uid) => <GeminiLogo uid={uid} /> },
  { id: 'terminal', label: 'Dev CLI & Automation', render: (uid) => <CloudTerminalLogo uid={uid} /> },
  { id: 'nextjs', label: 'Next.js', render: (uid) => <NextJsLogo uid={uid} /> },
  { id: 'figma', label: 'Figma', render: () => <FigmaLogo /> },
  { id: 'cursor', label: 'Cursor', render: () => <CursorLogo /> },
  { id: 'claude-code', label: 'Claude Code', render: () => <ClaudeCodeLogo /> },
  { id: 'windsurf', label: 'AI IDE & Code', render: (uid) => <WindsurfDevLogo uid={uid} /> },
];

export default function ToolMarqueeStrip() {
  return (
    <section className="tool-marquee-section" aria-label="Tools and technologies">
      <span className="gh-corner gh-corner-tl" aria-hidden="true" />
      <span className="gh-corner gh-corner-tr" aria-hidden="true" />
      <span className="gh-corner gh-corner-bl" aria-hidden="true" />
      <span className="gh-corner gh-corner-br" aria-hidden="true" />

      <div className="tool-marquee-viewport">
        <div className="tool-marquee-track">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              className="tool-marquee-group"
              aria-hidden={dup === 1 ? 'true' : undefined}
            >
              {TOOL_LOGOS.map((item) => (
                <li
                  key={`${dup}-${item.id}`}
                  className="tool-marquee-item"
                  title={item.label}
                >
                  {item.render(`${dup}-${item.id}`)}
                  <span className="sr-only">{item.label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
