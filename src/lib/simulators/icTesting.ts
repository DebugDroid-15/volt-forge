export interface IcTestingParams {
  defectDensityPerCm2: number; // 0.05 to 1.0
  dieAreaCm2: number; // 0.5 to 2.5
  currentDensityMaCm2: number; // 0.2 to 2.5 MA/cm^2
  operatingTempK: number; // 300 to 420 K
  burnInExecuted: boolean;
}

export interface DieProbeResult {
  id: number;
  row: number;
  col: number;
  bin: "PASS" | "SPEED_BIN" | "FAIL_IDDQ";
  iddqMa: number;
  tempC: number;
}

export interface IcTestingAnalysis {
  yieldPct: number;
  emMttfHours: number;
  dies: DieProbeResult[];
  binCounts: { pass: number; speed: number; fail: number };
}

export function analyzeIcTesting(params: IcTestingParams): IcTestingAnalysis {
  // Murphy/Poisson simplified yield model: Y = exp(-D * A)
  const rawYield = Math.exp(-params.defectDensityPerCm2 * params.dieAreaCm2) * 100;
  const yieldPct = Math.round(Math.min(99, Math.max(15, rawYield)) * 10) / 10;

  // Black's equation for electromigration MTTF (educational scaling)
  const kB = 8.617e-5; // eV/K
  const ea = 0.7; // eV for Cu/Al
  const n = 2.0;
  const baseA = 2.5e-4;
  const mttf =
    (baseA / Math.pow(Math.max(0.1, params.currentDensityMaCm2), n)) *
    Math.exp(ea / (kB * params.operatingTempK));
  const emMttfHours = Math.round(Math.min(999999, mttf));

  const dies: DieProbeResult[] = [];
  let pass = 0;
  let speed = 0;
  let fail = 0;

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const idx = r * 4 + c;
      const hash = ((Math.sin(idx * 17.3 + params.defectDensityPerCm2 * 31) * 43758.5) % 1 + 1) % 1;
      let bin: DieProbeResult["bin"] = "PASS";
      if (hash > yieldPct / 100) {
        bin = hash > 0.92 || params.burnInExecuted ? "FAIL_IDDQ" : "SPEED_BIN";
      }
      if (bin === "PASS") pass++;
      else if (bin === "SPEED_BIN") speed++;
      else fail++;

      dies.push({
        id: idx,
        row: r,
        col: c,
        bin,
        iddqMa: Math.round((bin === "FAIL_IDDQ" ? 18 + hash * 15 : 1.2 + hash * 1.5) * 10) / 10,
        tempC: Math.round(params.operatingTempK - 273.15 + (bin === "FAIL_IDDQ" ? 18 : 4)),
      });
    }
  }

  return {
    yieldPct,
    emMttfHours,
    dies,
    binCounts: { pass, speed, fail },
  };
}
