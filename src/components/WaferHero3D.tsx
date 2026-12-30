"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function SiliconWaferMesh() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  const diePositions: [number, number][] = [];
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      if (x * x + z * z <= 5) {
        diePositions.push([x * 0.52, z * 0.52]);
      }
    }
  }

  return (
    <group ref={groupRef} rotation={[0.42, 0.3, 0.08]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[1.85, 1.85, 0.12, 64]} />
        <meshStandardMaterial color="#1e3a5f" metalness={0.82} roughness={0.18} />
      </mesh>

      <mesh position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.76, 1.85, 64]} />
        <meshStandardMaterial color="#0284c7" emissive="#0284c7" emissiveIntensity={0.25} />
      </mesh>

      {diePositions.map(([x, z], idx) => (
        <group key={idx} position={[x, 0.08, z]}>
          <mesh>
            <boxGeometry args={[0.42, 0.04, 0.42]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#0284c7" : "#334155"}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, 0.025, 0]}>
            <boxGeometry args={[0.26, 0.012, 0.26]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.6} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WaferHero3D() {
  return (
    <div className="w-full h-[260px] sm:h-[360px] lg:h-[380px] rounded-2xl vf-panel overflow-hidden relative bg-[#e8eff7] touch-none">
      <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-white/90 border border-slate-300 text-[10px] font-mono-tech text-slate-700 shadow-sm">
        3D WAFER VIEW · DRAG TO ORBIT
      </div>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.5, 4.2], fov: 42 }}>
        <color attach="background" args={["#e8eff7"]} />
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 4]} intensity={1.7} color="#ffffff" />
        <pointLight position={[-4, -2, -4]} intensity={0.6} color="#0284c7" />
        <SiliconWaferMesh />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
