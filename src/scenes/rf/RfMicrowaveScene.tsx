"use client";

import React, { useMemo } from "react";
import { Html, Line } from "@react-three/drei";
import { RfAnalysis, RfParams } from "@/lib/simulators/rfMicrowave";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";

export function RfMicrowaveScene({
  params,
  analysis,
  settings,
}: {
  params: RfParams;
  analysis: RfAnalysis;
  settings: Scene3DSettings;
}) {
  const wavePts = useMemo(
    () =>
      analysis.standingWave.map((p, i) => [
        -1.6 + (i / 40) * 3.2,
        0.18 + (p.vMag - 1) * 0.25,
        0,
      ] as [number, number, number]),
    [analysis.standingWave]
  );

  return (
    <group>
      {/* Microstrip Dielectric Substrate */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[3.8, 0.16, 1.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.pcb.color} roughness={0.5} />
      </mesh>
      {/* Copper Ground Plane */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[3.82, 0.04, 1.82]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* 50-Ohm Copper Microstrip Line */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[3.4, 0.04, 0.18]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Optional Quarter-Wave Matching Section */}
      {params.quarterWaveMatch && (
        <mesh position={[0.45, -0.045, 0]}>
          <boxGeometry args={[0.8, 0.05, 0.34]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.gold.color} metalness={0.94} roughness={0.16} />
        </mesh>
      )}

      {/* Load Termination Block */}
      <mesh position={[1.65, 0.05, 0]} castShadow>
        <boxGeometry args={[0.25, 0.24, 0.45]} />
        <meshStandardMaterial color="#0284c7" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Standing Wave Envelope */}
      <Line points={wavePts} color={analysis.vswr > 1.5 ? "#e11d48" : "#0284c7"} lineWidth={2.5} />

      <SimulationParticles
        count={32}
        bounds={[3.2, 0.05, 0.12]}
        velocity={[1.8, 0, 0]}
        color="#38bdf8"
        size={0.024}
        center={[0, -0.01, 0]}
        paused={settings.paused}
        quality={settings.quality}
      />

      {settings.showLabels && (
        <Html position={[0, 0.55, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            VSWR {analysis.vswr} · S11 {analysis.returnLossDb} dB
          </div>
        </Html>
      )}
    </group>
  );
}
