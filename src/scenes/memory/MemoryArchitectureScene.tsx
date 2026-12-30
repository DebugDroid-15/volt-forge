"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { MemoryCell, MemoryType } from "@/lib/simulators/memoryArchitecture";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

interface MemoryArchitectureSceneProps {
  memType: MemoryType;
  cells: MemoryCell[];
  selectedCell: { row: number; col: number };
  onToggleCell: (row: number, col: number) => void;
  settings: Scene3DSettings;
}

export function MemoryArchitectureScene({
  memType,
  cells,
  selectedCell,
  onToggleCell,
  settings,
}: MemoryArchitectureSceneProps) {
  const explodeY = settings.exploded ? 0.25 : 0;

  return (
    <group>
      {/* Array Substrate */}
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.14, 3.4]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Wordlines (Rows) */}
      {[0, 1, 2, 3].map((r) => {
        const active = selectedCell.row === r;
        const z = (r - 1.5) * 0.72;
        return (
          <mesh key={`wl-${r}`} position={[0, -0.14 + explodeY * 0.5, z]}>
            <boxGeometry args={[3.1, 0.03, 0.05]} />
            <meshStandardMaterial
              color={active ? "#22d3ee" : MATERIAL_LIBRARY.polysilicon.color}
              emissive={active ? "#06b6d4" : "#000000"}
              emissiveIntensity={0.7}
            />
          </mesh>
        );
      })}

      {/* Bitlines (Cols) */}
      {[0, 1, 2, 3].map((c) => {
        const active = selectedCell.col === c;
        const x = (c - 1.5) * 0.72;
        return (
          <mesh key={`bl-${c}`} position={[x, 0.34 + explodeY * 1.4, 0]}>
            <boxGeometry args={[0.05, 0.03, 3.1]} />
            <meshStandardMaterial
              color={active ? "#10b981" : MATERIAL_LIBRARY.copper.color}
              emissive={active ? "#059669" : "#000000"}
              emissiveIntensity={0.7}
            />
          </mesh>
        );
      })}

      {/* 4x4 3D Bit-Cells */}
      {cells.map((cell) => {
        const x = (cell.col - 1.5) * 0.72;
        const z = (cell.row - 1.5) * 0.72;
        const isSel = selectedCell.row === cell.row && selectedCell.col === cell.col;
        const chargeH = Math.max(0.06, (cell.chargePct / 100) * 0.34);

        return (
          <group
            key={`${cell.row}-${cell.col}`}
            position={[x, 0.02 + explodeY * 0.9, z]}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCell(cell.row, cell.col);
            }}
          >
            {memType === "DRAM_1T1C" ? (
              <>
                {/* Storage Capacitor Cylinder */}
                <mesh position={[0, chargeH / 2 - 0.12, 0]} castShadow>
                  <cylinderGeometry args={[0.14, 0.14, chargeH, 16]} />
                  <meshStandardMaterial
                    color={cell.value === 1 ? "#22d3ee" : "#334155"}
                    emissive={isSel ? "#22d3ee" : cell.value === 1 ? "#0284c7" : "#000000"}
                    emissiveIntensity={isSel ? 0.8 : 0.35}
                  />
                </mesh>
              </>
            ) : (
              /* 6T SRAM Cross-Coupled Latch Block */
              <mesh position={[0, 0.02, 0]} castShadow>
                <boxGeometry args={[0.38, 0.22, 0.38]} />
                <meshStandardMaterial
                  color={cell.value === 1 ? "#10b981" : "#334155"}
                  emissive={isSel ? "#22d3ee" : cell.value === 1 ? "#059669" : "#000000"}
                  emissiveIntensity={isSel ? 0.7 : 0.25}
                />
              </mesh>
            )}

            {settings.showLabels && (
              <Html position={[0, 0.28, 0]} center distanceFactor={6}>
                <div className="px-1 rounded bg-slate-950/90 text-[9px] font-mono-tech text-white pointer-events-none">
                  {cell.value}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}
