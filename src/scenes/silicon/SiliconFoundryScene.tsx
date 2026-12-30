"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { FabParams, FabStepType, WaferLayer, WaferMaterial, WaferState } from "@/types/simulations";
import { MATERIAL_LIBRARY, SemiconductorMaterialId } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";
import { QUALITY_PROFILES } from "@/components/3d/GraphicsConfig";
import { getProceduralRoughnessMap } from "@/components/3d/ProceduralTextures";
import { CrystalLattice } from "@/components/3d/CrystalLattice";
import { FluidProcessShader } from "@/components/3d/FluidProcessShader";
import { VolumetricVapor } from "@/components/3d/VolumetricVapor";
import { ScientificGodRays } from "@/components/3d/ScientificGodRays";

function mapMaterial(mat: WaferMaterial): SemiconductorMaterialId {
  switch (mat) {
    case "p-silicon":
      return "silicon";
    case "metal-al":
      return "aluminium";
    default:
      return mat;
  }
}

interface PositionedLayer {
  layer: WaferLayer;
  h: number;
  y: number;
}

function computeWaferLayerPositions(layers: WaferLayer[], exploded: boolean): PositionedLayer[] {
  return layers.reduce<PositionedLayer[]>((acc, layer, idx) => {
    const h = Math.max(0.055, Math.min(0.26, layer.thicknessNm / 520));
    const prev = acc[acc.length - 1];
    const gap = exploded ? 0.14 : 0.008;
    const base = prev ? prev.y + prev.h / 2 + gap : -0.35;
    acc.push({ layer, h, y: base + h / 2 + (exploded && idx === 0 ? -0.05 : 0) });
    return acc;
  }, []);
}

interface SiliconFoundrySceneProps {
  wafer: WaferState;
  params: FabParams;
  activeAnimation: FabStepType | null;
  hiddenMaterials: WaferMaterial[];
  selectedLayerId: string | null;
  onSelectLayer: (layer: WaferLayer) => void;
  settings: Scene3DSettings;
}

export function SiliconFoundryScene({
  wafer,
  params,
  activeAnimation,
  hiddenMaterials,
  selectedLayerId,
  onSelectLayer,
  settings,
}: SiliconFoundrySceneProps) {
  const waferGroupRef = useRef<THREE.Group | null>(null);
  const maskRef = useRef<THREE.Group | null>(null);
  const q = QUALITY_PROFILES[settings.quality];

  const siliconRoughnessMap = useMemo(
    () => (settings.quality !== "LOW" ? getProceduralRoughnessMap("silicon-wafer") : null),
    [settings.quality]
  );
  const metalRoughnessMap = useMemo(
    () => (settings.quality !== "LOW" ? getProceduralRoughnessMap("brushed-metal") : null),
    [settings.quality]
  );

  const visibleLayers = useMemo(
    () => wafer.layers.filter((l) => !hiddenMaterials.includes(l.material)),
    [wafer.layers, hiddenMaterials]
  );

  const positioned = useMemo(
    () => computeWaferLayerPositions(visibleLayers, settings.exploded),
    [visibleLayers, settings.exploded]
  );

  const topY = positioned.length > 0 ? positioned[positioned.length - 1].y + 0.12 : 0.1;

  useFrame((state, delta) => {
    if (settings.paused) return;
    if (waferGroupRef.current && activeAnimation === "coat-photoresist") {
      waferGroupRef.current.rotation.y += delta * 4.5;
    }
    if (maskRef.current && activeAnimation === "photolithography") {
      maskRef.current.position.y = topY + 0.52 + Math.sin(state.clock.elapsedTime * 3) * 0.04;
    }
  });

  const radius = 1.65;
  const fluidMode =
    activeAnimation === "wafer-clean"
      ? "clean"
      : activeAnimation === "coat-photoresist"
      ? "spin-coat"
      : activeAnimation === "etch"
      ? "etch"
      : "thermal";

  return (
    <group>
      <group ref={waferGroupRef}>
        {/* Circular Silicon Wafer Bevel & Orientation Notch */}
        <mesh position={[0, -0.35, 0]} receiveShadow>
          <cylinderGeometry args={[radius + 0.04, radius + 0.06, 0.06, 64]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.32, radius + 0.02]}>
          <boxGeometry args={[0.16, 0.05, 0.08]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.6} />
        </mesh>

        {/* Material Layers */}
        {positioned.map(({ layer, h, y }, layerIdx) => {
          const matId = mapMaterial(layer.material);
          const matSpec = MATERIAL_LIBRARY[matId];
          const isSelected = selectedLayerId === layer.id;
          const isSubstrate = layerIdx === 0 && layer.material === "p-silicon";
          const isMetal = matId === "aluminium" || matId === "copper" || matId === "gold";

          if (isSubstrate) {
            return (
              <group key={layer.id} position={[0, y, 0]}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectLayer(layer);
                  }}
                  castShadow
                  receiveShadow
                >
                  <cylinderGeometry
                    args={[
                      radius,
                      radius,
                      h,
                      64,
                      1,
                      false,
                      0,
                      settings.sectionView ? Math.PI : Math.PI * 2,
                    ]}
                  />
                  <meshPhysicalMaterial
                    color={matSpec.color}
                    metalness={matSpec.metalness}
                    roughness={matSpec.roughness}
                    roughnessMap={siliconRoughnessMap}
                    clearcoat={matSpec.clearcoat ?? 0}
                    clearcoatRoughness={matSpec.clearcoatRoughness ?? 0.2}
                    envMapIntensity={matSpec.envMapIntensity ?? 1}
                    emissive={isSelected ? "#22d3ee" : "#000000"}
                    emissiveIntensity={isSelected ? 0.35 : 0}
                    side={THREE.DoubleSide}
                  />
                </mesh>
                {settings.showLabels && (
                  <Html position={[radius + 0.15, 0, 0]} center distanceFactor={6}>
                    <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-cyan-500/40 text-[9px] font-mono-tech text-cyan-200 whitespace-nowrap pointer-events-none">
                      Si (100) · {layer.thicknessNm}nm
                    </div>
                  </Html>
                )}
              </group>
            );
          }

          return (
            <group key={layer.id} position={[0, y, 0]}>
              {layer.patternMask.map((present, colIdx) => {
                if (!present) return null;
                const x = (colIdx - 7.5) * 0.19;
                const maxChord = Math.sqrt(Math.max(0.04, radius * radius - x * x)) * 1.9;
                const depth = settings.sectionView ? maxChord * 0.5 : maxChord;
                const zOffset = settings.sectionView ? -depth / 2 : 0;

                return (
                  <mesh
                    key={colIdx}
                    position={[x, 0, zOffset]}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectLayer(layer);
                    }}
                    castShadow
                    receiveShadow
                  >
                    <boxGeometry args={[0.18, h, depth]} />
                    <meshPhysicalMaterial
                      color={matSpec.color}
                      metalness={matSpec.metalness}
                      roughness={matSpec.roughness}
                      roughnessMap={isMetal ? metalRoughnessMap : null}
                      clearcoat={matSpec.clearcoat ?? 0}
                      clearcoatRoughness={matSpec.clearcoatRoughness ?? 0.2}
                      envMapIntensity={matSpec.envMapIntensity ?? 1}
                      transparent={matSpec.transparent}
                      opacity={matSpec.opacity ?? 1}
                      emissive={isSelected ? "#22d3ee" : matSpec.emissive ?? "#000000"}
                      emissiveIntensity={isSelected ? 0.45 : matSpec.emissiveIntensity ?? 0}
                    />
                  </mesh>
                );
              })}

              {settings.showLabels && (
                <Html position={[-radius - 0.15, 0, 0]} center distanceFactor={6}>
                  <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[9px] font-mono-tech text-slate-200 whitespace-nowrap pointer-events-none">
                    {layer.material.toUpperCase()} · {layer.thicknessNm}nm
                  </div>
                </Html>
              )}
            </group>
          );
        })}
      </group>

      {/* Multiscale Silicon Crystal Lattice (visible in MICRO inspection preset) */}
      <CrystalLattice
        position={[0, topY + 0.08, 0.35]}
        scale={0.18}
        dopantType={wafer.hasSourceDrainDoping ? params.dopantType : "none"}
        visible={settings.preset === "micro"}
      />

      {/* Fluid / Spin-Coat / Etchant / Thermal Process Shader */}
      <FluidProcessShader
        mode={fluidMode}
        radius={radius}
        position={[0, topY + 0.01, 0]}
        active={
          q.enableFluids &&
          (activeAnimation === "wafer-clean" ||
            activeAnimation === "coat-photoresist" ||
            activeAnimation === "etch" ||
            activeAnimation === "thermal-oxidation")
        }
        paused={settings.paused}
      />

      {/* Volumetric Process Vapor (HIGH quality only) */}
      <VolumetricVapor
        color={
          activeAnimation === "thermal-oxidation"
            ? "#f97316"
            : activeAnimation === "etch"
            ? "#f43f5e"
            : "#38bdf8"
        }
        enabled={
          q.enableVolumetrics &&
          (activeAnimation === "thermal-oxidation" ||
            activeAnimation === "etch" ||
            activeAnimation === "deposit-poly" ||
            activeAnimation === "deposit-nitride")
        }
        paused={settings.paused}
      />

      {/* Photolithography Physical Photomask & UV God Rays */}
      {activeAnimation === "photolithography" && (
        <>
          <group ref={maskRef} position={[0, topY + 0.52, 0]}>
            <mesh>
              <boxGeometry args={[3.1, 0.04, 2.6]} />
              <meshStandardMaterial color="#0ea5e9" transparent opacity={0.28} />
            </mesh>
            {Array.from({ length: 16 }).map((_, idx) => {
              const x = (idx - 7.5) * 0.19;
              const isGate = params.maskPattern === "gate-center" && idx >= 6 && idx <= 9;
              const isSd =
                params.maskPattern === "source-drain" &&
                ((idx >= 1 && idx <= 4) || (idx >= 11 && idx <= 14));
              if (isGate || isSd) return null;
              return (
                <mesh key={idx} position={[x, -0.025, 0]}>
                  <boxGeometry args={[0.17, 0.015, 2.4]} />
                  <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
                </mesh>
              );
            })}
          </group>
          <ScientificGodRays
            active={q.enableGodRays}
            color="#a855f7"
            origin={[0, topY + 0.45, 0]}
            topRadius={0.35}
            bottomRadius={1.45}
            height={0.95}
            paused={settings.paused}
          />
        </>
      )}

      {/* GPU-Efficient Particle Streams */}
      <SimulationParticles
        count={90}
        bounds={[2.6, 1.1, 2.0]}
        velocity={[0, -2.4, 0]}
        color={params.dopantType === "n" ? "#10b981" : "#f97316"}
        size={0.024}
        center={[0, topY + 0.55, 0]}
        paused={settings.paused}
        active={activeAnimation === "doping"}
        quality={settings.quality}
      />

      <SimulationParticles
        count={80}
        bounds={[2.8, 0.8, 2.2]}
        velocity={[0.9, -1.6, 0.4]}
        color="#38bdf8"
        size={0.02}
        center={[0, topY + 0.4, 0]}
        paused={settings.paused}
        active={activeAnimation === "wafer-clean"}
        quality={settings.quality}
      />

      <SimulationParticles
        count={70}
        bounds={[2.4, 0.9, 1.8]}
        velocity={[0, -2.1, 0]}
        color="#f43f5e"
        size={0.022}
        center={[0, topY + 0.4, 0]}
        paused={settings.paused}
        active={activeAnimation === "etch"}
        quality={settings.quality}
      />
    </group>
  );
}
