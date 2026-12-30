"use client";

import React from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { LabId } from "@/types/progression";
import { LAB_LIGHTING_PROFILES } from "./LabLightingProfiles";

interface LabEnvironmentProps {
  labId: LabId;
  enableReflections: boolean;
}

/**
 * Procedural university cleanroom / engineering lab bench surroundings.
 */
export function LabEnvironment({ labId, enableReflections }: LabEnvironmentProps) {
  const profile = LAB_LIGHTING_PROFILES[labId];

  return (
    <group>
      {enableReflections && (
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffffff"
              scale={[8, 3, 1]}
              position={[0, 4, -3]}
            />
            <Lightformer
              form="ring"
              intensity={1.3}
              color={profile.rimColor}
              scale={4}
              position={[-4, 2, 2]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#f8fafc"
              scale={[6, 1.5, 1]}
              position={[4, 3, 3]}
            />
          </group>
        </Environment>
      )}

      {/* Cleanroom Optical Chuck / Lab Bench Pedestal */}
      <mesh position={[0, -0.78, 0]} receiveShadow>
        <cylinderGeometry args={[2.6, 2.8, 0.08, 48]} />
        <meshStandardMaterial color="#dbe4ee" metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.735, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.52, 2.6, 48]} />
        <meshStandardMaterial color={profile.accentHex} metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Lab-Specific Background Equipment Silhouettes */}
      {labId === "silicon-foundry" && (
        <group position={[0, 0, -3.4]}>
          <mesh position={[-1.8, 0.6, 0]}>
            <cylinderGeometry args={[0.35, 0.42, 2.6, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[1.8, 0.6, 0]}>
            <cylinderGeometry args={[0.35, 0.42, 2.6, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <boxGeometry args={[4.4, 0.25, 0.7]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      )}

      {labId === "device-physics" && (
        <group position={[0, 0, -3.2]}>
          <mesh position={[-1.9, 0.2, 0.4]}>
            <boxGeometry args={[0.45, 1.6, 0.45]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.35} />
          </mesh>
          <mesh position={[1.9, 0.2, 0.4]}>
            <boxGeometry args={[0.45, 1.6, 0.45]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.35} />
          </mesh>
        </group>
      )}

      {(labId === "vlsi-studio" || labId === "chip-architect") && (
        <group position={[0, -0.74, -3.3]}>
          {[-2.2, 2.2].map((x) => (
            <mesh key={x} position={[x, 1.1, 0]}>
              <boxGeometry args={[0.18, 2.2, 0.18]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.35} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
