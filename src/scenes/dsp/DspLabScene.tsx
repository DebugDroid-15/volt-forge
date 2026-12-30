"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { DspAnalysis, DspParams } from "@/lib/simulators/dspLab";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function DspLabScene({
  params,
  analysis,
  settings,
}: {
  params: DspParams;
  analysis: DspAnalysis;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.08, 2.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>

      {analysis.samples.filter((_, i) => i % 2 === 0).map((s, idx) => {
        const x = -1.9 + (idx / 23) * 3.8;
        const hIn = Math.max(0.05, Math.abs(s.input) * 0.65);
        const hOut = Math.max(0.05, Math.abs(s.filtered) * 0.65);
        return (
          <group key={idx}>
            <mesh position={[x, hIn / 2 - 0.3, 0.4]}>
              <cylinderGeometry args={[0.025, 0.025, hIn, 8]} />
              <meshStandardMaterial color="#94a3b8" />
            </mesh>
            <mesh position={[x, hOut / 2 - 0.3, -0.3]}>
              <cylinderGeometry args={[0.035, 0.035, hOut, 10]} />
              <meshStandardMaterial color="#d97706" />
            </mesh>
          </group>
        );
      })}

      {settings.showLabels && (
        <Html position={[0, 0.75, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.filterType} · SQNR {analysis.sqnrDb} dB
          </div>
        </Html>
      )}
    </group>
  );
}
