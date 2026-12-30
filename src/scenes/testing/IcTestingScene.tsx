"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { IcTestingAnalysis } from "@/lib/simulators/icTesting";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function IcTestingScene({
  analysis,
  selectedDieId,
  onSelectDie,
  settings,
}: {
  analysis: IcTestingAnalysis;
  selectedDieId: number | null;
  onSelectDie: (id: number) => void;
  settings: Scene3DSettings;
}) {
  return (
    <group>
      {/* Wafer Chuck */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <cylinderGeometry args={[2.1, 2.2, 0.14, 48]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* 4x4 Probed Dies */}
      {analysis.dies.map((die) => {
        const x = (die.col - 1.5) * 0.68;
        const z = (die.row - 1.5) * 0.68;
        const color =
          die.bin === "PASS" ? "#10b981" : die.bin === "SPEED_BIN" ? "#f59e0b" : "#e11d48";
        const isSel = selectedDieId === die.id;
        return (
          <mesh
            key={die.id}
            position={[x, -0.1, z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectDie(die.id);
            }}
            castShadow
          >
            <boxGeometry args={[0.56, isSel ? 0.18 : 0.1, 0.56]} />
            <meshStandardMaterial color={color} metalness={0.35} roughness={0.3} />
          </mesh>
        );
      })}

      {/* Probe Card Ring */}
      <mesh position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.25, 0.05, 12, 32]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.gold.color} metalness={0.92} roughness={0.18} />
      </mesh>

      {settings.showLabels && (
        <Html position={[0, 0.72, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            Yield {analysis.yieldPct}% · MTTF {analysis.emMttfHours.toLocaleString()} hrs
          </div>
        </Html>
      )}
    </group>
  );
}
