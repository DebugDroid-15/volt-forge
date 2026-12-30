"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { DigitalCommAnalysis, DigitalCommParams } from "@/lib/simulators/digitalComm";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function DigitalCommScene({
  params,
  analysis,
  settings,
}: {
  params: DigitalCommParams;
  analysis: DigitalCommAnalysis;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      {/* I-Q Reference Plane */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.2, 3.2]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.6} />
      </mesh>
      {/* I & Q Axes */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[3.0, 0.015, 0.02]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.02, 0.015, 3.0]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Received AWGN Constellation Symbols */}
      {analysis.constellation.map((pt, idx) => (
        <mesh key={idx} position={[pt.i * 1.15, 0.08, pt.q * 1.15]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#2563eb" emissive="#1d4ed8" emissiveIntensity={0.35} />
        </mesh>
      ))}

      {settings.showLabels && (
        <Html position={[0, 0.85, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.scheme} · Eb/N0={params.ebN0Db}dB · BER={analysis.theoreticalBer.toExponential(1)}
          </div>
        </Html>
      )}
    </group>
  );
}
