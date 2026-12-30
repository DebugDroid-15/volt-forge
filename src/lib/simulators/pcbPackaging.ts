export interface PcbParams {
  layers: 2 | 4 | 6;
  traceWidthMm: number; // 0.1 to 0.8 mm
  dielectricHeightMm: number; // 0.08 to 0.5 mm
  er: number; // 3.5 to 4.8 (FR-4 ~ 4.3)
  thermalVias: number; // 0 to 16
  packagePowerW: number; // 0.5 to 5.0 W
}

export interface PcbAnalysis {
  microstripZ0Ohm: number;
  traceDelayPsPerCm: number;
  junctionTempC: number;
  thermalResistanceCW: number;
  impedanceSweep: { widthMm: number; z0Ohm: number }[];
}

export function analyzePcbPackaging(params: PcbParams): PcbAnalysis {
  const { layers, traceWidthMm: w, dielectricHeightMm: h, er, thermalVias, packagePowerW } = params;
  const t = 0.035; // 1 oz copper thickness (mm)

  // IPC-2141-style educational microstrip impedance
  const z0 =
    (87 / Math.sqrt(er + 1.41)) *
    Math.log((5.98 * h) / Math.max(0.05, 0.8 * w + t));
  const microstripZ0Ohm = Math.round(Math.max(15, Math.min(150, z0)) * 10) / 10;

  const erEff = (er + 1) / 2 + ((er - 1) / 2) * (1 / Math.sqrt(1 + (12 * h) / w));
  const traceDelayPsPerCm = Math.round(33.356 * Math.sqrt(erEff) * 10) / 10;

  const baseRth = layers === 6 ? 24 : layers === 4 ? 30 : 38;
  const viaReduction = thermalVias * 1.1;
  const thermalResistanceCW = Math.round(Math.max(10, baseRth - viaReduction) * 10) / 10;
  const junctionTempC = Math.round((25 + packagePowerW * thermalResistanceCW) * 10) / 10;

  const impedanceSweep: PcbAnalysis["impedanceSweep"] = [];
  for (let width = 0.1; width <= 0.71; width += 0.06) {
    const zVal =
      (87 / Math.sqrt(er + 1.41)) *
      Math.log((5.98 * h) / Math.max(0.05, 0.8 * width + t));
    impedanceSweep.push({
      widthMm: Math.round(width * 100) / 100,
      z0Ohm: Math.round(Math.max(15, Math.min(150, zVal)) * 10) / 10,
    });
  }

  return {
    microstripZ0Ohm,
    traceDelayPsPerCm,
    junctionTempC,
    thermalResistanceCW,
    impedanceSweep,
  };
}
