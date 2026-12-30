export type ModulationScheme = "ASK" | "FSK" | "BPSK" | "QPSK" | "QAM16";

export interface DigitalCommParams {
  scheme: ModulationScheme;
  ebN0Db: number; // 0 to 20 dB
  symbolRateKbps: number; // 10 to 500
}

export interface ConstellationPoint {
  i: number;
  q: number;
  refI: number;
  refQ: number;
}

export interface DigitalCommAnalysis {
  bitsPerSymbol: number;
  spectralEfficiencyBpsHz: number;
  theoreticalBer: number;
  constellation: ConstellationPoint[];
  berCurve: { ebN0Db: number; ber: number }[];
}

function erfcApprox(x: number): number {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const ans =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
    );
  return x >= 0 ? ans : 2 - ans;
}

function detGaussian(seed: number): number {
  const u1 = Math.max(1e-6, (Math.sin(seed * 12.9898 + 1.23) * 43758.5453) % 1);
  const u2 = (Math.sin(seed * 78.233 + 4.56) * 19341.123) % 1;
  const posU1 = u1 < 0 ? u1 + 1 : u1;
  const posU2 = u2 < 0 ? u2 + 1 : u2;
  return Math.sqrt(-2 * Math.log(Math.max(1e-5, posU1))) * Math.cos(2 * Math.PI * posU2);
}

export function analyzeDigitalComm(params: DigitalCommParams): DigitalCommAnalysis {
  const ebN0Lin = Math.pow(10, params.ebN0Db / 10);

  let bitsPerSymbol = 1;
  let ideals: [number, number][] = [
    [-1, 0],
    [1, 0],
  ];
  let theoreticalBer = 0.5 * erfcApprox(Math.sqrt(ebN0Lin));

  if (params.scheme === "ASK") {
    ideals = [
      [0.2, 0],
      [1.0, 0],
    ];
    theoreticalBer = 0.5 * erfcApprox(Math.sqrt(ebN0Lin * 0.5));
  } else if (params.scheme === "FSK") {
    ideals = [
      [1, 0],
      [0, 1],
    ];
    theoreticalBer = 0.5 * erfcApprox(Math.sqrt(ebN0Lin * 0.5));
  } else if (params.scheme === "QPSK") {
    bitsPerSymbol = 2;
    const s = 1 / Math.SQRT2;
    ideals = [
      [s, s],
      [-s, s],
      [-s, -s],
      [s, -s],
    ];
    theoreticalBer = 0.5 * erfcApprox(Math.sqrt(ebN0Lin));
  } else if (params.scheme === "QAM16") {
    bitsPerSymbol = 4;
    const levels = [-0.9, -0.3, 0.3, 0.9];
    ideals = [];
    for (const lvI of levels) {
      for (const lvQ of levels) {
        ideals.push([lvI, lvQ]);
      }
    }
    theoreticalBer = 0.375 * erfcApprox(Math.sqrt(0.4 * ebN0Lin));
  }

  const sigma = 1 / Math.sqrt(2 * ebN0Lin * bitsPerSymbol);
  const constellation: ConstellationPoint[] = [];
  for (let k = 0; k < 64; k++) {
    const [refI, refQ] = ideals[k % ideals.length];
    const nI = detGaussian(k * 2 + 1) * sigma;
    const nQ = detGaussian(k * 2 + 2) * sigma;
    constellation.push({
      i: Math.round((refI + nI) * 1000) / 1000,
      q: Math.round((refQ + nQ) * 1000) / 1000,
      refI,
      refQ,
    });
  }

  const berCurve: DigitalCommAnalysis["berCurve"] = [];
  for (let db = 0; db <= 16; db += 2) {
    const lin = Math.pow(10, db / 10);
    const b =
      params.scheme === "QAM16"
        ? 0.375 * erfcApprox(Math.sqrt(0.4 * lin))
        : params.scheme === "ASK" || params.scheme === "FSK"
        ? 0.5 * erfcApprox(Math.sqrt(0.5 * lin))
        : 0.5 * erfcApprox(Math.sqrt(lin));
    berCurve.push({ ebN0Db: db, ber: Math.max(1e-6, Math.round(b * 1e6) / 1e6) });
  }

  return {
    bitsPerSymbol,
    spectralEfficiencyBpsHz: bitsPerSymbol,
    theoreticalBer: Math.max(1e-6, Math.round(theoreticalBer * 1e6) / 1e6),
    constellation,
    berCurve,
  };
}
