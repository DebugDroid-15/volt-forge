export type AntennaType = "DIPOLE" | "MONOPOLE" | "YAGI_UDA" | "PATCH";

export interface AntennaParams {
  type: AntennaType;
  frequencyGhz: number; // 1.0 to 5.0
  lengthLambda: number; // 0.25 to 0.75
  yagiDirectors: number; // 1 to 6
  polarization: "LINEAR_V" | "LINEAR_H" | "CIRCULAR";
}

export interface AntennaAnalysis {
  gainDbi: number;
  directivityDbi: number;
  s11Db: number;
  beamwidthDeg: number;
  radiationPattern: { angleDeg: number; gainNorm: number }[];
  s11Sweep: { freqGhz: number; s11Db: number }[];
}

export function analyzeAntenna(params: AntennaParams): AntennaAnalysis {
  const targetLen = params.type === "MONOPOLE" ? 0.25 : 0.5;
  const mismatch = Math.abs(params.lengthLambda - targetLen);

  let directivityDbi = 2.15;
  let beamwidthDeg = 78;

  if (params.type === "MONOPOLE") {
    directivityDbi = 5.15;
    beamwidthDeg = 68;
  } else if (params.type === "YAGI_UDA") {
    directivityDbi = 5.5 + params.yagiDirectors * 1.15;
    beamwidthDeg = Math.max(24, 62 - params.yagiDirectors * 6);
  } else if (params.type === "PATCH") {
    directivityDbi = 6.8;
    beamwidthDeg = 64;
  }

  const efficiencyPenaltyDb = mismatch * 4.5;
  const gainDbi = Math.round((directivityDbi - 0.35 - efficiencyPenaltyDb) * 100) / 100;
  const s11Db = Math.round((-26 + mismatch * 65) * 10) / 10;

  const radiationPattern: AntennaAnalysis["radiationPattern"] = [];
  for (let deg = 0; deg <= 360; deg += 10) {
    const rad = (deg * Math.PI) / 180;
    let mag = 0;
    if (params.type === "DIPOLE" || params.type === "MONOPOLE") {
      mag = Math.abs(Math.sin(rad));
    } else if (params.type === "YAGI_UDA") {
      const fwd = Math.max(0, Math.cos(rad));
      const back = Math.max(0, -Math.cos(rad)) * 0.22;
      mag = Math.pow(fwd, 1 + params.yagiDirectors * 0.45) + back;
    } else {
      // Microstrip Patch broadside lobe
      mag = Math.max(0.08, Math.pow(Math.max(0, Math.cos(rad)), 1.6));
    }
    radiationPattern.push({
      angleDeg: deg,
      gainNorm: Math.round(Math.min(1, mag) * 1000) / 1000,
    });
  }

  const s11Sweep: AntennaAnalysis["s11Sweep"] = [];
  for (let f = 1.4; f <= 3.41; f += 0.1) {
    const freqGhz = Math.round(f * 100) / 100;
    const df = Math.abs(freqGhz - params.frequencyGhz) / params.frequencyGhz;
    const val = Math.min(-1, s11Db + df * 55);
    s11Sweep.push({ freqGhz, s11Db: Math.round(val * 10) / 10 });
  }

  return {
    gainDbi,
    directivityDbi: Math.round(directivityDbi * 100) / 100,
    s11Db: Math.min(-1, s11Db),
    beamwidthDeg,
    radiationPattern,
    s11Sweep,
  };
}
