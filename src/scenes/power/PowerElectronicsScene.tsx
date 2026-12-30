"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { PowerAnalysis, PowerParams } from "@/lib/simulators/powerElectronics";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";

export function PowerElectronicsScene({
  params,
  analysis,
  settings,
}: {
  params: PowerParams;
  analysis: PowerAnalysis;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      {/* Power Stage PCB */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[3.8, 0.12, 2.2]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.pcb.color} roughness={0.5} />
      </mesh>
      {/* MOSFET Power Switch */}
      <mesh position={[-1.0, 0.02, 0]} castShadow>
        <boxGeometry args={[0.5, 0.28, 0.5]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Power Inductor Toroid */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.32, 0.12, 14, 28]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Output Filter Capacitor */}
      <mesh position={[1.05, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.52, 20]} />
        <meshStandardMaterial color="#059669" metalness={0.35} roughness={0.3} />
      </mesh>

      <SimulationParticles
        count={36}
        bounds={[2.8, 0.06, 0.14]}
        velocity={[Math.max(0.4, analysis.iLoadA * 0.5), 0, 0]}
        color="#059669"
        size={0.026}
        center={[0, -0.08, 0]}
        paused={settings.paused}
        quality={settings.quality}
      />

      {settings.showLabels && (
        <Html position={[0, 0.72, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.topology} · Vout={analysis.voutV}V · η={analysis.efficiencyPct}%
          </div>
        </Html>
      )}
    </group>
  );
}
