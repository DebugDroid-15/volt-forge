"use client";

import React, { useMemo } from "react";
import { Html, Line } from "@react-three/drei";
import { AnalogAnalysis, AnalogParams } from "@/lib/simulators/analogCircuit";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { Scene3DSettings } from "@/components/3d/SceneCanvas";
import { SimulationParticles } from "@/components/3d/SimulationParticles";

interface AnalogCircuitSceneProps {
  params: AnalogParams;
  analysis: AnalogAnalysis;
  selectedComponent: string | null;
  onSelectComponent: (name: string) => void;
  settings: Scene3DSettings;
}

export function AnalogCircuitScene({
  params,
  analysis,
  onSelectComponent,
  settings,
}: AnalogCircuitSceneProps) {
  const scopePoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    const total = analysis.waveform.length;
    for (let i = 0; i < total; i++) {
      const w = analysis.waveform[i];
      const x = -0.85 + (i / Math.max(1, total - 1)) * 1.7;
      const y = 0.65 + (w.vout / Math.max(1, params.amplitudeV)) * 0.25;
      pts.push([x, y, -0.95]);
    }
    return pts;
  }, [analysis.waveform, params.amplitudeV]);

  const currentFlowSpeed = Math.max(0.25, Math.min(2.8, Math.pow(10, analysis.gainAtFreqDb / 20) * 1.6));

  return (
    <group>
      {/* PCB Workbench */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.12, 2.6]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.pcb.color} metalness={0.25} roughness={0.6} />
      </mesh>

      {/* Copper Traces */}
      <mesh position={[0, -0.15, 0.35]}>
        <boxGeometry args={[3.2, 0.02, 0.08]} />
        <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.88} roughness={0.2} />
      </mesh>

      {/* Current Flow Particles */}
      <SimulationParticles
        count={36}
        bounds={[3.1, 0.04, 0.08]}
        velocity={[currentFlowSpeed, 0, 0]}
        color="#22d3ee"
        size={0.025}
        center={[0, -0.12, 0.35]}
        paused={settings.paused}
        quality={settings.quality}
      />

      {/* 3D Resistor */}
      <group
        position={[-1.05, 0.02, 0.35]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectComponent(`Resistor R = ${params.resistanceOhm} Ω`);
        }}
      >
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.55, 16]} />
          <meshStandardMaterial color="#d6b88a" roughness={0.45} />
        </mesh>
        <mesh position={[-0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.115, 0.115, 0.05, 16]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <mesh position={[0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.115, 0.115, 0.05, 16]} />
          <meshStandardMaterial color="#8b5cf6" />
        </mesh>
      </group>

      {/* 3D Capacitor */}
      <group
        position={[0, 0.12, 0.35]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectComponent(`Capacitor C = ${params.capacitanceUf} µF`);
        }}
      >
        <mesh castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.48, 24]} />
          <meshStandardMaterial color="#0284c7" metalness={0.35} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.02, 24]} />
          <meshStandardMaterial color={MATERIAL_LIBRARY.aluminium.color} metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 3D Inductor Coil (for RLC) or Op-Amp IC */}
      {params.topology === "RLC_SERIES" ? (
        <group
          position={[1.05, 0.08, 0.35]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectComponent(`Inductor L = ${params.inductanceMh} mH`);
          }}
        >
          {[-0.18, -0.06, 0.06, 0.18].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.14, 0.032, 10, 20]} />
              <meshStandardMaterial color={MATERIAL_LIBRARY.copper.color} metalness={0.88} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ) : (
        <group
          position={[1.05, 0.02, 0.35]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectComponent(`Op-Amp Rf = ${params.feedbackResistorOhm} Ω`);
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.55, 0.18, 0.42]} />
            <meshStandardMaterial color="#1e293b" roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* 3D In-Scene Oscilloscope Screen */}
      <group position={[0, 0.65, -1.0]}>
        <mesh>
          <boxGeometry args={[2.0, 0.85, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
        </mesh>
        <Line points={scopePoints} color="#22d3ee" lineWidth={2.5} />
      </group>

      {settings.showLabels && (
        <>
          <Html position={[-1.05, 0.32, 0.35]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[9px] font-mono-tech text-slate-200 pointer-events-none">
              R={params.resistanceOhm}Ω
            </div>
          </Html>
          <Html position={[0, 0.48, 0.35]} center distanceFactor={6}>
            <div className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[9px] font-mono-tech text-cyan-200 pointer-events-none">
              C={params.capacitanceUf}µF
            </div>
          </Html>
        </>
      )}
    </group>
  );
}
