import { MosfetParams, MosfetResult, OperatingRegion } from "@/types/simulations";

const EPSILON_OX = 3.9 * 8.854e-12; // F/m for SiO2
const MU_N = 0.045; // m^2 / (V*s) educational electron mobility
const MU_P = 0.018; // m^2 / (V*s) educational hole mobility

/**
 * Simplified educational Square-Law MOSFET model (Level-1 Shichman-Hodges style)
 * with oxide-thickness Vth sensitivity and channel-length modulation lambda.
 * Clearly NOT industrial TCAD/BSIM4.
 */
export function evaluateMosfet(params: MosfetParams): MosfetResult {
  const { type, vgs, vds, vthBase, oxideThicknessNm, widthUm, lengthUm, temperatureK } = params;

  const toxM = Math.max(1.5, oxideThicknessNm) * 1e-9;
  const cox = EPSILON_OX / toxM; // F/m^2

  // Temperature shift (~ -1.8 mV/K) & oxide thickness adjustment around 10 nm nominal
  const tempShift = -0.0018 * (temperatureK - 300);
  const toxShift = 0.022 * (oxideThicknessNm - 10);
  const vthMag = Math.max(0.2, vthBase + toxShift + tempShift);
  const vthEffective = type === "NMOS" ? vthMag : -vthMag;

  // Polarity-normalized voltages
  const vgsEff = type === "NMOS" ? vgs : -vgs;
  const vdsEff = Math.max(0, type === "NMOS" ? vds : Math.abs(vds));
  const vov = vgsEff - vthMag;

  const mu = type === "NMOS" ? MU_N : MU_P;
  const kPrime = mu * cox; // A/V^2
  const wOverL = widthUm / Math.max(0.1, lengthUm);
  const beta = kPrime * wOverL;
  const lambda = 0.04 / Math.max(0.25, lengthUm); // channel-length modulation

  let region: OperatingRegion = "CUTOFF";
  let idAmps = 0;
  let gmAmpsPerV = 0;

  if (vov <= 0) {
    region = "CUTOFF";
    // Tiny educational subthreshold leakage
    idAmps = 1e-7 * Math.exp(vov / 0.08);
    gmAmpsPerV = 0;
  } else if (vdsEff < vov) {
    region = "LINEAR";
    idAmps = beta * (vov * vdsEff - 0.5 * vdsEff * vdsEff) * (1 + lambda * vdsEff);
    gmAmpsPerV = beta * vdsEff;
  } else {
    region = "SATURATION";
    idAmps = 0.5 * beta * vov * vov * (1 + lambda * vdsEff);
    gmAmpsPerV = beta * vov * (1 + lambda * vdsEff);
  }

  const channelStrength = vov <= 0 ? 0 : Math.min(1, vov / 3.0);
  const pinchOffFactor =
    vov <= 0 ? 0 : Math.min(1, vdsEff / Math.max(0.1, vov));
  const depletionWidthNm = Math.round(
    (28 + Math.sqrt(Math.max(0, vdsEff + 0.7)) * 26) * 10
  ) / 10;

  return {
    region,
    vthEffective: Math.round(vthEffective * 1000) / 1000,
    vov: Math.round(vov * 1000) / 1000,
    idMa: Math.round(idAmps * 1000 * 1000) / 1000,
    gmMs: Math.round(gmAmpsPerV * 1000 * 100) / 100,
    channelStrength,
    pinchOffFactor,
    depletionWidthNm,
  };
}

export function generateMosfetIVCurve(params: MosfetParams) {
  const points: { vds: number; idVgs1: number; idVgs2: number; idVgs3: number }[] = [];
  const vgsLevels = params.type === "NMOS" ? [1.5, 2.5, 3.5] : [-1.5, -2.5, -3.5];

  for (let v = 0; v <= 5.01; v += 0.25) {
    const vds = Math.round(v * 100) / 100;
    const r1 = evaluateMosfet({ ...params, vgs: vgsLevels[0], vds });
    const r2 = evaluateMosfet({ ...params, vgs: vgsLevels[1], vds });
    const r3 = evaluateMosfet({ ...params, vgs: vgsLevels[2], vds });
    points.push({
      vds,
      idVgs1: r1.idMa,
      idVgs2: r2.idMa,
      idVgs3: r3.idMa,
    });
  }
  return { points, vgsLevels };
}

export interface DiodePoint {
  voltage: number;
  currentMa: number;
}

/**
 * Simplified Shockley PN Junction Diode I-V curve generator.
 */
export function generateDiodeCurve(
  idealityFactor: number,
  temperatureK: number,
  seriesResistanceOhm: number
): DiodePoint[] {
  const vt = (1.380649e-23 * temperatureK) / 1.602176e-19;
  const isAmps = 1e-12 * Math.pow(temperatureK / 300, 3);
  const points: DiodePoint[] = [];

  for (let v = -2.0; v <= 1.11; v += 0.05) {
    const voltage = Math.round(v * 100) / 100;
    let currentAmps = 0;
    if (voltage < -1.8) {
      // Educational reverse breakdown knee
      currentAmps = -isAmps - (Math.abs(voltage) - 1.8) * 0.015;
    } else {
      const raw = isAmps * (Math.exp(Math.min(28, voltage / (idealityFactor * vt))) - 1);
      // Series resistance limiting
      const maxCurrent = voltage > 0 ? voltage / Math.max(5, seriesResistanceOhm) : 1;
      currentAmps = Math.min(raw, maxCurrent);
    }
    points.push({
      voltage,
      currentMa: Math.round(currentAmps * 1000 * 1000) / 1000,
    });
  }
  return points;
}
