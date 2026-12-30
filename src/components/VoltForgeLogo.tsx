import React from "react";

interface VoltForgeLogoProps {
  size?: number;
  className?: string;
}

export function VoltForgeLogo({ size = 32, className = "" }: VoltForgeLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vf-logo-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor="#0c4a6e" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="vf-logo-bolt" x1="22" y1="14" x2="42" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#7dd3fc" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#vf-logo-bg)" />
      <rect
        x="4.75"
        y="4.75"
        width="54.5"
        height="54.5"
        rx="13.25"
        stroke="#38bdf8"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      <g stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.8">
        <line x1="22" y1="8" x2="22" y2="12" />
        <line x1="32" y1="8" x2="32" y2="12" />
        <line x1="42" y1="8" x2="42" y2="12" />
        <line x1="22" y1="52" x2="22" y2="56" />
        <line x1="32" y1="52" x2="32" y2="56" />
        <line x1="42" y1="52" x2="42" y2="56" />
        <line x1="8" y1="22" x2="12" y2="22" />
        <line x1="8" y1="32" x2="12" y2="32" />
        <line x1="8" y1="42" x2="12" y2="42" />
        <line x1="52" y1="22" x2="56" y2="22" />
        <line x1="52" y1="32" x2="56" y2="32" />
        <line x1="52" y1="42" x2="56" y2="42" />
      </g>

      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        rx="7"
        fill="#082f49"
        fillOpacity="0.55"
        stroke="#7dd3fc"
        strokeOpacity="0.5"
        strokeWidth="1.4"
      />

      <path
        d="M35.5 17L22.5 34H31.5L28.5 47L41.5 30H32.5L35.5 17Z"
        fill="url(#vf-logo-bolt)"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
