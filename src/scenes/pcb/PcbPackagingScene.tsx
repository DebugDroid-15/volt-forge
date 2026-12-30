"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { PcbAnalysis, PcbParams } from "@/lib/simulators/pcbPackaging";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function PcbPackagingScene({
  params,
  analysis,
  settings,
}: {
  params: PcbParams;
  analysis: PcbAnalysis;
  settings: Scene3DSettings;
}) {
  const explode = settings.exploded ? 0.22 : 0;

  return (
    <group>
      {/* Multilayer Copper & FR-4 Stackup */}
      {Array.from({ length: params.layers }).map((_, idx) => {
        const y = -0.25 + idx * (0.08 + explode);
        return (
          <group key={idx} position={[0, y, 0]}>
            <mesh receiveShadow>
              <boxGeometry args={[3.4, 0.05, 2.2]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#15803d" : MATERIAL_LIBRARY.copper.color}
                metalness={idx % 2 === 0 ? 0.2 : 0.88}
                roughness={idx % 2 === 0 ? 0.55 : 0.2}
              />
            </mesh>
          </group>
        );
      })}

      {/* Microstrip Signal Trace */}
      <mesh position={[0, -0.25 + params.layers * (0.08 + explode), 0.55]}>
        <boxGeometry args={[3.0, 0.025, Math.max(0.06, params.traceWidthMm * 0.4)]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.92} roughness={0.18} />
      </mesh>

      {/* QFN Package */}
      <mesh position={[0, -0.1 + params.layers * (0.08 + explode) + explode * 0.5, -0.2]} castShadow>
        <boxGeometry args={[0.95, 0.2, 0.95]} />
        <meshStandardMaterial
          color={analysis.junctionTempC > 85 ? "#b91c1c" : "#1e293b"}
          roughness={0.45}
        />
      </mesh>

      {settings.showLabels && (
        <Html position={[0, 0.65 + params.layers * explode, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.layers}-Layer · Z0={analysis.microstripZ0Ohm}Ω · Tj={analysis.junctionTempC}°C
          </div>
        </Html>
      )}
    </group>
  );
}
