"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { VlsiStageMetrics } from "@/lib/simulators/vlsiStudio";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

interface VlsiStudioSceneProps {
  metrics: VlsiStageMetrics;
  techNodeNm: number;
  isolatedLayer: "ALL" | "CELLS" | "M1" | "M2" | "M3";
  settings: Scene3DSettings;
}

export function VlsiStudioScene({
  metrics,
  techNodeNm,
  isolatedLayer,
  settings,
}: VlsiStudioSceneProps) {
  const explode = settings.exploded ? 0.28 : 0;
  const showCells = isolatedLayer === "ALL" || isolatedLayer === "CELLS";
  const showM1 = isolatedLayer === "ALL" || isolatedLayer === "M1";
  const showM2 = isolatedLayer === "ALL" || isolatedLayer === "M2";
  const showM3 = isolatedLayer === "ALL" || isolatedLayer === "M3";
  const hasTimingWarn = metrics.warnings.length > 0;

  return (
    <group>
      {/* Silicon Die Base */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.16, 2.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Gold I/O Pad Ring */}
      {[-1.55, 1.55].map((x) =>
        [-1.0, -0.5, 0, 0.5, 1.0].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.14, z]}>
            <boxGeometry args={[0.16, 0.06, 0.22]} />
            <meshStandardMaterial color={MATERIAL_LIBRARY.gold.color} metalness={0.92} roughness={0.16} />
          </mesh>
        ))
      )}

      {/* Standard Cell & Register Regions */}
      {showCells && (
        <group position={[0, -0.05 + explode * 0.2, 0]}>
          {/* Combinational Standard Cells */}
          <mesh position={[-0.45, 0, 0]} castShadow>
            <boxGeometry args={[1.6, 0.14, 1.8]} />
            <meshStandardMaterial color="#0891b2" metalness={0.4} roughness={0.35} />
          </mesh>
          {/* Flip-Flop Register Bank */}
          {metrics.flipFlopCount > 0 && (
            <mesh position={[0.85, 0.02, 0]} castShadow>
              <boxGeometry args={[0.75, 0.18, 1.75]} />
              <meshStandardMaterial color="#8b5cf6" metalness={0.45} roughness={0.3} />
            </mesh>
          )}
        </group>
      )}

      {/* Metal 1 Local Routing + Vias */}
      {showM1 && (
        <group position={[0, 0.12 + explode * 0.8, 0]}>
          {[-0.6, -0.2, 0.2, 0.6].map((z, idx) => (
            <group key={idx}>
              <mesh position={[0, 0, z]}>
                <boxGeometry args={[2.5, 0.03, 0.06]} />
                <meshStandardMaterial
                  color={hasTimingWarn && idx === 1 ? "#f43f5e" : MATERIAL_LIBRARY.copper.color}
                  emissive={hasTimingWarn && idx === 1 ? "#e11d48" : "#000000"}
                  emissiveIntensity={0.6}
                  metalness={0.88}
                  roughness={0.2}
                />
              </mesh>
              <mesh position={[-0.5, -0.06, z]}>
                <cylinderGeometry args={[0.025, 0.025, 0.12, 8]} />
                <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Metal 2 Orthogonal Routing */}
      {showM2 && (
        <group position={[0, 0.24 + explode * 1.4, 0]}>
          {[-0.8, -0.25, 0.3, 0.85].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0]}>
              <boxGeometry args={[0.07, 0.03, 2.1]} />
              <meshStandardMaterial color="#38bdf8" metalness={0.85} roughness={0.22} />
            </mesh>
          ))}
        </group>
      )}

      {/* Metal 3 Clock Tree & Power Grid */}
      {showM3 && (
        <group position={[0, 0.38 + explode * 2.0, 0]}>
          <mesh position={[0, 0, -0.9]}>
            <boxGeometry args={[2.8, 0.04, 0.12]} />
            <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.9]}>
            <boxGeometry args={[2.8, 0.04, 0.12]} />
            <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}

      {settings.showLabels && (
        <Html position={[0, 0.6 + explode * 2.0, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-[9px] font-mono-tech text-cyan-200 whitespace-nowrap pointer-events-none">
            {metrics.moduleName} · {techNodeNm}nm · {metrics.gateCount}G
          </div>
        </Html>
      )}
    </group>
  );
}
