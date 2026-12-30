"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { PhotonicsAnalysis, PhotonicsParams } from "@/lib/simulators/photonicsOpto";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";

export function PhotonicsOptoScene({
  params,
  analysis,
  settings,
}: {
  params: PhotonicsParams;
  analysis: PhotonicsAnalysis;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      {/* Optical Bench Substrate */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[3.8, 0.14, 1.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Emitter Die */}
      <mesh position={[-1.3, 0, 0]} castShadow>
        <boxGeometry args={[0.55, 0.36, 0.6]} />
        <meshStandardMaterial
          color={analysis.emissionColorHex}
          emissive={analysis.emissionColorHex}
          emissiveIntensity={params.driveCurrentMa > 5 ? 0.55 : 0.08}
        />
      </mesh>

      {/* Optical Waveguide Core & Cladding */}
      <mesh position={[0.4, 0, 0]}>
        <boxGeometry args={[2.6, 0.22, 0.34]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          transparent
          opacity={0.45}
          clearcoat={0.9}
          roughness={0.08}
        />
      </mesh>

      {/* Photon Beam Particles */}
      <SimulationParticles
        count={40}
        bounds={[2.5, 0.12, 0.14]}
        velocity={[Math.max(0.5, params.driveCurrentMa * 0.08), 0, 0]}
        color={analysis.emissionColorHex}
        size={0.028}
        center={[0.4, 0, 0]}
        paused={settings.paused}
        active={params.driveCurrentMa > 2}
        quality={settings.quality}
      />

      {settings.showLabels && (
        <Html position={[0, 0.6, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.device} · λ={analysis.wavelengthNm}nm · {analysis.opticalPowerMw}mW
          </div>
        </Html>
      )}
    </group>
  );
}
