export interface RfParams {
  z0Ohm: number; // 25 to 100
  loadResistanceOhm: number; // 5 to 200
  loadReactanceOhm: number; // -100 to +100
  frequencyGhz: number; // 1.0 to 5.0
  quarterWaveMatch: boolean;
}

export interface RfAnalysis {
  gammaMag: number;
  gammaReal: number;
  gammaImag: number;
  vswr: number;
  returnLossDb: number;
  s21CavityDb: number;
  wavelengthMm: number;
  standingWave: { posLambda: number; vMag: number }[];
  sSweep: { freqGhz: number; s11Db: number; s21Db: number }[];
}

export function analyzeRfMicrowave(params: RfParams): RfAnalysis {
  const z0 = Math.max(10, params.z0Ohm);
  const f0Cavity = 2.4;

  // Effective load impedance after optional quarter-wave transformer at f = 2.4 GHz
  let rEff = params.loadResistanceOhm;
  let xEff = params.loadReactanceOhm;

  if (params.quarterWaveMatch) {
    const zMatch = Math.sqrt(z0 * Math.max(5, params.loadResistanceOhm));
    const detune = Math.abs(params.frequencyGhz - f0Cavity) / f0Cavity;
    const zInReal = (zMatch * zMatch) / Math.max(5, params.loadResistanceOhm);
    rEff = zInReal * (1 - 0.15 * detune) + params.loadResistanceOhm * (0.15 * detune);
    xEff = params.loadReactanceOhm * 0.2 + detune * 35;
  }

  // Complex reflection coefficient Gamma = (Z_L - Z_0) / (Z_L + Z_0)
  const numR = rEff - z0;
  const numI = xEff;
  const denR = rEff + z0;
  const denI = xEff;
  const denMag2 = Math.max(1e-6, denR * denR + denI * denI);

  const gammaReal = (numR * denR + numI * denI) / denMag2;
  const gammaImag = (numI * denR - numR * denI) / denMag2;
  const gammaMag = Math.min(0.995, Math.sqrt(gammaReal * gammaReal + gammaImag * gammaImag));

  const vswr = Math.round(((1 + gammaMag) / Math.max(0.005, 1 - gammaMag)) * 100) / 100;
  const returnLossDb = Math.round(20 * Math.log10(Math.max(1e-4, gammaMag)) * 10) / 10;

  // Educational cavity resonator Lorentzian transmission S21
  const qFactor = 18;
  const df = (params.frequencyGhz - f0Cavity) / f0Cavity;
  const s21Linear = 1 / Math.sqrt(1 + (2 * qFactor * df) ** 2);
  const s21CavityDb = Math.round(20 * Math.log10(Math.max(1e-4, s21Linear)) * 10) / 10;

  const wavelengthMm = Math.round((300 / params.frequencyGhz) * 10) / 10;

  const standingWave: RfAnalysis["standingWave"] = [];
  const phase = Math.atan2(gammaImag, gammaReal);
  for (let i = 0; i <= 40; i++) {
    const posLambda = i / 20; // 0 to 2 wavelengths
    const betaZ = 2 * Math.PI * posLambda;
    const vMag = Math.sqrt(1 + gammaMag * gammaMag + 2 * gammaMag * Math.cos(phase - 2 * betaZ));
    standingWave.push({
      posLambda: Math.round(posLambda * 100) / 100,
      vMag: Math.round(vMag * 1000) / 1000,
    });
  }

  const sSweep: RfAnalysis["sSweep"] = [];
  for (let f = 1.0; f <= 4.01; f += 0.15) {
    const freqGhz = Math.round(f * 100) / 100;
    const dfS = (freqGhz - f0Cavity) / f0Cavity;
    const s21Lin = 1 / Math.sqrt(1 + (2 * qFactor * dfS) ** 2);
    const s11Lin = Math.max(0.02, Math.sqrt(Math.max(0, 1 - s21Lin * s21Lin)) * 0.9 + gammaMag * 0.1);
    sSweep.push({
      freqGhz,
      s11Db: Math.round(20 * Math.log10(s11Lin) * 10) / 10,
      s21Db: Math.round(20 * Math.log10(s21Lin) * 10) / 10,
    });
  }

  return {
    gammaMag: Math.round(gammaMag * 1000) / 1000,
    gammaReal: Math.round(gammaReal * 1000) / 1000,
    gammaImag: Math.round(gammaImag * 1000) / 1000,
    vswr,
    returnLossDb,
    s21CavityDb,
    wavelengthMm,
    standingWave,
    sSweep,
  };
}
