"use client";

import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type CameraPreset = "iso" | "top" | "side" | "micro";

const PRESET_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  iso: [3.4, 2.5, 3.6],
  top: [0.01, 4.6, 0.01],
  side: [4.2, 0.55, 0.01],
  micro: [1.5, 1.1, 1.6],
};

interface CameraControllerProps {
  preset: CameraPreset;
  presetVersion: number;
  target?: [number, number, number];
  autoRotate?: boolean;
}

export function CameraController({
  preset,
  presetVersion,
  target = [0, 0, 0],
  autoRotate = false,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...PRESET_POSITIONS[preset]));
  const desiredTarget = useRef(new THREE.Vector3(...target));
  const transitioning = useRef(false);

  useEffect(() => {
    const pos = PRESET_POSITIONS[preset];
    desiredPos.current.set(pos[0], pos[1], pos[2]);
    desiredTarget.current.set(target[0], target[1], target[2]);
    transitioning.current = true;
  }, [preset, presetVersion, target]);

  useFrame((_, delta) => {
    if (!transitioning.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 5.5);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (camera.position.distanceTo(desiredPos.current) < 0.03) {
      transitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={1.1}
      maxDistance={10}
      maxPolarAngle={Math.PI * 0.49}
      autoRotate={autoRotate}
      autoRotateSpeed={0.7}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}
