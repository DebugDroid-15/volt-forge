export type SignalMode = "BASEBAND" | "SAMPLING" | "AM_MOD" | "FM_MOD" | "FILTERING";
export type WaveformType = "SINE" | "SQUARE" | "CHIRP";

export interface SignalParams {
  mode: SignalMode;
  waveform: WaveformType;
  signalFreqHz: number; // 2 to 40 Hz
  samplingFreqHz: number; // 10 to 120 Hz
  carrierFreqHz: number; // 20 to 80 Hz
  modulationIndex: number; // 0.1 to 2.0
  noiseLevel: number; // 0 to 0.8
  filterWindow: number; // 1 to 15 samples
}

export interface SignalSample {
  tMs: number;
  original: number;
  processed: number;
  sampled?: number;
}

export interface SpectrumBin {
  freqHz: number;
  magnitude: number;
}

export interface SignalAnalysis {
  nyquistFreqHz: number;
  isAliasing: boolean;
  apparentAliasedFreqHz: number;
  snrEstimateDb: number;
  samples: SignalSample[];
  spectrum: SpectrumBin[];
}

function deterministicNoise(index: number): number {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

export function analyzeSignals(params: SignalParams): SignalAnalysis {
  const N = 64;
  const durationSec = 0.5;
  const dt = durationSec / N;
  const nyquistFreqHz = params.signalFreqHz * 2;
  const isAliasing = params.samplingFreqHz < nyquistFreqHz;

  // Compute folded alias frequency
  const k = Math.round(params.signalFreqHz / Math.max(1, params.samplingFreqHz));
  const apparentAliasedFreqHz = Math.round(Math.abs(params.signalFreqHz - k * params.samplingFreqHz) * 10) / 10;

  const evalWave = (t: number): number => {
    const phase = 2 * Math.PI * params.signalFreqHz * t;
    if (params.waveform === "SQUARE") {
      return Math.sin(phase) >= 0 ? 1 : -1;
    }
    if (params.waveform === "CHIRP") {
      const fInst = params.signalFreqHz * (0.5 + t / durationSec);
      return Math.sin(2 * Math.PI * fInst * t);
    }
    return Math.sin(phase);
  };

  const rawSamples: number[] = [];
  const noisySamples: number[] = [];

  for (let i = 0; i < N; i++) {
    const t = i * dt;
    const base = evalWave(t);
    const noise = deterministicNoise(i) * params.noiseLevel;
    rawSamples.push(base);
    noisySamples.push(base + noise);
  }

  const samples: SignalSample[] = [];
  const w = Math.max(1, Math.min(15, params.filterWindow));

  for (let i = 0; i < N; i++) {
    const t = i * dt;
    const original = rawSamples[i];
    let processed = noisySamples[i];

    if (params.mode === "AM_MOD") {
      processed = (1 + params.modulationIndex * 0.5 * original) * Math.cos(2 * Math.PI * params.carrierFreqHz * t);
    } else if (params.mode === "FM_MOD") {
      processed = Math.cos(
        2 * Math.PI * params.carrierFreqHz * t + params.modulationIndex * 2.5 * original
      );
    } else if (params.mode === "FILTERING") {
      let sum = 0;
      let count = 0;
      const half = Math.floor(w / 2);
      for (let j = i - half; j <= i + half; j++) {
        if (j >= 0 && j < N) {
          sum += noisySamples[j];
          count++;
        }
      }
      processed = sum / Math.max(1, count);
    } else if (params.mode === "SAMPLING") {
      // Sample-and-hold reconstruction at samplingFreqHz
      const samplePeriod = 1 / Math.max(1, params.samplingFreqHz);
      const heldT = Math.floor(t / samplePeriod) * samplePeriod;
      processed = evalWave(heldT);
    }

    samples.push({
      tMs: Math.round(t * 1000 * 10) / 10,
      original: Math.round(original * 1000) / 1000,
      processed: Math.round(processed * 1000) / 1000,
    });
  }

  // Real-valued DFT up to N/2 bins
  const spectrum: SpectrumBin[] = [];
  const fsEffective = N / durationSec; // 128 Hz
  for (let bin = 0; bin < N / 2; bin++) {
    let re = 0;
    let im = 0;
    for (let n = 0; n < N; n++) {
      const angle = (2 * Math.PI * bin * n) / N;
      re += samples[n].processed * Math.cos(angle);
      im -= samples[n].processed * Math.sin(angle);
    }
    const mag = Math.sqrt(re * re + im * im) / (N / 2);
    spectrum.push({
      freqHz: Math.round((bin * fsEffective) / N),
      magnitude: Math.round(mag * 1000) / 1000,
    });
  }

  const snrEstimateDb =
    params.noiseLevel <= 0.01
      ? 42
      : Math.round(20 * Math.log10(1 / params.noiseLevel) * 10) / 10;

  return {
    nyquistFreqHz,
    isAliasing,
    apparentAliasedFreqHz,
    snrEstimateDb,
    samples,
    spectrum,
  };
}
