"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ScientificGodRaysProps {
  active: boolean;
  color: string;
  origin?: [number, number, number];
  topRadius?: number;
  bottomRadius?: number;
  height?: number;
  paused?: boolean;
}

/**
 * Scientifically grounded volumetric light cones for UV photolithography,
 * laser wafer inspection, and optical microscope illumination.
 */
export function ScientificGodRays({
  active,
  color,
  origin = [0, 1.1, 0],
  topRadius = 0.18,
  bottomRadius = 1.25,
  height = 1.5,
  paused = false,
}: ScientificGodRaysProps) {
  const outerRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (!outerRef.current || !active || paused) return;
    const mat = outerRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.11 + Math.sin(state.clock.elapsedTime * 3.5) * 0.03;
  });

  if (!active) return null;

  return (
    <group position={origin}>
      {/* Core Beam */}
      <mesh>
        <cylinderGeometry args={[topRadius * 0.5, bottomRadius * 0.65, height, 32, 1, true]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.18}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Outer Scattering Cone */}
      <mesh ref={outerRef}>
        <cylinderGeometry args={[topRadius, bottomRadius, height, 32, 1, true]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.12}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
