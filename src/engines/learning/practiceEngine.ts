import { ALL_COURSES } from "@/data/courses";
import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { makeChapterKey } from "./progressEngine";

export interface ParameterizedProblem {
  id: string;
  courseId: string;
  courseCode: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  formula: string;
  solutionSteps: string[];
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleWithCorrect<T>(correct: T, distractors: T[]): { options: T[]; correctIndex: number } {
  const unique = Array.from(new Set([correct, ...distractors])).slice(0, 4);
  while (unique.length < 4) {
    unique.push(correct);
  }
  const indexed = unique.map((item, idx) => ({ item, isCorrect: idx === 0 }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  return {
    options: indexed.map((x) => x.item),
    correctIndex: indexed.findIndex((x) => x.isCorrect),
  };
}

/**
 * Generates fresh randomized numerical engineering problems across the 20-lab curriculum.
 */
export function generateParameterizedProblem(seedIndex?: number): ParameterizedProblem {
  const generators: (() => ParameterizedProblem)[] = [
    // 1. Rayleigh Lithography Resolution
    () => {
      const wavelengths = [193, 248, 365];
      const lam = wavelengths[randInt(0, wavelengths.length - 1)];
      const na = Number((0.5 + randInt(1, 4) * 0.1).toFixed(2));
      const k1 = 0.4;
      const res = (k1 * lam) / na;
      const ans = `${res.toFixed(1)} nm`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(res * 1.45).toFixed(1)} nm`,
        `${(res * 0.65).toFixed(1)} nm`,
        `${(lam / na).toFixed(1)} nm`,
      ]);
      return {
        id: `param-litho-${Date.now()}`,
        courseId: "silicon-foundry",
        courseCode: "LAB-01",
        topic: "Rayleigh Photolithographic Resolution",
        prompt: `An optical stepper operates at λ = ${lam} nm with lens NA = ${na.toFixed(2)} and process factor k₁ = ${k1}. What is the minimum resolvable half-pitch R?`,
        options,
        correctIndex,
        formula: "R = k₁ · λ / NA",
        solutionSteps: [
          `Substitute λ = ${lam} nm, k₁ = ${k1}, NA = ${na.toFixed(2)}`,
          `R = (${k1} × ${lam}) / ${na.toFixed(2)} = ${res.toFixed(1)} nm`,
        ],
      };
    },
    // 2. MOSFET Saturation Drain Current
    () => {
      const knPrime = randInt(12, 25) * 10; // µA/V²
      const wl = randInt(4, 12);
      const vgs = Number((1.5 + randInt(1, 5) * 0.2).toFixed(1));
      const vth = 0.7;
      const vov = vgs - vth;
      const idMa = (0.5 * (knPrime * 1e-3) * wl * vov * vov);
      const ans = `${idMa.toFixed(2)} mA`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(idMa * 2).toFixed(2)} mA`,
        `${(idMa * 0.5).toFixed(2)} mA`,
        `${(0.5 * (knPrime * 1e-3) * wl * vgs * vgs).toFixed(2)} mA`,
      ]);
      return {
        id: `param-mosfet-${Date.now()}`,
        courseId: "device-physics",
        courseCode: "LAB-02",
        topic: "NMOS Saturation Drain Current",
        prompt: `An NMOS transistor (μₙC_ox = ${knPrime} µA/V², W/L = ${wl}, V_th = ${vth} V) is biased in saturation at V_GS = ${vgs} V (λ = 0). Compute I_D.`,
        options,
        correctIndex,
        formula: "I_D = ½ μₙC_ox (W/L) (V_GS − V_th)²",
        solutionSteps: [
          `Overdrive voltage V_ov = ${vgs} − ${vth} = ${vov.toFixed(2)} V`,
          `I_D = 0.5 × ${knPrime} µA/V² × ${wl} × (${vov.toFixed(2)})² = ${idMa.toFixed(2)} mA`,
        ],
      };
    },
    // 3. Buck Converter CCM Output Voltage
    () => {
      const vin = randInt(2, 6) * 6; // 12..36 V
      const d = Number((0.25 + randInt(0, 4) * 0.1).toFixed(2));
      const vout = vin * d;
      const ans = `${vout.toFixed(2)} V`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(vin / (1 - d)).toFixed(2)} V`,
        `${(vin * (1 - d)).toFixed(2)} V`,
        `${(vin / d).toFixed(2)} V`,
      ]);
      return {
        id: `param-buck-${Date.now()}`,
        courseId: "power-electronics",
        courseCode: "LAB-13",
        topic: "Ideal CCM Buck Converter Voltage",
        prompt: `An ideal synchronous Buck converter operates in Continuous Conduction Mode (CCM) from V_in = ${vin} V at duty cycle D = ${d.toFixed(2)}. What is V_out?`,
        options,
        correctIndex,
        formula: "V_out = D · V_in",
        solutionSteps: [`V_out = ${d.toFixed(2)} × ${vin} V = ${vout.toFixed(2)} V`],
      };
    },
    // 4. Package Junction Temperature
    () => {
      const ta = randInt(4, 11) * 5; // 20..55 C
      const p = Number((1.5 + randInt(1, 6) * 0.5).toFixed(1));
      const rth = randInt(10, 26);
      const tj = ta + p * rth;
      const ans = `${tj.toFixed(1)} °C`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(p * rth).toFixed(1)} °C`,
        `${(ta + p + rth).toFixed(1)} °C`,
        `${(tj + 18).toFixed(1)} °C`,
      ]);
      return {
        id: `param-tj-${Date.now()}`,
        courseId: "pcb-packaging",
        courseCode: "LAB-17",
        topic: "IC Package Junction Temperature",
        prompt: `A QFN regulator dissipates P = ${p} W with θ_JA = ${rth} °C/W in an ambient enclosure at T_a = ${ta} °C. Calculate junction temperature T_j.`,
        options,
        correctIndex,
        formula: "T_j = T_a + P · θ_JA",
        solutionSteps: [
          `Temperature rise ΔT = ${p} W × ${rth} °C/W = ${(p * rth).toFixed(1)} °C`,
          `T_j = ${ta} + ${(p * rth).toFixed(1)} = ${tj.toFixed(1)} °C`,
        ],
      };
    },
    // 5. ADC Quantization SQNR
    () => {
      const bits = randInt(8, 16);
      const sqnr = 6.02 * bits + 1.76;
      const ans = `${sqnr.toFixed(2)} dB`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(6.02 * bits).toFixed(2)} dB`,
        `${(6.02 * (bits + 1) + 1.76).toFixed(2)} dB`,
        `${(3.01 * bits + 1.76).toFixed(2)} dB`,
      ]);
      return {
        id: `param-sqnr-${Date.now()}`,
        courseId: "dsp-lab",
        courseCode: "LAB-18",
        topic: "Full-Scale Sinusoidal ADC SQNR",
        prompt: `Compute the ideal full-scale sinusoidal Signal-to-Quantization-Noise Ratio (SQNR) of a ${bits}-bit uniform ADC.`,
        options,
        correctIndex,
        formula: "SQNR_dB = 6.02·N + 1.76",
        solutionSteps: [`SQNR = 6.02(${bits}) + 1.76 = ${sqnr.toFixed(2)} dB`],
      };
    },
    // 6. Half-Wave Dipole Antenna Length
    () => {
      const freqsMhz = [433, 915, 2400, 5800];
      const fMhz = freqsMhz[randInt(0, freqsMhz.length - 1)];
      const lenCm = (3e8 / (2 * fMhz * 1e6)) * 100;
      const ans = `${lenCm.toFixed(2)} cm`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(lenCm * 2).toFixed(2)} cm`,
        `${(lenCm * 0.5).toFixed(2)} cm`,
        `${(lenCm * 1.5).toFixed(2)} cm`,
      ]);
      return {
        id: `param-dipole-${Date.now()}`,
        courseId: "antenna-engineering",
        courseCode: "LAB-10",
        topic: "Free-Space Half-Wave Dipole Length",
        prompt: `Calculate the ideal free-space physical length L = λ/2 of a resonant half-wave dipole antenna at f = ${fMhz} MHz (c = 3×10⁸ m/s).`,
        options,
        correctIndex,
        formula: "L = c / (2f)",
        solutionSteps: [
          `λ = 3×10⁸ / (${fMhz}×10⁶) = ${(300 / fMhz).toFixed(4)} m`,
          `L = λ/2 = ${lenCm.toFixed(2)} cm`,
        ],
      };
    },
    // 7. Photon Energy from Wavelength
    () => {
      const lams = [450, 532, 650, 850, 1310, 1550];
      const lamNm = lams[randInt(0, lams.length - 1)];
      const eEv = 1239.84 / lamNm;
      const ans = `${eEv.toFixed(2)} eV`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${(eEv * 0.5).toFixed(2)} eV`,
        `${(eEv * 1.5).toFixed(2)} eV`,
        `${(lamNm / 1000).toFixed(2)} eV`,
      ]);
      return {
        id: `param-photon-${Date.now()}`,
        courseId: "photonics-opto",
        courseCode: "LAB-16",
        topic: "Photon Energy from Wavelength",
        prompt: `What is the photon energy E_ph (in eV) of monochromatic laser emission at λ = ${lamNm} nm?`,
        options,
        correctIndex,
        formula: "E_ph(eV) ≈ 1239.84 / λ(nm)",
        solutionSteps: [`E_ph = 1239.84 / ${lamNm} = ${eEv.toFixed(2)} eV`],
      };
    },
    // 8. Black's Electromigration Current-Density Scaling
    () => {
      const mult = randInt(2, 4);
      const n = 2;
      const factor = mult * mult;
      const ans = `${factor}× shorter`;
      const { options, correctIndex } = shuffleWithCorrect(ans, [
        `${mult}× shorter`,
        `${factor * 2}× shorter`,
        `${factor}× longer`,
      ]);
      return {
        id: `param-em-${Date.now()}`,
        courseId: "ic-testing",
        courseCode: "LAB-20",
        topic: "Black's Electromigration Current Scaling",
        prompt: `Using Black's equation MTTF ∝ J⁻ⁿ with n = ${n} at constant temperature, if DC current density J increases by ${mult}×, how does MTTF change?`,
        options,
        correctIndex,
        formula: "MTTF₂ / MTTF₁ = (J₁ / J₂)ⁿ",
        solutionSteps: [`(1 / ${mult})² = 1/${factor} ⇒ ${factor}× shorter MTTF`],
      };
    },
  ];

  const idx =
    typeof seedIndex === "number"
      ? Math.abs(seedIndex) % generators.length
      : randInt(0, generators.length - 1);
  return generators[idx]();
}

export interface MixedExamQuestion {
  courseId: string;
  courseCode: string;
  chapterTitle: string;
  question: AssessmentQuestion;
}

/**
 * Builds a 10-question mixed ECE/Silicon exam, prioritizing chapters the student hasn't passed yet.
 */
export function buildSpacedRepetitionExam(
  passedChapters: string[],
  count = 10,
  schoolFilter?: CourseCurriculum["school"]
): MixedExamQuestion[] {
  const poolUnpassed: MixedExamQuestion[] = [];
  const poolPassed: MixedExamQuestion[] = [];

  for (const course of ALL_COURSES) {
    if (schoolFilter && course.school !== schoolFilter) continue;
    for (const ch of course.chapters) {
      const key = makeChapterKey(course.id, ch.id);
      const q = ch.knowledgeCheck[Math.floor(Math.random() * ch.knowledgeCheck.length)];
      if (!q) continue;
      const entry: MixedExamQuestion = {
        courseId: course.id,
        courseCode: course.code,
        chapterTitle: `Ch.${ch.number}: ${ch.title}`,
        question: q,
      };
      if (passedChapters.includes(key)) {
        poolPassed.push(entry);
      } else {
        poolUnpassed.push(entry);
      }
    }
  }

  const shuffle = <T>(arr: T[]) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  return [...shuffle(poolUnpassed), ...shuffle(poolPassed)].slice(0, count);
}
