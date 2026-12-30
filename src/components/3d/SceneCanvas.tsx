"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import * as THREE from "three";
import { LabId } from "@/types/progression";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { SceneLighting } from "./SceneLighting";
import { CameraController, CameraPreset } from "./CameraController";
import { detectDefaultQuality, GraphicsQuality, QUALITY_PROFILES } from "./GraphicsConfig";
import { LAB_LIGHTING_PROFILES } from "./LabLightingProfiles";
import { LabEnvironment } from "./LabEnvironment";
import { PostProcessingOverlay } from "./PostProcessingPipeline";

export interface Scene3DSettings {
  preset: CameraPreset;
  presetVersion: number;
  showGrid: boolean;
  showLabels: boolean;
  studioLights: boolean;
  exploded: boolean;
  sectionView: boolean;
  paused: boolean;
  quality: GraphicsQuality;
}

export const DEFAULT_3D_SETTINGS: Scene3DSettings = {
  preset: "iso",
  presetVersion: 0,
  showGrid: true,
  showLabels: true,
  studioLights: true,
  exploded: false,
  sectionView: false,
  paused: false,
  quality: detectDefaultQuality(),
};

interface SceneCanvasProps {
  settings: Scene3DSettings;
  labId?: LabId;
  heightClass?: string;
  target?: [number, number, number];
  milestoneActive?: boolean;
  children: React.ReactNode;
}

export function SceneCanvas({
  settings,
  labId = "silicon-foundry",
  heightClass = "h-[260px] sm:h-[340px] lg:h-[380px]",
  target = [0, 0, 0],
  milestoneActive = false,
  children,
}: SceneCanvasProps) {
  const classroomMode = useVoltForgeStore((s) => s.classroomMode);
  const effectiveQuality = classroomMode ? "LOW" : settings.quality;
  const q = QUALITY_PROFILES[effectiveQuality];
  const profile = LAB_LIGHTING_PROFILES[labId];

  return (
    <div
      className={`relative w-full ${heightClass} rounded-xl bg-[#e9f0f7] border border-slate-300 overflow-hidden touch-none`}
    >
      <Canvas
        shadows={q.shadows}
        dpr={q.dpr}
        camera={{ position: [3.4, 2.5, 3.6], fov: 42, near: 0.1, far: 50 }}
        gl={{
          antialias: effectiveQuality !== "LOW",
          localClippingEnabled: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={[profile.bg]} />
        {effectiveQuality !== "LOW" && (
          <fogExp2 attach="fog" args={[profile.fogColor, profile.fogDensity]} />
        )}

        <SceneLighting
          labId={labId}
          quality={effectiveQuality}
          studioLights={settings.studioLights}
        />

        <LabEnvironment labId={labId} enableReflections={q.enableReflections} />

        {settings.showGrid && (
          <Grid
            position={[0, -0.73, 0]}
            args={[10, 10]}
            cellSize={0.4}
            cellThickness={0.5}
            cellColor="#cbd5e1"
            sectionSize={2}
            sectionThickness={1}
            sectionColor="#94a3b8"
            fadeDistance={10}
            infiniteGrid
          />
        )}

        <Suspense fallback={null}>{children}</Suspense>

        <CameraController
          preset={settings.preset}
          presetVersion={settings.presetVersion}
          target={target}
        />
      </Canvas>

      <PostProcessingOverlay
        quality={effectiveQuality}
        accentColor={profile.accentHex}
        milestoneActive={milestoneActive}
      />
      {classroomMode && (
        <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded bg-sky-900/80 text-white text-[10px] font-mono-tech">
          CLASSROOM MODE (LOW GPU)
        </div>
      )}
    </div>
  );
}
