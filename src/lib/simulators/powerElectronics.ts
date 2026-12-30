export type PowerTopology = "BUCK" | "BOOST" | "BUCK_BOOST" | "INVERTER";

export interface PowerParams {
  topology: PowerTopology;
  vinV: number; // 12 to 48 V
  dutyCycle: number; // 0.1 to 0.85
  switchingFreqKhz: number; // 20 to 250 kHz
  inductanceUh: number; // 20 to 300 uH
  loadResistanceOhm: number; // 5 to 50 Ohm
}

export interface PowerAnalysis {
  voutV: number;
  iLoadA: number;
  inductorRippleA: number;
  conductionLossW: number;
  switchingLossW: number;
  efficiencyPct: number;
  waveform: { tUs: number; vSw: number; iL: number }[];
}

export function analyzePowerConverter(params: PowerParams): PowerAnalysis {
  const { topology, vinV, dutyCycle: d, switchingFreqKhz, inductanceUh, loadResistanceOhm } = params;
  const fSw = switchingFreqKhz * 1e3;
  const L = inductanceUh * 1e-6;

  let voutV = vinV * d;
  if (topology === "BOOST") {
    voutV = vinV / Math.max(0.15, 1 - d);
  } else if (topology === "BUCK_BOOST") {
    voutV = (vinV * d) / Math.max(0.15, 1 - d);
  } else if (topology === "INVERTER") {
    voutV = vinV * (2 * d - 1);
  }

  const vMag = Math.abs(voutV);
  const iLoadA = vMag / Math.max(1, loadResistanceOhm);
  const pOut = vMag * iLoadA;

  const vLOn = topology === "BUCK" ? Math.max(1, vinV - vMag) : vinV;
  const inductorRippleA = (vLOn * d) / Math.max(1e-6, L * fSw);

  const rdsOn = 0.045;
  const conductionLossW = iLoadA * iLoadA * rdsOn * 1.4;
  const switchingLossW = 0.5 * vinV * iLoadA * 40e-9 * fSw;
  const totalLoss = conductionLossW + switchingLossW + 0.15;
  const efficiencyPct =
    pOut > 0 ? Math.min(98.5, Math.max(40, (pOut / (pOut + totalLoss)) * 100)) : 0;

  const periodUs = 1000 / switchingFreqKhz;
  const waveform: PowerAnalysis["waveform"] = [];
  for (let i = 0; i <= 40; i++) {
    const frac = (i % 20) / 20;
    const tUs = Math.round(((i / 20) * periodUs) * 100) / 100;
    const isOn = frac < d;
    const vSw = isOn ? vinV : 0;
    const iL =
      topology === "INVERTER"
        ? iLoadA * Math.sin((i / 40) * 2 * Math.PI)
        : iLoadA + (isOn ? (frac / d - 0.5) : (0.5 - (frac - d) / Math.max(0.05, 1 - d))) * inductorRippleA;
    waveform.push({
      tUs,
      vSw: Math.round(vSw * 100) / 100,
      iL: Math.round(iL * 1000) / 1000,
    });
  }

  return {
    voutV: Math.round(voutV * 100) / 100,
    iLoadA: Math.round(iLoadA * 100) / 100,
    inductorRippleA: Math.round(inductorRippleA * 1000) / 1000,
    conductionLossW: Math.round(conductionLossW * 100) / 100,
    switchingLossW: Math.round(switchingLossW * 100) / 100,
    efficiencyPct: Math.round(efficiencyPct * 10) / 10,
    waveform,
  };
}
