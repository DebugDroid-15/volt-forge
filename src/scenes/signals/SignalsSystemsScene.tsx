"use client";

import React, { useMemo } from "react";
import { Html, Line } from "@react-three/drei";
import { SignalAnalysis, SignalParams } from "@/lib/simulators/signalsSystems";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

interface SignalsSystemsSceneProps {
  params: SignalParams;
  analysis: SignalAnalysis;
  settings: Scene3DSettings;
}

export function SignalsSystemsScene({
  params,
  analysis,
  settings,
}: SignalsSystemsSceneProps) {
  const { origPts, procPts } = useMemo(() => {
    const o: [number, number, number][] = [];
    const p: [number, number, number][] = [];
    const n = analysis.samples.length;
    for (let i = 0; i < n; i++) {
      const s = analysis.samples[i];
      const x = -2.0 + (i / Math.max(1, n - 1)) * 4.0;
      o.push([x, s.original * 0.45 + 0.1, 0.65]);
      p.push([x, s.processed * 0.45 + 0.1, 0.15]);
    }
    return { origPts: o, procPts: p };
  }, [analysis.samples]);

  return (
    <group>
      {/* Base Platform */}
      <mesh position={[0, -0.42, -0.15]} receiveShadow>
        <boxGeometry args={[4.6, 0.08, 2.8]} />
        <meshStandardMaterial color="#0b192c" roughness={0.6} />
      </mesh>

      {/* Baseband Reference Wave */}
      <Line points={origPts} color="#64748b" lineWidth={1.6} />

      {/* Processed / Modulated / Sampled Wave */}
      <Line
        points={procPts}
        color={analysis.isAliasing && params.mode === "SAMPLING" ? "#f43f5e" : "#22d3ee"}
        lineWidth={2.8}
      />

      {/* Sampling Stems */}
      {params.mode === "SAMPLING" &&
        analysis.samples
          .filter((_, idx) => idx % 4 === 0)
          .map((s, idx) => {
            const x = -2.0 + ((idx * 4) / Math.max(1, analysis.samples.length - 1)) * 4.0;
            const h = Math.max(0.05, Math.abs(s.processed * 0.45));
            return (
              <mesh key={idx} position={[x, s.processed >= 0 ? h / 2 + 0.1 : -h / 2 + 0.1, 0.15]}>
                <cylinderGeometry args={[0.02, 0.02, h, 8]} />
                <meshStandardMaterial
                  color={analysis.isAliasing ? "#f43f5e" : "#10b981"}
                  emissive={analysis.isAliasing ? "#e11d48" : "#059669"}
                  emissiveIntensity={0.5}
                />
              </mesh>
            );
          })}

      {/* 3D FFT Frequency Spectrum Bars (Back Plane) */}
      {analysis.spectrum.slice(0, 20).map((bin, idx) => {
        const h = Math.max(0.04, Math.min(1.2, bin.magnitude * 1.1));
        const x = -1.9 + idx * 0.2;
        return (
          <mesh key={idx} position={[x, h / 2 - 0.35, -0.85]}>
            <boxGeometry args={[0.12, h, 0.12]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.45}
            />
          </mesh>
        );
      })}

      {settings.showLabels && (
        <>
          <Html position={[-1.5, 0.85, 0.15]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-[9px] font-mono-tech text-cyan-200 whitespace-nowrap pointer-events-none">
              Time Domain ({params.mode})
            </div>
          </Html>
          <Html position={[0, 0.95, -0.85]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-sky-500/40 text-[9px] font-mono-tech text-sky-200 whitespace-nowrap pointer-events-none">
              3D FFT Spectrum
            </div>
          </Html>
        </>
      )}
    </group>
  );
}
