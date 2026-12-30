"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { MosfetParams, MosfetResult } from "@/types/simulations";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";
import { CrystalLattice } from "@/components/3d/CrystalLattice";
import { ScientificGodRays } from "@/components/3d/ScientificGodRays";
import { QUALITY_PROFILES } from "@/components/3d/GraphicsConfig";

interface DevicePhysicsSceneProps {
  mode: "MOSFET" | "DIODE";
  mosfet: MosfetParams;
  result: MosfetResult;
  diodeVoltage: number;
  selectedPart: string | null;
  onSelectPart: (name: string) => void;
  settings: Scene3DSettings;
}

export function DevicePhysicsScene({
  mode,
  mosfet,
  result,
  diodeVoltage,
  selectedPart,
  onSelectPart,
  settings,
}: DevicePhysicsSceneProps) {
  const explodeOffset = settings.exploded ? 0.35 : 0;
  const depthZ = settings.sectionView ? 0.9 : 1.7;
  const zShift = settings.sectionView ? -0.45 : 0;
  const q = QUALITY_PROFILES[settings.quality];

  if (mode === "DIODE") {
    const depWidth = Math.max(0.14, Math.min(0.85, 0.42 - diodeVoltage * 0.16));
    const isForward = diodeVoltage > 0.55;
    const carrierSpeed = isForward ? Math.min(2.6, (diodeVoltage - 0.4) * 2.2) : 0.08;

    return (
      <group>
        <mesh
          position={[-0.85 - explodeOffset * 0.4, 0, zShift]}
          onClick={() => onSelectPart("P-Type Anode Region")}
          castShadow
        >
          <boxGeometry args={[1.3, 0.75, depthZ]} />
          <meshStandardMaterial
            color={MATERIAL_LIBRARY["p-well"].color}
            metalness={0.42}
            roughness={0.3}
            emissive={selectedPart === "P-Type Anode Region" ? "#f97316" : "#000000"}
            emissiveIntensity={0.3}
          />
        </mesh>

        <mesh position={[0, 0, zShift]} onClick={() => onSelectPart("Depletion Region")}>
          <boxGeometry args={[depWidth, 0.76, depthZ + 0.02]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            transparent
            opacity={0.38}
            clearcoat={0.7}
            emissive="#0284c7"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh
          position={[0.85 + explodeOffset * 0.4, 0, zShift]}
          onClick={() => onSelectPart("N-Type Cathode Region")}
          castShadow
        >
          <boxGeometry args={[1.3, 0.75, depthZ]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY["n-well"].color} metalness={0.42} roughness={0.3} />
        </mesh>

        <mesh position={[-1.58 - explodeOffset * 0.7, 0, zShift]}>
          <boxGeometry args={[0.16, 0.78, depthZ]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.94} roughness={0.15} />
        </mesh>
        <mesh position={[1.58 + explodeOffset * 0.7, 0, zShift]}>
          <boxGeometry args={[0.16, 0.78, depthZ]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.94} roughness={0.15} />
        </mesh>

        <SimulationParticles
          count={isForward ? 55 : 10}
          bounds={[2.6, 0.55, depthZ * 0.8]}
          velocity={[carrierSpeed, 0, 0]}
          color="#22d3ee"
          size={0.024}
          center={[0, 0, zShift]}
          paused={settings.paused}
          quality={settings.quality}
        />

        {settings.showLabels && (
          <>
            <Html position={[-0.9, 0.55, 0]} center distanceFactor={6}>
              <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-orange-500/40 text-[9px] font-mono-tech text-orange-200 pointer-events-none">
                P-Anode
              </div>
            </Html>
            <Html position={[0, 0.55, 0]} center distanceFactor={6}>
              <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-[9px] font-mono-tech text-cyan-200 whitespace-nowrap pointer-events-none">
                Depletion ({depWidth.toFixed(2)}µm)
              </div>
            </Html>
            <Html position={[0.9, 0.55, 0]} center distanceFactor={6}>
              <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-emerald-500/40 text-[9px] font-mono-tech text-emerald-200 pointer-events-none">
                N-Cathode
              </div>
            </Html>
          </>
        )}
      </group>
    );
  }

  const isNmos = mosfet.type === "NMOS";
  const wellMat = isNmos ? MATERIAL_LIBRARY["n-well"] : MATERIAL_LIBRARY["p-well"];
  const channelColor = isNmos ? "#22d3ee" : "#f472b6";
  const channelHeight = Math.max(0.025, result.channelStrength * 0.18);
  const driftSpeed = Math.min(3.5, Math.max(0, result.idMa * 0.25));
  const toxH = 0.04 + mosfet.oxideThicknessNm * 0.006;

  return (
    <group>
      {/* Silicon Body */}
      <mesh
        position={[0, -0.45, zShift]}
        onClick={() => onSelectPart(`${isNmos ? "P-Type" : "N-Type"} Silicon Body`)}
        receiveShadow
      >
        <boxGeometry args={[3.2, 0.65, depthZ]} />
        <meshPhysicalMaterial
          color={MATERIAL_LIBRARY.silicon.color}
          metalness={MATERIAL_LIBRARY.silicon.metalness}
          roughness={MATERIAL_LIBRARY.silicon.roughness}
          clearcoat={0.5}
        />
      </mesh>

      {/* Body Contact */}
      <mesh position={[0, -0.82 - explodeOffset * 0.3, zShift]}>
        <boxGeometry args={[1.4, 0.08, depthZ * 0.8]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Source Well & Terminal */}
      <mesh
        position={[-1.08, -0.22 + explodeOffset * 0.2, zShift]}
        onClick={() => onSelectPart("Source Region")}
        castShadow
      >
        <boxGeometry args={[0.85, 0.26, depthZ]} />
        <meshStandardMaterial color={wellMat.color} metalness={0.45} roughness={0.28} />
      </mesh>
      <mesh position={[-1.15, 0.02 + explodeOffset * 0.7, zShift]}>
        <boxGeometry args={[0.35, 0.22, 0.35]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.94} roughness={0.15} />
      </mesh>

      {/* Drain Well & Terminal */}
      <mesh
        position={[1.08, -0.22 + explodeOffset * 0.2, zShift]}
        onClick={() => onSelectPart("Drain Region")}
        castShadow
      >
        <boxGeometry args={[0.85, 0.26, depthZ]} />
        <meshStandardMaterial color={wellMat.color} metalness={0.45} roughness={0.28} />
      </mesh>
      <mesh position={[1.15, 0.02 + explodeOffset * 0.7, zShift]}>
        <boxGeometry args={[0.35, 0.22, 0.35]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.94} roughness={0.15} />
      </mesh>

      {/* Dynamic Inversion Channel */}
      {result.channelStrength > 0.02 && (
        <group position={[0, -0.14 + explodeOffset * 0.35, zShift]}>
          <mesh position={[-0.32, 0, 0]}>
            <boxGeometry args={[0.7, channelHeight, depthZ * 0.94]} />
            <meshStandardMaterial color={channelColor} emissive={channelColor} emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[0.32, 0, 0]}>
            <boxGeometry
              args={[0.7, Math.max(0.015, channelHeight * (1 - result.pinchOffFactor * 0.65)), depthZ * 0.94]}
            />
            <meshStandardMaterial color={channelColor} emissive={channelColor} emissiveIntensity={0.45} />
          </mesh>
        </group>
      )}

      {/* Carrier Drift Particles */}
      <SimulationParticles
        count={result.channelStrength > 0.05 ? 48 : 0}
        bounds={[1.4, channelHeight, depthZ * 0.8]}
        velocity={[driftSpeed, 0, 0]}
        color={channelColor}
        size={0.02}
        center={[0, -0.14 + explodeOffset * 0.35, zShift]}
        paused={settings.paused}
        active={result.channelStrength > 0.05}
        quality={settings.quality}
      />

      {/* Gate Oxide (SiO2) */}
      <mesh
        position={[0, -0.04 + explodeOffset * 0.75, zShift]}
        onClick={() => onSelectPart(`Gate Oxide (${mosfet.oxideThicknessNm}nm SiO2)`)}
      >
        <boxGeometry args={[1.42, toxH, depthZ]} />
        <meshPhysicalMaterial
          color={MATERIAL_LIBRARY.sio2.color}
          transparent
          opacity={0.74}
          clearcoat={0.9}
          roughness={0.08}
        />
      </mesh>

      {/* Polysilicon Gate Electrode + Gold Gate Contact */}
      <mesh
        position={[0, 0.14 + explodeOffset * 1.15, zShift]}
        onClick={() => onSelectPart(`Polysilicon Gate (${mosfet.vgs.toFixed(1)}V)`)}
        castShadow
      >
        <boxGeometry args={[1.34, 0.24, depthZ * 0.98]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.polysilicon.color} metalness={0.52} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.34 + explodeOffset * 1.35, zShift]}>
        <boxGeometry args={[0.42, 0.14, 0.42]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.gold.color} metalness={0.96} roughness={0.14} />
      </mesh>

      {/* Multiscale Lattice & Optical Microscope Inspection Beam in MICRO preset */}
      <CrystalLattice
        position={[0, -0.12, 0]}
        scale={0.16}
        dopantType={isNmos ? "n" : "p"}
        visible={settings.preset === "micro"}
      />
      <ScientificGodRays
        active={q.enableGodRays && settings.preset === "micro"}
        color="#38bdf8"
        origin={[0, 0.75, 0]}
        topRadius={0.1}
        bottomRadius={0.75}
        height={0.9}
        paused={settings.paused}
      />

      {settings.showLabels && (
        <>
          <Html position={[-1.15, 0.32 + explodeOffset * 0.7, 0]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-emerald-500/40 text-[9px] font-mono-tech text-emerald-200 pointer-events-none">
              SOURCE
            </div>
          </Html>
          <Html position={[0, 0.58 + explodeOffset * 1.35, 0]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-amber-500/40 text-[9px] font-mono-tech text-amber-200 whitespace-nowrap pointer-events-none">
              GATE ({mosfet.vgs.toFixed(1)}V)
            </div>
          </Html>
          <Html position={[1.15, 0.32 + explodeOffset * 0.7, 0]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-emerald-500/40 text-[9px] font-mono-tech text-emerald-200 pointer-events-none">
              DRAIN ({mosfet.vds.toFixed(1)}V)
            </div>
          </Html>
        </>
      )}
    </group>
  );
}
