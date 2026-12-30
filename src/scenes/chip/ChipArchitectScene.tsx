"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { CHIP_BLOCK_CATALOG, PlacedChipBlock } from "@/lib/simulators/chipArchitect";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

interface ChipArchitectSceneProps {
  blocks: PlacedChipBlock[];
  nodeNm: number;
  selectedBlockId: string | null;
  onSelectBlock: (blk: PlacedChipBlock) => void;
  settings: Scene3DSettings;
}

export function ChipArchitectScene({
  blocks,
  nodeNm,
  selectedBlockId,
  onSelectBlock,
  settings,
}: ChipArchitectSceneProps) {
  const explode = settings.exploded ? 0.35 : 0;

  return (
    <group>
      {/* Package Substrate */}
      <mesh position={[0, -0.28, 0]} receiveShadow>
        <boxGeometry args={[3.5, 0.16, 3.5]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.pcb.color} roughness={0.6} />
      </mesh>

      {/* Silicon Interposer */}
      <mesh position={[0, -0.12 + explode * 0.3, 0]} receiveShadow>
        <boxGeometry args={[3.0, 0.1, 3.0]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.silicon.color} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* NoC Interconnect Bus Crossbars */}
      <mesh position={[0, -0.04 + explode * 0.6, 0]}>
        <boxGeometry args={[2.7, 0.03, 0.12]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.88} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.04 + explode * 0.6, 0]}>
        <boxGeometry args={[0.12, 0.03, 2.7]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.88} roughness={0.2} />
      </mesh>

      {/* Functional IP Blocks */}
      {blocks.map((b) => {
        const spec = CHIP_BLOCK_CATALOG[b.type];
        const px = (b.x - 1.5) * 0.68;
        const pz = (b.y - 1.5) * 0.68;
        const h = 0.14 + Math.min(0.24, spec.throughputGops / 900);
        const isSel = selectedBlockId === b.id;

        return (
          <group
            key={b.id}
            position={[px, h / 2 - 0.02 + explode * 0.9, pz]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectBlock(b);
            }}
          >
            <mesh castShadow>
              <boxGeometry args={[0.56, h, 0.56]} />
              <meshStandardMaterial
                color={spec.color}
                metalness={0.45}
                roughness={0.28}
                emissive={isSel ? "#ffffff" : spec.color}
                emissiveIntensity={isSel ? 0.45 : 0.12}
              />
            </mesh>
            {settings.showLabels && (
              <Html position={[0, h / 2 + 0.14, 0]} center distanceFactor={6}>
                <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[8px] font-mono-tech text-white whitespace-nowrap pointer-events-none">
                  {b.label}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Translucent Heat Spreader Lid (lifts in Exploded Mode) */}
      <mesh position={[0, 0.32 + explode * 1.8, 0]}>
        <boxGeometry args={[3.2, 0.05, 3.2]} />
        <meshStandardMaterial
          color={MATERIAL_LIBRARY.aluminium.color}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={settings.exploded ? 0.35 : 0.18}
        />
      </mesh>

      {settings.showLabels && (
        <Html position={[0, 0.52 + explode * 1.8, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-[9px] font-mono-tech text-cyan-200 whitespace-nowrap pointer-events-none">
            SoC Package · {nodeNm}nm
          </div>
        </Html>
      )}
    </group>
  );
}
