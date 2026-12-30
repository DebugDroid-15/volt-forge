export type GraphicsQuality = "LOW" | "MEDIUM" | "HIGH";

export interface QualityProfile {
  quality: GraphicsQuality;
  dpr: [number, number];
  shadows: boolean;
  shadowMapSize: number;
  particleScale: number;
  enableReflections: boolean;
  enableFluids: boolean;
  enableVolumetrics: boolean;
  enableGodRays: boolean;
  enablePostProcessing: boolean;
}

export const QUALITY_PROFILES: Record<GraphicsQuality, QualityProfile> = {
  LOW: {
    quality: "LOW",
    dpr: [1, 1.15],
    shadows: false,
    shadowMapSize: 512,
    particleScale: 0.35,
    enableReflections: false,
    enableFluids: false,
    enableVolumetrics: false,
    enableGodRays: false,
    enablePostProcessing: false,
  },
  MEDIUM: {
    quality: "MEDIUM",
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    particleScale: 0.7,
    enableReflections: true,
    enableFluids: true,
    enableVolumetrics: false,
    enableGodRays: true,
    enablePostProcessing: false,
  },
  HIGH: {
    quality: "HIGH",
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    particleScale: 1.0,
    enableReflections: true,
    enableFluids: true,
    enableVolumetrics: true,
    enableGodRays: true,
    enablePostProcessing: true,
  },
};

/**
 * Conservative device capability detection for initial graphics preset.
 * Users can always override manually via the 3D toolbar.
 */
export function detectDefaultQuality(): GraphicsQuality {
  if (typeof window === "undefined") return "MEDIUM";
  const isSmallScreen = window.innerWidth < 768;
  const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 4 : 4;
  if (isSmallScreen || cores <= 2) return "LOW";
  if (cores >= 8 && window.devicePixelRatio <= 2) return "HIGH";
  return "MEDIUM";
}
