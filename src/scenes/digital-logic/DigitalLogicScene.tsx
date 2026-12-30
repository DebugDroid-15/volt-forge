"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { CircuitEvaluation, GateType, LogicNode, LogicWire } from "@/types/simulations";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";

function mapCoord(x: number, y: number): [number, number] {
  return [(x - 280) / 115, (y - 170) / 115];
}

function gateColor(type: GateType): string {
  switch (type) {
    case "INPUT":
      return "#0284c7";
    case "OUTPUT":
      return "#10b981";
    case "XOR":
    case "HALF_ADDER":
      return "#8b5cf6";
    case "MUX2":
      return "#f59e0b";
    default:
      return "#0891b2";
  }
}

function AnimatedWire3D({
  start,
  end,
  active,
  paused,
}: {
  start: [number, number, number];
  end: [number, number, number];
  active: boolean;
  paused: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh | null>(null);

  const curve = useMemo(() => {
    const midX = (start[0] + end[0]) / 2;
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(...start),
      new THREE.Vector3(midX, start[1] + 0.08, start[2]),
      new THREE.Vector3(midX, end[1] + 0.08, end[2]),
      new THREE.Vector3(...end),
    ]);
  }, [start, end]);

  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 20, 0.022, 8, false), [curve]);

  useFrame((state) => {
    if (!pulseRef.current || !active || paused) return;
    const t = (state.clock.elapsedTime * 0.65) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <mesh geometry={tubeGeom}>
        <meshStandardMaterial
          color={active ? "#22d3ee" : "#334155"}
          emissive={active ? "#06b6d4" : "#000000"}
          emissiveIntensity={active ? 0.6 : 0}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      {active && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1} />
        </mesh>
      )}
    </group>
  );
}

interface DigitalLogicSceneProps {
  nodes: LogicNode[];
  wires: LogicWire[];
  evalResult: CircuitEvaluation;
  onToggleInput: (nodeId: string) => void;
  settings: Scene3DSettings;
}

export function DigitalLogicScene({
  nodes,
  wires,
  evalResult,
  onToggleInput,
  settings,
}: DigitalLogicSceneProps) {
  return (
    <group>
      {/* Logic Board Baseplate */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.12, 3.2]} />
        <meshStandardMaterial color="#0b192c" metalness={0.3} roughness={0.6} />
      </mesh>

      {/* 3D Gate Modules */}
      {nodes.map((node) => {
        const [gx, gz] = mapCoord(node.x, node.y);
        const outVals = evalResult.nodeOutputs[node.id] ?? [];
        const isHigh = Boolean(outVals[0]);
        const liftY = settings.exploded ? 0.25 : 0;

        return (
          <group
            key={node.id}
            position={[gx, 0.05 + liftY, gz]}
            onClick={(e) => {
              e.stopPropagation();
              if (node.type === "INPUT") onToggleInput(node.id);
            }}
          >
            {/* Gate Package */}
            <mesh castShadow>
              <boxGeometry args={[0.54, 0.22, 0.42]} />
              <meshStandardMaterial
                color={gateColor(node.type)}
                metalness={0.45}
                roughness={0.3}
                emissive={isHigh ? "#06b6d4" : "#000000"}
                emissiveIntensity={isHigh ? 0.28 : 0}
              />
            </mesh>

            {/* Status LED Cap */}
            <mesh position={[0, 0.14, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
              <meshStandardMaterial
                color={isHigh ? "#22d3ee" : "#334155"}
                emissive={isHigh ? "#22d3ee" : "#000000"}
                emissiveIntensity={isHigh ? 0.9 : 0}
              />
            </mesh>

            {settings.showLabels && (
              <Html position={[0, 0.34, 0]} center distanceFactor={6}>
                <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[9px] font-mono-tech text-white whitespace-nowrap pointer-events-none">
                  {node.label} {node.type === "INPUT" || node.type === "OUTPUT" ? `=${isHigh ? 1 : 0}` : ""}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* 3D Signal Wires */}
      {wires.map((w) => {
        const from = nodes.find((n) => n.id === w.fromNodeId);
        const to = nodes.find((n) => n.id === w.toNodeId);
        if (!from || !to) return null;
        const [fx, fz] = mapCoord(from.x, from.y);
        const [tx, tz] = mapCoord(to.x, to.y);
        const active = Boolean(evalResult.nodeOutputs[from.id]?.[w.fromPort]);
        const liftY = settings.exploded ? 0.25 : 0;

        return (
          <AnimatedWire3D
            key={w.id}
            start={[fx + 0.27, 0.05 + liftY, fz]}
            end={[tx - 0.27, 0.05 + liftY, tz + (w.toPort - 0.5) * 0.12]}
            active={active}
            paused={settings.paused}
          />
        );
      })}
    </group>
  );
}
