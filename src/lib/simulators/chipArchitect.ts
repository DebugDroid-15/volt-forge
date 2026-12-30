export type ChipBlockType =
  | "CPU_CORE"
  | "L2_CACHE"
  | "NPU_ACCEL"
  | "SRAM_BANK"
  | "MEM_CTRL"
  | "IO_SERDES"
  | "PLL_CLK";

export interface ChipBlockSpec {
  type: ChipBlockType;
  label: string;
  areaMm2: number;
  powerMw: number;
  throughputGops: number;
  color: string;
}

export interface PlacedChipBlock {
  id: string;
  type: ChipBlockType;
  label: string;
  x: number; // grid 0..3
  y: number; // grid 0..3
}

export const CHIP_BLOCK_CATALOG: Record<ChipBlockType, ChipBlockSpec> = {
  CPU_CORE: {
    type: "CPU_CORE",
    label: "RISC-V Core",
    areaMm2: 4.2,
    powerMw: 420,
    throughputGops: 45,
    color: "#06b6d4",
  },
  L2_CACHE: {
    type: "L2_CACHE",
    label: "L2 Cache (2MB)",
    areaMm2: 3.6,
    powerMw: 160,
    throughputGops: 18,
    color: "#3b82f6",
  },
  NPU_ACCEL: {
    type: "NPU_ACCEL",
    label: "Tensor NPU",
    areaMm2: 6.4,
    powerMw: 780,
    throughputGops: 320,
    color: "#8b5cf6",
  },
  SRAM_BANK: {
    type: "SRAM_BANK",
    label: "Shared SRAM",
    areaMm2: 2.5,
    powerMw: 110,
    throughputGops: 12,
    color: "#10b981",
  },
  MEM_CTRL: {
    type: "MEM_CTRL",
    label: "LPDDR5 Ctrl",
    areaMm2: 2.8,
    powerMw: 240,
    throughputGops: 25,
    color: "#f59e0b",
  },
  IO_SERDES: {
    type: "IO_SERDES",
    label: "PCIe SerDes",
    areaMm2: 3.1,
    powerMw: 310,
    throughputGops: 15,
    color: "#ec4899",
  },
  PLL_CLK: {
    type: "PLL_CLK",
    label: "PLL & PMU",
    areaMm2: 1.2,
    powerMw: 65,
    throughputGops: 0,
    color: "#64748b",
  },
};

export interface ChipEvaluation {
  totalAreaMm2: number;
  totalPowerMw: number;
  peakGops: number;
  powerDensityWPerMm2: number;
  efficiencyGopsPerWatt: number;
  hasCompute: boolean;
  hasMemory: boolean;
  hasIoOrCtrl: boolean;
  architectureScore: number;
}

export function evaluateChipArchitecture(
  blocks: PlacedChipBlock[],
  clockGhz: number,
  nodeNm: 28 | 14 | 7 | 5
): ChipEvaluation {
  const nodeAreaFactor = nodeNm / 14;
  const nodePowerFactor = (nodeNm / 14) * 0.85;

  let rawArea = 0;
  let rawPower = 0;
  let rawGops = 0;

  for (const b of blocks) {
    const spec = CHIP_BLOCK_CATALOG[b.type];
    rawArea += spec.areaMm2 * nodeAreaFactor;
    rawPower += spec.powerMw * nodePowerFactor * (clockGhz / 1.5);
    rawGops += spec.throughputGops * (clockGhz / 1.5);
  }

  const totalAreaMm2 = Math.round(rawArea * 100) / 100;
  const totalPowerMw = Math.round(rawPower);
  const peakGops = Math.round(rawGops);
  const powerDensityWPerMm2 =
    totalAreaMm2 > 0 ? Math.round((totalPowerMw / 1000 / totalAreaMm2) * 1000) / 1000 : 0;
  const efficiencyGopsPerWatt =
    totalPowerMw > 0 ? Math.round((peakGops / (totalPowerMw / 1000)) * 10) / 10 : 0;

  const hasCompute = blocks.some((b) => b.type === "CPU_CORE" || b.type === "NPU_ACCEL");
  const hasMemory = blocks.some((b) => b.type === "L2_CACHE" || b.type === "SRAM_BANK");
  const hasIoOrCtrl = blocks.some((b) => b.type === "MEM_CTRL" || b.type === "IO_SERDES");

  let score = 20;
  if (hasCompute) score += 25;
  if (hasMemory) score += 25;
  if (hasIoOrCtrl) score += 20;
  if (blocks.some((b) => b.type === "PLL_CLK")) score += 10;
  if (powerDensityWPerMm2 > 0.35) score -= 15; // thermal penalty

  return {
    totalAreaMm2,
    totalPowerMw,
    peakGops,
    powerDensityWPerMm2,
    efficiencyGopsPerWatt,
    hasCompute,
    hasMemory,
    hasIoOrCtrl,
    architectureScore: Math.max(0, Math.min(100, score)),
  };
}
