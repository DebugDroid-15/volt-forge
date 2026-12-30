"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { ControlAnalysis } from "@/lib/simulators/controlSystems";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

export function ControlSystemsScene({
  analysis,
  settings,
}: {
  analysis: ControlAnalysis;
  settings: Scene3DSettings;
}) {
  const armRef = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!armRef.current || settings.paused) return;
    const pts = analysis.stepResponse;
    if (pts.length === 0) return;
    const idx = Math.floor((state.clock.elapsedTime * 15) % pts.length);
    const val = pts[idx].output;
    armRef.current.rotation.z = (val - 1) * -0.7;
  });

  return (
    <group>
      {/* Servo Pedestal */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.55, 0.45, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Target Setpoint Marker */}
      <mesh position={[0, 0.15, -0.35]}>
        <boxGeometry args={[1.9, 0.04, 0.04]} />
        <meshStandardMaterial color="#10b981" />
      </mesh>
      {/* Closed-Loop Servo Arm */}
      <group ref={armRef} position={[0, 0.15, 0]}>
        <mesh position={[0.7, 0, 0]} castShadow>
          <boxGeometry args={[1.4, 0.1, 0.14]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[1.4, 0, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#0d9488" />
        </mesh>
      </group>

      {settings.showLabels && (
        <Html position={[0, 0.8, 0]} center distanceFactor={6}>
          <div className="px-2 py-0.5 rounded bg-white/90 border border-slate-300 text-[9px] font-mono-tech text-slate-900 whitespace-nowrap pointer-events-none">
            Overshoot {analysis.overshootPct}% · PM {analysis.phaseMarginDeg}°
          </div>
        </Html>
      )}
    </group>
  );
}
