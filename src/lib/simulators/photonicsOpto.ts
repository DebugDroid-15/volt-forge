export type OptoDevice = "LED" | "LASER_DIODE" | "PHOTODIODE" | "WAVEGUIDE";

export interface PhotonicsParams {
  device: OptoDevice;
  bandgapEv: number; // 1.1 to 3.4 eV
  driveCurrentMa: number; // 0 to 60 mA
  coreIndexN1: number; // 1.45 to 1.75
  claddingIndexN2: number; // 1.35 to 1.44
}

export interface PhotonicsAnalysis {
  wavelengthNm: number;
  emissionColorHex: string;
  opticalPowerMw: number;
  numericalAperture: number;
  criticalAngleDeg: number;
  liCurve: { currentMa: number; powerMw: number }[];
}

function wavelengthToHex(nm: number): string {
  if (nm < 450) return "#6366f1";
  if (nm < 495) return "#06b6d4";
  if (nm < 570) return "#10b981";
  if (nm < 595) return "#eab308";
  if (nm < 620) return "#f97316";
  if (nm <= 750) return "#ef4444";
  return "#991b1b";
}

export function analyzePhotonics(params: PhotonicsParams): PhotonicsAnalysis {
  const wavelengthNm = Math.round(1240 / Math.max(0.8, params.bandgapEv));
  const emissionColorHex = wavelengthToHex(wavelengthNm);

  const ithMa = 15;
  const slopeEff = 0.45;
  let opticalPowerMw = 0;
  if (params.device === "LASER_DIODE") {
    opticalPowerMw =
      params.driveCurrentMa <= ithMa
        ? params.driveCurrentMa * 0.02
        : 0.3 + (params.driveCurrentMa - ithMa) * slopeEff;
  } else if (params.device === "LED") {
    opticalPowerMw = params.driveCurrentMa * 0.16;
  } else {
    opticalPowerMw = params.driveCurrentMa * 0.22;
  }

  const n1 = Math.max(params.claddingIndexN2 + 0.02, params.coreIndexN1);
  const n2 = params.claddingIndexN2;
  const numericalAperture = Math.round(Math.sqrt(n1 * n1 - n2 * n2) * 1000) / 1000;
  const criticalAngleDeg = Math.round(((Math.asin(n2 / n1) * 180) / Math.PI) * 10) / 10;

  const liCurve: PhotonicsAnalysis["liCurve"] = [];
  for (let i = 0; i <= 60; i += 5) {
    const p =
      params.device === "LASER_DIODE"
        ? i <= ithMa
          ? i * 0.02
          : 0.3 + (i - ithMa) * slopeEff
        : i * 0.16;
    liCurve.push({ currentMa: i, powerMw: Math.round(p * 100) / 100 });
  }

  return {
    wavelengthNm,
    emissionColorHex,
    opticalPowerMw: Math.round(opticalPowerMw * 100) / 100,
    numericalAperture,
    criticalAngleDeg,
    liCurve,
  };
}
