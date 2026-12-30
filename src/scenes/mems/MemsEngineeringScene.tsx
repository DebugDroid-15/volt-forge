"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { MemsAnalysis, MemsParams } from "@/lib/simulators/memsEngineering";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function MemsEngineeringScene({
  params,
  analysis,
  settings,
}: {
  params: MemsParams;
  analysis: MemsAnalysis;
  settings: Scene3DSettings;
}) {
  const beamLen = 0.8 + (params.beamLengthUm / 300) * 1.4;
  const beamThick = 0.05 + (params.beamThicknessUm / 6) * 0.09;
  const bendAngle = -(analysis.tipDeflectionUm / Math.max(1, params.gapUm)) * 0.25;

  return (
    <group>
      {/* Silicon Substrate & Bottom Electrode */}
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.2, 1.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0.45, -0.2, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.gold.color} metalness={0.92} roughness={0.18} />
      </mesh>

      {/* SiO2 Anchor */}
      <mesh position={[-1.1, -0.05, 0]}>
        <boxGeometry args={[0.55, 0.35, 0.9]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.sio2.color} transparent opacity={0.78} />
      </mesh>

      {/* Suspended Microcantilever Beam */}
      <group position={[-0.85, 0.14, 0]} rotation={[0, 0, bendAngle]}>
        <mesh position={[beamLen / 2, 0, 0]} castShadow>
          <boxGeometry args={[beamLen, beamThick, 0.45]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.polysilicon.color} metalness={0.5} roughness={0.3} />
        </mesh>
      </group>

      {settings.showLabels && (
        <Html position={[0, 0.65, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            f0 = {analysis.resonantFreqKhz} kHz · Δz = {analysis.tipDeflectionUm} µm
          </div>
        </Html>
      )}
    </group>
  );
}
