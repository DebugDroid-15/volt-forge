"use client";

import React from "react";
import { ContactShadows } from "@react-three/drei";
import { LabId } from "@/types/progression";
import { LAB_LIGHTING_PROFILES } from "./LabLightingProfiles";
import { GraphicsQuality, QUALITY_PROFILES } from "./GraphicsConfig";

interface SceneLightingProps {
  labId?: LabId;
  quality: GraphicsQuality;
  studioLights?: boolean;
}

export function SceneLighting({
  labId = "silicon-foundry",
  quality,
  studioLights = true,
}: SceneLightingProps) {
  const profile = LAB_LIGHTING_PROFILES[labId];
  const q = QUALITY_PROFILES[quality];

  return (
    <>
      <ambientLight
        intensity={studioLights ? profile.ambientIntensity : profile.ambientIntensity * 0.7}
        color="#ffffff"
      />
      <hemisphereLight args={["#ffffff", "#cbd5e1", studioLights ? 0.65 : 0.4]} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={studioLights ? profile.keyIntensity : profile.keyIntensity * 0.75}
        color={profile.keyColor}
        castShadow={q.shadows}
        shadow-mapSize-width={q.shadowMapSize}
        shadow-mapSize-height={q.shadowMapSize}
      />

      <directionalLight
        position={[-5, 4, -4]}
        intensity={profile.rimIntensity}
        color={profile.rimColor}
      />

      {q.shadows && (
        <ContactShadows
          position={[0, -0.74, 0]}
          opacity={0.28}
          scale={10}
          blur={2.4}
          far={4}
          color="#334155"
        />
      )}
    </>
  );
}
