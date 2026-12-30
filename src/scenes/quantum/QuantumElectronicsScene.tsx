"use client";

import React, { useMemo } from "react";
import { Html, Line } from "@react-three/drei";
import { QuantumAnalysis, QuantumParams } from "@/lib/simulators/quantumElectronics";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function QuantumElectronicsScene({
  params,
  analysis,
  settings,
}: {
  params: QuantumParams;
  analysis: QuantumAnalysis;
  settings: Scene3DSettings;
}) {
  const psiPts = useMemo(
    () =>
      analysis.wavefunction.map((w, i) => [
        -1.2 + (i / 40) * 2.4,
        w.psi1 * 0.55 + 0.1,
        0,
      ] as [number, number, number]),
    [analysis.wavefunction]
  );

  const barrierW = 0.15 + (params.barrierWidthNm / 3.0) * 0.45;
  const barrierH = 0.4 + (params.barrierHeightEv / 2.5) * 0.8;

  return (
    <group>
      {/* Quantum Well Base */}
      <mesh position={[0, -0.3, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.12, 1.6]} />
        <meshStandardMaterial color="#e0e7ff" roughness={0.5} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-1.35, barrierH / 2 - 0.24, 0]}>
        <boxGeometry args={[0.25, barrierH, 1.2]} />
        <meshStandardMaterial color="#4f46e5" transparent opacity={0.45} />
      </mesh>
      {/* Right Tunneling Barrier */}
      <mesh position={[1.35, barrierH / 2 - 0.24, 0]}>
        <boxGeometry args={[barrierW, barrierH, 1.2]} />
        <meshStandardMaterial color="#6366f1" transparent opacity={0.55} />
      </mesh>

      <Line points={psiPts} color="#0284c7" lineWidth={3} />

      {settings.showLabels && (
        <Html position={[0, 0.9, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            E1={analysis.groundStateE1Ev} eV · T={analysis.tunnelingProbPct}%
          </div>
        </Html>
      )}
    </group>
  );
}
