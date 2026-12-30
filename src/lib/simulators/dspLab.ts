export type DspFilterType = "FIR_HAMMING" | "FIR_RECT" | "IIR_EXPONENTIAL";

export interface DspParams {
  filterType: DspFilterType;
  tapCount: number; // 5 to 21 odd
  cutoffNorm: number; // 0.05 to 0.45
  quantBits: number; // 4 to 14 bits
  signalFreqNorm: number; // 0.05 to 0.4
}

export interface DspAnalysis {
  sqnrDb: number;
  samples: { n: number; input: number; filtered: number }[];
  freqResponse: { freqNorm: number; magDb: number }[];
}

export function analyzeDsp(params: DspParams): DspAnalysis {
  const N = 48;
  const sqnrDb = Math.round((6.02 * params.quantBits + 1.76) * 10) / 10;
  const levels = Math.pow(2, params.quantBits - 1);

  // Build FIR kernel
  const M = params.tapCount;
  const half = Math.floor(M / 2);
  const kernel: number[] = [];
  let sumK = 0;

  for (let i = 0; i < M; i++) {
    const k = i - half;
    const sinc =
      k === 0
        ? 2 * params.cutoffNorm
        : Math.sin(2 * Math.PI * params.cutoffNorm * k) / (Math.PI * k);
    const win =
      params.filterType === "FIR_HAMMING"
        ? 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / Math.max(1, M - 1))
        : 1;
    const w = sinc * win;
    kernel.push(w);
    sumK += w;
  }
  const normKernel = kernel.map((v) => v / Math.max(1e-6, sumK));

  const raw: number[] = [];
  for (let n = 0; n < N; n++) {
    const clean =
      0.7 * Math.sin(2 * Math.PI * params.signalFreqNorm * n) +
      0.35 * Math.sin(2 * Math.PI * 0.42 * n); // high-freq interference
    const quant = Math.round(clean * levels) / levels;
    raw.push(quant);
  }

  const samples: DspAnalysis["samples"] = [];
  let iirPrev = 0;
  const alpha = Math.min(0.95, Math.max(0.05, params.cutoffNorm * 2));

  for (let n = 0; n < N; n++) {
    let filtered = 0;
    if (params.filterType === "IIR_EXPONENTIAL") {
      iirPrev = alpha * raw[n] + (1 - alpha) * iirPrev;
      filtered = iirPrev;
    } else {
      for (let i = 0; i < M; i++) {
        const idx = n - (i - half);
        if (idx >= 0 && idx < N) filtered += raw[idx] * normKernel[i];
      }
    }
    samples.push({
      n,
      input: Math.round(raw[n] * 1000) / 1000,
      filtered: Math.round(filtered * 1000) / 1000,
    });
  }

  const freqResponse: DspAnalysis["freqResponse"] = [];
  for (let bin = 0; bin <= 20; bin++) {
    const f = (bin / 20) * 0.5;
    let re = 0;
    let im = 0;
    if (params.filterType === "IIR_EXPONENTIAL") {
      const w = 2 * Math.PI * f;
      const num = alpha;
      const denR = 1 - (1 - alpha) * Math.cos(w);
      const denI = (1 - alpha) * Math.sin(w);
      const mag = num / Math.sqrt(denR * denR + denI * denI);
      freqResponse.push({
        freqNorm: Math.round(f * 100) / 100,
        magDb: Math.round(20 * Math.log10(Math.max(1e-4, mag)) * 10) / 10,
      });
    } else {
      for (let i = 0; i < M; i++) {
        const angle = 2 * Math.PI * f * i;
        re += normKernel[i] * Math.cos(angle);
        im -= normKernel[i] * Math.sin(angle);
      }
      const mag = Math.sqrt(re * re + im * im);
      freqResponse.push({
        freqNorm: Math.round(f * 100) / 100,
        magDb: Math.round(20 * Math.log10(Math.max(1e-4, mag)) * 10) / 10,
      });
    }
  }

  return { sqnrDb, samples, freqResponse };
}
