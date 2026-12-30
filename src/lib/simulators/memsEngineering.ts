export type MemsMode = "CANTILEVER" | "ACCELEROMETER";

export interface MemsParams {
  mode: MemsMode;
  beamLengthUm: number; // 50 to 300 um
  beamThicknessUm: number; // 1 to 6 um
  gapUm: number; // 1.0 to 5.0 um
  biasVoltageV: number; // 0 to 25 V
  accelerationG: number; // 0 to 15 g
}

export interface MemsAnalysis {
  resonantFreqKhz: number;
  tipDeflectionUm: number;
  deltaCapFf: number;
  pullInVoltageV: number;
  pullInSafe: boolean;
  freqResponse: { freqKhz: number; amplitudeUm: number }[];
}

export function analyzeMems(params: MemsParams): MemsAnalysis {
  const L = params.beamLengthUm * 1e-6;
  const t = params.beamThicknessUm * 1e-6;
  const E = 169e9; // Silicon Young's modulus (Pa)
  const rho = 2329; // Silicon density (kg/m^3)

  // Euler-Bernoulli cantilever first-mode frequency: f0 = (1.875^2 / (2*pi)) * (t / L^2) * sqrt(E / (12*rho))
  const f0Hz = (3.516 / (2 * Math.PI)) * (t / (L * L)) * Math.sqrt(E / (12 * rho));
  const resonantFreqKhz = Math.round((f0Hz / 1000) * 100) / 100;

  // Educational pull-in voltage & tip deflection
  const pullInVoltageV =
    Math.round((2.2 * params.gapUm * (params.beamThicknessUm / (params.beamLengthUm / 100))) * 10) / 10;
  const pullInSafe = params.biasVoltageV < pullInVoltageV;

  const elecDeflection = (params.biasVoltageV * params.biasVoltageV) / Math.max(1, pullInVoltageV * pullInVoltageV) * (params.gapUm * 0.33);
  const accelDeflection = params.mode === "ACCELEROMETER" ? params.accelerationG * 0.045 : 0;
  const tipDeflectionUm = Math.round(Math.min(params.gapUm * 0.9, elecDeflection + accelDeflection) * 1000) / 1000;

  const baseCapFf = (8.854e-12 * (200e-6 * 200e-6)) / (params.gapUm * 1e-6) * 1e15;
  const newGap = Math.max(0.2, params.gapUm - tipDeflectionUm);
  const newCapFf = baseCapFf * (params.gapUm / newGap);
  const deltaCapFf = Math.round((newCapFf - baseCapFf) * 100) / 100;

  const freqResponse: MemsAnalysis["freqResponse"] = [];
  const fStart = Math.max(5, resonantFreqKhz * 0.4);
  const fEnd = resonantFreqKhz * 1.6;
  for (let i = 0; i <= 30; i++) {
    const f = fStart + (i / 30) * (fEnd - fStart);
    const r = f / Math.max(1, resonantFreqKhz);
    const q = 12;
    const amp = 1 / Math.sqrt((1 - r * r) ** 2 + (r / q) ** 2);
    freqResponse.push({
      freqKhz: Math.round(f * 10) / 10,
      amplitudeUm: Math.round(amp * Math.max(0.05, tipDeflectionUm) * 1000) / 1000,
    });
  }

  return {
    resonantFreqKhz,
    tipDeflectionUm,
    deltaCapFf,
    pullInVoltageV,
    pullInSafe,
    freqResponse,
  };
}
