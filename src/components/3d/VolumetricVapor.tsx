"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VolumetricVaporProps {
  color?: string;
  position?: [number, number, number];
  scale?: [number, number, number];
  opacity?: number;
  enabled: boolean;
  paused?: boolean;
}

const VAPOR_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const VAPOR_FRAG = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv * 3.0 + vec2(uTime * 0.12, -uTime * 0.18);
    float n = noise(uv) * 0.65 + noise(uv * 2.1) * 0.35;
    float edgeFade = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x) *
                     smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
    gl_FragColor = vec4(uColor, n * edgeFade * uOpacity);
  }
`;

/**
 * Lightweight volumetric-style process vapor & thermal haze plane.
 * Disabled automatically in LOW quality mode for mobile performance.
 */
export function VolumetricVapor({
  color = "#38bdf8",
  position = [0, 0.4, -0.8],
  scale = [4.2, 1.8, 1],
  opacity = 0.16,
  enabled,
  paused = false,
}: VolumetricVaporProps) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    }),
    [color, opacity]
  );

  useFrame((_, delta) => {
    if (!matRef.current || !enabled || paused) return;
    matRef.current.uniforms.uTime.value += delta;
  });

  if (!enabled) return null;

  return (
    <mesh position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VAPOR_VERT}
        fragmentShader={VAPOR_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
