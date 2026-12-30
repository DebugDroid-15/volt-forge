"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GraphicsQuality, QUALITY_PROFILES } from "./GraphicsConfig";

interface SimulationParticlesProps {
  count: number;
  bounds: [number, number, number];
  velocity: [number, number, number];
  color: string;
  size?: number;
  center?: [number, number, number];
  paused?: boolean;
  active?: boolean;
  quality?: GraphicsQuality;
}

/**
 * GPU-efficient InstancedMesh particle system that scales count by GraphicsQuality.
 */
export function SimulationParticles({
  count,
  bounds,
  velocity,
  color,
  size = 0.025,
  center = [0, 0, 0],
  paused = false,
  active = true,
  quality = "MEDIUM",
}: SimulationParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const scaledCount = Math.max(0, Math.round(count * QUALITY_PROFILES[quality].particleScale));

  const offsets = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < scaledCount; i++) {
      const fx = Math.sin(i * 12.9898) * 43758.5453;
      const fy = Math.sin(i * 78.233) * 19341.123;
      const fz = Math.sin(i * 45.164) * 28491.771;
      arr.push([
        (fx - Math.floor(fx) - 0.5) * bounds[0],
        (fy - Math.floor(fy) - 0.5) * bounds[1],
        (fz - Math.floor(fz) - 0.5) * bounds[2],
      ]);
    }
    return arr;
  }, [scaledCount, bounds]);

  const timeRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current || !active || scaledCount === 0) return;
    if (!paused) {
      timeRef.current += delta;
    }
    const t = timeRef.current;

    for (let i = 0; i < scaledCount; i++) {
      const [ox, oy, oz] = offsets[i];
      const wrap = (val: number, span: number) => {
        if (span <= 0.001) return 0;
        const half = span / 2;
        return ((((val + half) % span) + span) % span) - half;
      };

      const x = center[0] + wrap(ox + velocity[0] * t, bounds[0]);
      const y = center[1] + wrap(oy + velocity[1] * t, bounds[1]);
      const z = center[2] + wrap(oz + velocity[2] * t, bounds[2]);

      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active || scaledCount <= 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, scaledCount]}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.85}
      />
    </instancedMesh>
  );
}
