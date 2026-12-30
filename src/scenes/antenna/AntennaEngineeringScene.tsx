"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { AntennaAnalysis, AntennaParams } from "@/lib/simulators/antennaEngineering";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function AntennaEngineeringScene({
  params,
  analysis,
  settings,
}: {
  params: AntennaParams;
  analysis: AntennaAnalysis;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      {/* Ground / Mast Base */}
      <mesh position={[0, -0.45, 0]} receiveShadow>
        <cylinderGeometry args={[1.4, 1.5, 0.08, 32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.4} />
      </mesh>

      {params.type === "DIPOLE" && (
        <group>
          <mesh position={[0, 0.35, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 1.5 * params.lengthLambda * 2, 16]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Toroidal Radiation Pattern */}
          <mesh position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.75, 0.38, 16, 32]} />
            <meshStandardMaterial color="#0284c7" transparent opacity={0.22} wireframe />
          </mesh>
        </group>
      )}

      {params.type === "MONOPOLE" && (
        <group>
          <mesh position={[0, 0.15, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.7, 0.32, 16, 32]} />
            <meshStandardMaterial color="#0891b2" transparent opacity={0.22} wireframe />
          </mesh>
        </group>
      )}

      {params.type === "YAGI_UDA" && (
        <group>
          {/* Boom */}
          <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 2.4, 12]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Reflector + Driven + Directors */}
          {Array.from({ length: 2 + params.yagiDirectors }).map((_, idx) => {
            const x = -1.0 + idx * (2.0 / (1 + params.yagiDirectors));
            const len = idx === 0 ? 1.2 : idx === 1 ? 1.0 : 0.82;
            return (
              <mesh key={idx} position={[x, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, len, 10]} />
                <meshStandardMaterial color={idx === 1 ? "#0284c7" : MATERIAL_LIBRARY.copper.color} metalness={0.85} roughness={0.2} />
              </mesh>
            );
          })}
          {/* Forward Directional Lobe */}
          <mesh position={[1.15, 0.25, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.55, 1.4, 20]} />
            <meshStandardMaterial color="#0284c7" transparent opacity={0.2} wireframe />
          </mesh>
        </group>
      )}

      {params.type === "PATCH" && (
        <group>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[1.8, 0.12, 1.8]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.pcb.color} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <boxGeometry args={[1.0, 0.04, 0.85]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.65, 20, 16]} />
            <meshStandardMaterial color="#0284c7" transparent opacity={0.2} wireframe />
          </mesh>
        </group>
      )}

      {settings.showLabels && (
        <Html position={[0, 1.15, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            {params.type} · Gain {analysis.gainDbi} dBi · S11 {analysis.s11Db} dB
          </div>
        </Html>
      )}
    </group>
  );
}
