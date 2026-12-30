export type EmMode = "ELECTROSTATICS" | "FARADAY" | "WAVE_PROPAGATION";

export interface EmParams {
  mode: EmMode;
  chargeNc: number; // -10 to +10 nC
  coilTurns: number; // 10 to 200
  magneticFieldMt: number; // 10 to 200 mT
  frequencyGhz: number; // 0.5 to 5.0 GHz
}

export interface EmAnalysis {
  electricFieldAt10CmVm: number;
  gaussFluxNm2C: number;
  inducedEmfPeakV: number;
  wavelengthCm: number;
  waveProfile: { zCm: number; eField: number; hField: number }[];
}

export function analyzeElectromagnetics(params: EmParams): EmAnalysis {
  const k = 8.9875e9;
  const eps0 = 8.854e-12;
  const qC = params.chargeNc * 1e-9;
  const rM = 0.1;

  const electricFieldAt10CmVm = Math.round(((k * Math.abs(qC)) / (rM * rM)) * 10) / 10;
  const gaussFluxNm2C = Math.round((qC / eps0) * 10) / 10;

  // Faraday EMF peak: N * B * A * omega (A = 0.01 m^2, omega = 2*pi*50 rad/s scaled)
  const bTesla = params.magneticFieldMt * 1e-3;
  const inducedEmfPeakV =
    Math.round(params.coilTurns * bTesla * 0.01 * (2 * Math.PI * 10) * 100) / 100;

  const wavelengthCm = Math.round((30 / Math.max(0.1, params.frequencyGhz)) * 100) / 100;

  const waveProfile: EmAnalysis["waveProfile"] = [];
  for (let i = 0; i <= 40; i++) {
    const zCm = i * 0.5;
    const phase = (2 * Math.PI * zCm) / Math.max(1, wavelengthCm);
    const eField = Math.round(Math.sin(phase) * 1000) / 1000;
    const hField = Math.round(Math.sin(phase) * 1000) / 1000;
    waveProfile.push({ zCm, eField, hField });
  }

  return {
    electricFieldAt10CmVm,
    gaussFluxNm2C,
    inducedEmfPeakV,
    wavelengthCm,
    waveProfile,
  };
}
