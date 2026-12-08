import React from 'react';

const PHRASE =
  '5+ products shipped  ·  0-1 design  ·  AI agents, web & interactive experiences  ·  ';

export default function CurvedMarquee() {
  const repeated = PHRASE.repeat(7);

  return (
    <div className="curved-marquee-band" aria-label="Highlights marquee">
      <div className="curved-marquee-wrap">
        <svg
          className="curved-marquee-svg"
          viewBox="0 0 1060 138"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Giant circle centered at (530, 952) so only its top gentle arc is visible */}
            <path
              id="sahaj-arc-circle"
              d="M 530, 52 A 900, 900 0 1, 1 529.9, 52 Z"
            />
          </defs>

          <g className="curved-marquee-wheel">
            <text className="curved-marquee-text" textLength="5654" lengthAdjust="spacing">
              <textPath href="#sahaj-arc-circle" startOffset="0">
                {repeated}
              </textPath>
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
