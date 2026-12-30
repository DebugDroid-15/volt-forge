"use client";

import React, { useMemo } from "react";
import { Html, Line } from "@react-three/drei";
import { EmAnalysis, EmParams } from "@/lib/simulators/electromagnetics";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function ElectromagneticsScene({
  params,
  analysis,
  settings,
}: {
  params: EmParams;
  analysis: EmAnalysis;
  settings: Scene3DSettings;
}) {
  const { ePts, hPts } = useMemo(() => {
    const e: [number, number, number][] = [];
    const h: [number, number, number][] = [];
    const n = analysis.waveProfile.length;
    for (let i = 0; i < n; i++) {
      const w = analysis.waveProfile[i];
      const x = -1.8 + (i / Math.max(1, n - 1)) * 3.6;
      e.push([x, w.eField * 0.55 + 0.2, 0]);
      h.push([x, 0.2, w.hField * 0.55]);
    }
    return { ePts: e, hPts: h };
  }, [analysis.waveProfile]);

  return (
    <group>
      {params.mode === "ELECTROSTATICS" && (
        <group>
          <mesh position={[0, 0.2, 0]} castShadow>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial
              color={params.chargeNc >= 0 ? "#e11d48" : "#0284c7"}
              metalness={0.4}
              roughness={0.25}
            />
          </mesh>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const len = 0.5 + Math.abs(params.chargeNc) * 0.08;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * (0.35 + len / 2), 0.2, Math.sin(angle) * (0.35 + len / 2)]}
                rotation={[0, -angle, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.02, 0.02, len, 8]} />
                <meshStandardMaterial color="#4f46e5" />
              </mesh>
            );
          })}
        </group>
      )}

      {params.mode === "FARADAY" && (
        <group>
          {[-0.45, -0.15, 0.15, 0.45].map((x, idx) => (
            <mesh key={idx} position={[x, 0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.45, 0.045, 12, 24]} />
              <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 1.4, 16]} />
            <meshStandardMaterial color="#0284c7" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      )}

      {params.mode === "WAVE_PROPAGATION" && (
        <group>
          <Line points={ePts} color="#e11d48" lineWidth={2.8} />
          <Line points={hPts} color="#0284c7" lineWidth={2.8} />
        </group>
      )}

      {settings.showLabels && (
        <Html position={[0, 1.0, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.mode} · {params.mode === "FARADAY" ? `EMF ${analysis.inducedEmfPeakV}V` : `λ=${analysis.wavelengthCm}cm`}
          </div>
        </Html>
      )}
    </group>
  );
}
