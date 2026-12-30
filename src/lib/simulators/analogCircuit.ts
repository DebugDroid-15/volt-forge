export type AnalogTopology = "RC_LOWPASS" | "RC_HIGHPASS" | "RLC_SERIES" | "OPAMP_INVERTING";

export interface AnalogParams {
  topology: AnalogTopology;
  resistanceOhm: number; // 100 to 10000
  capacitanceUf: number; // 0.1 to 100 uF
  inductanceMh: number; // 1 to 100 mH
  amplitudeV: number; // 1 to 10 V
  frequencyHz: number; // 10 to 5000 Hz
  feedbackResistorOhm: number; // for op-amp
}

export interface AnalogPoint {
  timeMs: number;
  vin: number;
  vout: number;
}

export interface BodePoint {
  freqHz: number;
  gainDb: number;
  phaseDeg: number;
}

export interface AnalogAnalysis {
  cutoffFreqHz: number;
  resonantFreqHz: number | null;
  dampingRatio: number | null;
  qualityFactor: number | null;
  gainAtFreqDb: number;
  phaseAtFreqDeg: number;
  waveform: AnalogPoint[];
  bode: BodePoint[];
}

export function analyzeAnalogCircuit(params: AnalogParams): AnalogAnalysis {
  const R = Math.max(10, params.resistanceOhm);
  const C = Math.max(1e-9, params.capacitanceUf * 1e-6);
  const L = Math.max(1e-6, params.inductanceMh * 1e-3);
  const Rf = Math.max(100, params.feedbackResistorOhm);
  const omega = 2 * Math.PI * params.frequencyHz;

  const evalTransfer = (w: number): { mag: number; phaseDeg: number } => {
    if (params.topology === "RC_LOWPASS") {
      const rcw = R * C * w;
      const mag = 1 / Math.sqrt(1 + rcw * rcw);
      const phaseDeg = (-Math.atan(rcw) * 180) / Math.PI;
      return { mag, phaseDeg };
    }
    if (params.topology === "RC_HIGHPASS") {
      const rcw = R * C * w;
      const mag = rcw / Math.sqrt(1 + rcw * rcw);
      const phaseDeg = (Math.atan(1 / Math.max(1e-9, rcw)) * 180) / Math.PI;
      return { mag, phaseDeg };
    }
    if (params.topology === "RLC_SERIES") {
      // Output across R (bandpass)
      const xl = w * L;
      const xc = 1 / (w * C);
      const x = xl - xc;
      const z = Math.sqrt(R * R + x * x);
      const mag = R / z;
      const phaseDeg = (-Math.atan2(x, R) * 180) / Math.PI;
      return { mag, phaseDeg };
    }
    // OPAMP_INVERTING with single-pole rolloff around 15 kHz for realism
    const dcGain = Rf / R;
    const poleW = 2 * Math.PI * 15000;
    const mag = Math.min(12 / Math.max(0.5, params.amplitudeV), dcGain / Math.sqrt(1 + (w / poleW) ** 2));
    const phaseDeg = -180 - (Math.atan(w / poleW) * 180) / Math.PI;
    return { mag, phaseDeg };
  };

  const current = evalTransfer(omega);
  const gainAtFreqDb = Math.round(20 * Math.log10(Math.max(1e-5, current.mag)) * 100) / 100;
  const phaseAtFreqDeg = Math.round(current.phaseDeg * 10) / 10;

  const cutoffFreqHz =
    params.topology === "OPAMP_INVERTING"
      ? 15000
      : Math.round((1 / (2 * Math.PI * R * C)) * 10) / 10;

  let resonantFreqHz: number | null = null;
  let dampingRatio: number | null = null;
  let qualityFactor: number | null = null;

  if (params.topology === "RLC_SERIES") {
    resonantFreqHz = Math.round((1 / (2 * Math.PI * Math.sqrt(L * C))) * 10) / 10;
    dampingRatio = Math.round(((R / 2) * Math.sqrt(C / L)) * 1000) / 1000;
    qualityFactor = Math.round(((1 / R) * Math.sqrt(L / C)) * 100) / 100;
  }

  // Generate 2 cycles of waveform
  const periodMs = 1000 / Math.max(1, params.frequencyHz);
  const totalMs = periodMs * 2;
  const steps = 64;
  const phaseRad = (current.phaseDeg * Math.PI) / 180;
  const waveform: AnalogPoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const tMs = (i / steps) * totalMs;
    const tSec = tMs / 1000;
    const vin = params.amplitudeV * Math.sin(omega * tSec);
    const vout = Math.max(-12, Math.min(12, params.amplitudeV * current.mag * Math.sin(omega * tSec + phaseRad)));
    waveform.push({
      timeMs: Math.round(tMs * 1000) / 1000,
      vin: Math.round(vin * 1000) / 1000,
      vout: Math.round(vout * 1000) / 1000,
    });
  }

  const bodeFreqs = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000];
  const bode: BodePoint[] = bodeFreqs.map((f) => {
    const res = evalTransfer(2 * Math.PI * f);
    return {
      freqHz: f,
      gainDb: Math.round(20 * Math.log10(Math.max(1e-5, res.mag)) * 10) / 10,
      phaseDeg: Math.round(res.phaseDeg * 10) / 10,
    };
  });

  return {
    cutoffFreqHz,
    resonantFreqHz,
    dampingRatio,
    qualityFactor,
    gainAtFreqDb,
    phaseAtFreqDeg,
    waveform,
    bode,
  };
}
