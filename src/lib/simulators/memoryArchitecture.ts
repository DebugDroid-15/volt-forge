export type MemoryType = "SRAM_6T" | "DRAM_1T1C";

export interface MemoryCell {
  row: number;
  col: number;
  value: 0 | 1;
  chargePct: number; // 100 for SRAM, 0-100 decaying for DRAM
  lastAccessed: boolean;
}

export interface MemoryMetrics {
  accessLatencyNs: number;
  cellAreaF2: number;
  staticPowerUw: number;
  refreshRequired: boolean;
  senseMarginMv: number;
}

export function createMemoryArray(rows = 4, cols = 4): MemoryCell[] {
  const cells: MemoryCell[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bit: 0 | 1 = (r + c) % 2 === 0 ? 1 : 0;
      cells.push({
        row: r,
        col: c,
        value: bit,
        chargePct: bit === 1 ? 98 : 0,
        lastAccessed: false,
      });
    }
  }
  return cells;
}

export function computeMemoryMetrics(
  type: MemoryType,
  vdd: number,
  cells: MemoryCell[]
): MemoryMetrics {
  const activeOnes = cells.filter((c) => c.value === 1);
  const avgCharge =
    activeOnes.length === 0
      ? 100
      : activeOnes.reduce((acc, c) => acc + c.chargePct, 0) / activeOnes.length;

  if (type === "SRAM_6T") {
    return {
      accessLatencyNs: Math.round((1.8 / Math.max(0.6, vdd)) * 100) / 100,
      cellAreaF2: 146,
      staticPowerUw: Math.round(cells.length * 0.85 * vdd * 10) / 10,
      refreshRequired: false,
      senseMarginMv: Math.round(vdd * 210),
    };
  }

  return {
    accessLatencyNs: Math.round((14.5 / Math.max(0.6, vdd)) * 100) / 100,
    cellAreaF2: 6,
    staticPowerUw: Math.round(cells.length * 0.12 * vdd * 10) / 10,
    refreshRequired: true,
    senseMarginMv: Math.round(vdd * 95 * (avgCharge / 100)),
  };
}
