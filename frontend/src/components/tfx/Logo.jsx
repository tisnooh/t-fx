import React from "react";

/**
 * t_fx brand logo — custom SVG mark + wordmark.
 * The mark uses blue/cyan gradient strokes evoking a chart wick/impulse,
 * paired with the literal wordmark "t_fx" (underscore preserved).
 */
export default function Logo({ size = 28, withWordmark = true, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`} data-testid="tfx-logo">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tfxLogoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="30" height="30" rx="8" stroke="url(#tfxLogoGrad)" strokeWidth="1.5" fill="#0B1120" />
        {/* "t" stem */}
        <path d="M9 8 L9 24" stroke="url(#tfxLogoGrad)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M6.5 11 L11.5 11" stroke="url(#tfxLogoGrad)" strokeWidth="2.4" strokeLinecap="round" />
        {/* underscore accent */}
        <path d="M13 24 L18 24" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
        {/* impulse line */}
        <path d="M19 21 L22 16 L25 19 L27 13" stroke="url(#tfxLogoGrad)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      {withWordmark && (
        <span className="font-semibold tracking-tight text-[19px] leading-none">
          t<span className="text-[#3B82F6]">_</span>fx
        </span>
      )}
    </div>
  );
}
