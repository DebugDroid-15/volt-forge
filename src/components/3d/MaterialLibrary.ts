export type SemiconductorMaterialId =
  | "silicon"
  | "sio2"
  | "si3n4"
  | "polysilicon"
  | "photoresist"
  | "n-well"
  | "p-well"
  | "copper"
  | "aluminium"
  | "gold"
  | "dielectric"
  | "pcb";

export interface MaterialSpec {
  name: string;
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  envMapIntensity?: number;
  transparent?: boolean;
  opacity?: number;
}

export const MATERIAL_LIBRARY: Record<SemiconductorMaterialId, MaterialSpec> = {
  silicon: {
    name: "Monocrystalline Silicon (100)",
    color: "#162a45",
    metalness: 0.84,
    roughness: 0.16,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.4,
  },
  sio2: {
    name: "Silicon Dioxide (SiO2)",
    color: "#38bdf8",
    emissive: "#0284c7",
    emissiveIntensity: 0.16,
    metalness: 0.12,
    roughness: 0.08,
    clearcoat: 0.9,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.3,
    transparent: true,
    opacity: 0.72,
  },
  si3n4: {
    name: "Silicon Nitride (Si3N4)",
    color: "#6366f1",
    metalness: 0.28,
    roughness: 0.3,
    clearcoat: 0.35,
    envMapIntensity: 1.0,
  },
  polysilicon: {
    name: "LPCVD Polysilicon",
    color: "#d97706",
    metalness: 0.52,
    roughness: 0.38,
    envMapIntensity: 0.95,
  },
  photoresist: {
    name: "Positive UV Photoresist",
    color: "#db2777",
    emissive: "#9d174d",
    emissiveIntensity: 0.14,
    metalness: 0.08,
    roughness: 0.26,
    clearcoat: 0.75,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 0.9,
  },
  "n-well": {
    name: "N+ Doped Silicon",
    color: "#10b981",
    emissive: "#059669",
    emissiveIntensity: 0.22,
    metalness: 0.48,
    roughness: 0.26,
    envMapIntensity: 1.1,
  },
  "p-well": {
    name: "P+ Doped Silicon",
    color: "#f97316",
    emissive: "#c2410c",
    emissiveIntensity: 0.22,
    metalness: 0.48,
    roughness: 0.26,
    envMapIntensity: 1.1,
  },
  copper: {
    name: "Copper Interconnect (Cu)",
    color: "#e07a3c",
    metalness: 0.92,
    roughness: 0.18,
    envMapIntensity: 1.45,
  },
  aluminium: {
    name: "Aluminium Metallization (Al)",
    color: "#cbd5e1",
    metalness: 0.94,
    roughness: 0.15,
    envMapIntensity: 1.5,
  },
  gold: {
    name: "Gold Bond Pad (Au)",
    color: "#fbbf24",
    metalness: 0.96,
    roughness: 0.14,
    envMapIntensity: 1.6,
  },
  dielectric: {
    name: "Inter-Layer Dielectric (ILD)",
    color: "#1e293b",
    metalness: 0.1,
    roughness: 0.45,
    transparent: true,
    opacity: 0.42,
  },
  pcb: {
    name: "FR-4 / Package Substrate",
    color: "#0b192c",
    metalness: 0.2,
    roughness: 0.62,
    envMapIntensity: 0.7,
  },
};
