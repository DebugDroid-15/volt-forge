"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FluidProcessShaderProps {
  mode: "clean" | "spin-coat" | "etch" | "thermal";
  radius?: number;
  position?: [number, number, number];
  speed?: number;
  active: boolean;
  paused?: boolean;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uMode;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = length(uv - 0.5) * 2.0;
    if (uMode < 0.5) {
      // Wafer clean concentric rinse ripple
      pos.z += sin(dist * 24.0 - uTime * 8.0) * 0.014 * (1.0 - dist * 0.5);
    } else if (uMode < 1.5) {
      // Spin-coat radial wave
      float angle = atan(uv.y - 0.5, uv.x - 0.5);
      pos.z += sin(angle * 4.0 + dist * 14.0 - uTime * 10.0) * 0.012;
    } else {
      // Etchant / thermal convection ripple
      pos.z += sin(uv.x * 16.0 + uTime * 4.0) * cos(uv.y * 16.0 - uTime * 3.5) * 0.01;
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uMode;
  uniform vec3 uColor;

  void main() {
    float dist = length(vUv - 0.5) * 2.0;
    if (dist > 1.0) discard;
    float ripple = sin(dist * 28.0 - uTime * 7.0) * 0.5 + 0.5;
    float alpha = (0.28 + 0.25 * ripple) * smoothstep(1.0, 0.72, dist);
    gl_FragColor = vec4(uColor + ripple * 0.18, alpha);
  }
`;

export function FluidProcessShader({
  mode,
  radius = 1.64,
  position = [0, 0.02, 0],
  speed = 1,
  active,
  paused = false,
}: FluidProcessShaderProps) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(() => {
    const modeNum = mode === "clean" ? 0 : mode === "spin-coat" ? 1 : 2;
    const colorHex =
      mode === "clean"
        ? "#38bdf8"
        : mode === "spin-coat"
        ? "#ec4899"
        : mode === "etch"
        ? "#f43f5e"
        : "#f97316";
    return {
      uTime: { value: 0 },
      uMode: { value: modeNum },
      uColor: { value: new THREE.Color(colorHex) },
    };
  }, [mode]);

  useFrame((_, delta) => {
    if (!matRef.current || !active || paused) return;
    matRef.current.uniforms.uTime.value += delta * speed;
  });

  if (!active) return null;

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius, 48]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
