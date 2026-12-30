"use client";

import React from "react";
import { DiagramKind } from "@/types/learning";

interface TechnicalDiagramProps {
  kind: DiagramKind;
  caption: string;
}

export function TechnicalDiagram({ kind, caption }: TechnicalDiagramProps) {
  const renderSvg = () => {
    switch (kind) {
      case "wafer-stack":
        return (
          <svg viewBox="0 0 420 170" className="w-full max-w-md mx-auto">
            <rect x="40" y="115" width="340" height="40" rx="4" fill="#1e3a5f" />
            <text x="210" y="140" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">P-Type Silicon Substrate (100)</text>
            <rect x="65" y="95" width="80" height="20" fill="#10b981" />
            <text x="105" y="109" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace">N+ Source</text>
            <rect x="275" y="95" width="80" height="20" fill="#10b981" />
            <text x="315" y="109" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace">N+ Drain</text>
            <rect x="155" y="95" width="110" height="20" fill="#38bdf8" />
            <text x="210" y="109" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="monospace">SiO2 Gate Oxide</text>
            <rect x="165" y="65" width="90" height="30" fill="#d97706" />
            <text x="210" y="84" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace">Polysilicon</text>
            <rect x="90" y="45" width="30" height="50" fill="#94a3b8" />
            <rect x="300" y="45" width="30" height="50" fill="#94a3b8" />
            <text x="105" y="38" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="monospace">S</text>
            <text x="210" y="55" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="monospace">G</text>
            <text x="315" y="38" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="monospace">D</text>
          </svg>
        );
      case "mosfet-band":
        return (
          <svg viewBox="0 0 420 170" className="w-full max-w-md mx-auto">
            <line x1="40" y1="140" x2="380" y2="140" stroke="#475569" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="140" stroke="#475569" strokeWidth="1.5" />
            <path d="M 40 135 Q 130 60 220 55 L 360 50" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M 40 135 Q 110 95 170 92 L 360 88" fill="none" stroke="#059669" strokeWidth="2.5" />
            <line x1="170" y1="25" x2="170" y2="140" stroke="#94a3b8" strokeDasharray="4 4" />
            <text x="105" y="35" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="monospace">Linear</text>
            <text x="275" y="35" textAnchor="middle" fill="#0284c7" fontSize="10" fontFamily="monospace">Saturation (Vds &gt;= Vgs - Vth)</text>
            <text x="370" y="154" textAnchor="end" fill="#475569" fontSize="10" fontFamily="monospace">Vds (V)</text>
            <text x="25" y="30" fill="#475569" fontSize="10" fontFamily="monospace">Id</text>
          </svg>
        );
      case "rf-smith":
        return (
          <svg viewBox="0 0 420 170" className="w-full max-w-md mx-auto">
            <circle cx="210" cy="85" r="70" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
            <circle cx="233" cy="85" r="47" fill="none" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="140" y1="85" x2="280" y2="85" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="210" cy="85" r="4" fill="#0284c7" />
            <text x="210" y="75" textAnchor="middle" fill="#0284c7" fontSize="9" fontFamily="monospace">Z0 (50Ω)</text>
            <circle cx="245" cy="60" r="4" fill="#e11d48" />
            <text x="262" y="55" fill="#e11d48" fontSize="9" fontFamily="monospace">ZL</text>
          </svg>
        );
      case "quantum-well":
        return (
          <svg viewBox="0 0 420 170" className="w-full max-w-md mx-auto">
            <polyline points="40,30 130,30 130,140 290,140 290,30 380,30" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
            <line x1="130" y1="115" x2="290" y2="115" stroke="#0284c7" strokeDasharray="4 3" strokeWidth="1.5" />
            <path d="M 130 115 Q 210 75 290 115" fill="none" stroke="#0284c7" strokeWidth="2" />
            <line x1="130" y1="75" x2="290" y2="75" stroke="#7c3aed" strokeDasharray="4 3" strokeWidth="1.5" />
            <text x="210" y="128" textAnchor="middle" fill="#0284c7" fontSize="10" fontFamily="monospace">E1 Ground State</text>
            <text x="210" y="68" textAnchor="middle" fill="#7c3aed" fontSize="10" fontFamily="monospace">E2 First Excited</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 420 150" className="w-full max-w-md mx-auto">
            <rect x="30" y="45" width="100" height="55" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="80" y="77" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontFamily="monospace">Input / Bias</text>
            <line x1="130" y1="72" x2="165" y2="72" stroke="#0284c7" strokeWidth="2" />
            <rect x="165" y="35" width="110" height="75" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="220" y="68" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="monospace">Physical Model</text>
            <text x="220" y="86" textAnchor="middle" fill="#0284c7" fontSize="9" fontFamily="monospace">H(s) / Governing Eq</text>
            <line x1="275" y1="72" x2="310" y2="72" stroke="#059669" strokeWidth="2" />
            <rect x="310" y="45" width="85" height="55" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
            <text x="352" y="77" textAnchor="middle" fill="#064e3b" fontSize="11" fontFamily="monospace">Response</text>
          </svg>
        );
    }
  };

  return (
    <figure className="rounded-xl bg-slate-50 border border-slate-200 p-4 my-4">
      {renderSvg()}
      <figcaption className="text-center text-[11px] font-mono-tech text-slate-600 mt-2">
        {caption}
      </figcaption>
    </figure>
  );
}
