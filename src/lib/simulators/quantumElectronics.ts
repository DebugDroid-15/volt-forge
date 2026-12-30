export interface QuantumParams {
  wellWidthNm: number; // 2.0 to 10.0 nm
  barrierHeightEv: number; // 0.5 to 2.5 eV
  barrierWidthNm: number; // 0.5 to 3.0 nm
  electronEnergyEv: number; // 0.1 to 2.0 eV
}

export interface QuantumAnalysis {
  groundStateE1Ev: number;
  boundStatesCount: number;
  energyLevelsEv: number[];
  tunnelingProbPct: number;
  wavefunction: { xNm: number; psi1: number; psi2: number; potential: number }[];
  dosCurve: { energyEv: number; dos2D: number }[];
}

export function analyzeQuantum(params: QuantumParams): QuantumAnalysis {
  // Infinite/finite well educational energy levels: E_n = (h^2 * n^2) / (8 * m_eff * L^2)
  // Using GaAs-like m_eff = 0.067 * m0 -> coefficient ~ 5.61 / L_nm^2 eV
  const coeff = 5.61 / (params.wellWidthNm * params.wellWidthNm);
  const energyLevelsEv: number[] = [];
  for (let n = 1; n <= 5; n++) {
    const en = coeff * n * n;
    if (en < params.barrierHeightEv) {
      energyLevelsEv.push(Math.round(en * 1000) / 1000);
    }
  }
  const groundStateE1Ev = energyLevelsEv[0] ?? Math.round(coeff * 1000) / 1000;
  const boundStatesCount = energyLevelsEv.length;

  // WKB / rectangular barrier tunneling probability T(E)
  let tunnelingProbPct = 100;
  if (params.electronEnergyEv < params.barrierHeightEv) {
    const diff = params.barrierHeightEv - params.electronEnergyEv;
    const kappa = 1.32 * Math.sqrt(diff); // nm^-1 educational effective mass scaling
    const t = Math.exp(-2 * kappa * params.barrierWidthNm);
    tunnelingProbPct = Math.round(Math.min(99.9, Math.max(0.01, t * 100)) * 100) / 100;
  }

  const wavefunction: QuantumAnalysis["wavefunction"] = [];
  for (let i = 0; i <= 40; i++) {
    const xNm = Math.round(((i / 40) * params.wellWidthNm) * 100) / 100;
    const norm = i / 40;
    wavefunction.push({
      xNm,
      psi1: Math.round(Math.sin(Math.PI * norm) * 1000) / 1000,
      psi2: Math.round(Math.sin(2 * Math.PI * norm) * 1000) / 1000,
      potential: i === 0 || i === 40 ? params.barrierHeightEv : 0,
    });
  }

  const dosCurve: QuantumAnalysis["dosCurve"] = [];
  for (let e = 0; e <= 2.01; e += 0.1) {
    const energyEv = Math.round(e * 100) / 100;
    const steps = energyLevelsEv.filter((lvl) => energyEv >= lvl).length;
    dosCurve.push({ energyEv, dos2D: steps });
  }

  return {
    groundStateE1Ev,
    boundStatesCount,
    energyLevelsEv,
    tunnelingProbPct,
    wavefunction,
    dosCurve,
  };
}
