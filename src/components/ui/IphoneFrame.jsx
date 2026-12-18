import React from 'react';

/**
 * Magic UI-style iPhone device mockup frame.
 * Wraps any mobile screenshot in an iPhone titanium bezel with Dynamic Island & side buttons.
 */
export default function IphoneFrame({ src, alt = '', className = '' }) {
  return (
    <div className={`iphone-frame ${className}`.trim()}>
      {/* Metallic outer frame + hardware buttons + Dynamic Island SVG */}
      <svg
        viewBox="0 0 433 882"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="iphone-chassis-svg"
        aria-hidden="true"
      >
        {/* Left side buttons (Action + Volume Up + Volume Down) */}
        <path
          d="M0 171C0 169.343 1.34315 168 3 168H6V204H3C1.34315 204 0 202.657 0 201V171Z"
          fill="#2d3038"
        />
        <path
          d="M0 237C0 235.343 1.34315 234 3 234H6V298H3C1.34315 298 0 296.657 0 295V237Z"
          fill="#2d3038"
        />
        <path
          d="M0 320C0 318.343 1.34315 317 3 317H6V381H3C1.34315 381 0 379.657 0 378V320Z"
          fill="#2d3038"
        />
        {/* Right side power button */}
        <path
          d="M427 271H430C431.657 271 433 272.343 433 274V368C433 369.657 431.657 371 430 371H427V271Z"
          fill="#2d3038"
        />

        {/* Titanium outer casing */}
        <rect
          x="5"
          y="1"
          width="423"
          height="880"
          rx="72"
          fill="#1b1d23"
          stroke="#464a56"
          strokeWidth="3"
        />
        {/* Subtle inner rim */}
        <rect
          x="12"
          y="8"
          width="409"
          height="866"
          rx="65"
          fill="#0a0b0e"
          stroke="#262932"
          strokeWidth="1.5"
        />
      </svg>

      {/* Clipped screen viewport */}
      <div className="iphone-screen">
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="iphone-screen-img"
          />
        ) : null}

        {/* Dynamic Island */}
        <div className="iphone-dynamic-island" aria-hidden="true">
          <span className="iphone-camera-lens" />
        </div>

        {/* Home indicator */}
        <div className="iphone-home-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
