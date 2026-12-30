import { ChapterContent } from "@/types/learning";

export const PHOTONICS_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-optical-gain-and-population-in",
    number: 6,
    title: "Optical Gain and Population Inversion",
    readingMinutes: 16,
    badgeTitle: "QUANTUM GAIN PHYSICIST",
    introduction: {
      overview:
        "In thermal equilibrium, absorption always beats stimulated emission. Net optical gain (g > 0) requires population inversion across the band edge via heavy carrier injection.",
      whyItMatters:
        "The Bernard-Duraffourg condition E_Fc − E_Fv > hν ≥ E_g defines the exact spectral gain window, while quantum wells slash threshold current density by an order of magnitude.",
      realWorldConnection:
        "Strained quantum-well lasers and Semiconductor Optical Amplifiers (SOAs) rely on 2D step-like densities of states.",
      prerequisites: "Course 02 Chapter 4 Fermi levels and Course 16 Chapter 5.",
    },
    prerequisiteBridge:
      "Connects Course 02 Fermi-Dirac occupation statistics to quasi-Fermi splitting, transparency density n_tr, and 2D quantum-well gain.",
    equationIds: ["PHOT-GAIN-001"],
    labPredictionPrompt:
      "Find the positive gain wavelength window and required carrier density n (for g = 900 cm⁻¹) in an InGaAs QW (E_g = 0.78 eV, E_Fc − E_Fv = 0.85 eV, g_0 = 1500 cm⁻¹, n_tr = 1.5×10¹⁸ cm⁻³).",
    references: ["Coldren, L. A., Corzine, S. W., & Mashanovitch, M. L., Diode Lasers and Photonic Integrated Circuits, Wiley."],
    learningObjectives: [
      "Derive the Bernard-Duraffourg inversion condition E_Fc − E_Fv > hν ≥ E_g.",
      "Define transparency carrier density n_tr and logarithmic QW gain g(n) = g_0 ln(n/n_tr).",
      "Explain why 2D quantum-well confinement reduces threshold current density J_th.",
      "Determine the spectral gain bandwidth from quasi-Fermi splitting.",
    ],
    foundationalConcepts: [
      "Bernard-Duraffourg: optical gain exists strictly for photons between E_g and (E_Fc − E_Fv).",
      "Transparency n_tr (~1–2 × 10¹⁸ cm⁻³): stimulated emission balances absorption (g = 0).",
      "Quantum wells replace √E 3D density of states with step-like 2D states concentrated at the band edge.",
    ],
    detailedTheory: [
      {
        heading: "Quasi-Fermi Levels and Bernard-Duraffourg Condition",
        body: "Separate intraband thermalization creates conduction and valence quasi-Fermi levels E_Fc and E_Fv. Stimulated emission exceeds upward absorption when f_c(E_2) > f_v(E_1), which simplifies identically to E_Fc − E_Fv > hν ≥ E_g.",
        assumptions: "Quasi-equilibrium within each band; k-selection holds.",
      },
      {
        heading: "Transparency Density and Quantum-Well Gain Saturation",
        body: "Beyond n_tr, QW gain grows logarithmically g(n) ≈ g_0 ln(n/n_tr). Thin 5–10 nm quantum wells confine carriers in tiny volume with a step-like 2D density of states, dramatically lowering J_th.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 6.1 — Quasi-Fermi splitting E_Fc − E_Fv > hν > E_g producing positive gain spectrum g(hν).",
    },
    equations: [
      {
        label: "Bernard-Duraffourg Condition & Logarithmic QW Gain",
        latex: "E_{Fc} - E_{Fv} > h\\nu \\ge E_g, \\qquad g(n) \\approx g_0 \\ln\\!\\left(\\frac{n}{n_{\\text{tr}}}\\right)",
        variables: [
          { symbol: "E_Fc, E_Fv", meaning: "Conduction and valence quasi-Fermi levels", unit: "eV" },
          { symbol: "n_tr, g_0", meaning: "Transparency density and empirical gain factor", unit: "cm⁻³, cm⁻¹" },
        ],
      },
    ],
    derivationSteps: [
      "Compute λ_max = 1.2398/E_g and λ_min = 1.2398/(E_Fc − E_Fv).",
      "Invert g = g_0 ln(n/n_tr) ⇒ n = n_tr exp(g/g_0).",
    ],
    workedExample: {
      title: "QW Gain Spectral Window and Threshold Carrier Density",
      given: "E_g = 0.78 eV, E_Fc − E_Fv = 0.85 eV, g_0 = 1500 cm⁻¹, n_tr = 1.5 × 10¹⁸ cm⁻³, target g = 900 cm⁻¹.",
      required: "Positive gain wavelength window and carrier density n.",
      formulaLatex: "n = n_{\\text{tr}}\\exp\\!\\left(\\frac{g}{g_0}\\right)",
      substitution: "λ_max = 1.2398/0.78 = 1589 nm; λ_min = 1.2398/0.85 = 1459 nm; g/g_0 = 0.60",
      calculation: "n = 1.5×10¹⁸ × e^(0.60) = 2.73 × 10¹⁸ cm⁻³",
      finalAnswer: "Gain window: 1459–1589 nm; n = 2.73 × 10¹⁸ cm⁻³",
      interpretation: "A 130 nm gain bandwidth covers the C-band at ~2.7 × 10¹⁸ cm⁻³.",
    },
    applications: [
      "Semiconductor Optical Amplifiers (SOAs) for 1550 nm networks.",
      "Strained-layer quantum-well telecom lasers.",
    ],
    commonMistakes: [
      "Assuming inversion requires more total conduction electrons than all valence electrons (only band-edge states need inversion).",
      "Extrapolating linear gain to high densities where gain saturates logarithmically.",
    ],
    summary: [
      "Net gain requires quasi-Fermi splitting E_Fc − E_Fv > hν ≥ E_g.",
      "2D quantum wells concentrate carriers at the band edge to cut threshold current.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-06-1",
        type: "conceptual",
        prompt: "What is the Bernard-Duraffourg condition for net positive optical gain at photon energy hν?",
        options: ["E_Fc − E_Fv > hν ≥ E_g", "E_Fc − E_Fv < E_g", "E_Fc = E_Fv", "hν > E_Fc + E_Fv"],
        correctIndex: 0,
        explanation: "Stimulated emission exceeds absorption only when quasi-Fermi splitting exceeds hν.",
        wrongReason: "At E_Fc = E_Fv (equilibrium), absorption always dominates.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-16-06-2",
        type: "conceptual",
        prompt: "What is the physical meaning of transparency carrier density n_tr?",
        options: [
          "The density where stimulated emission exactly balances band-to-band absorption (g = 0)",
          "The density at which the semiconductor melts",
          "Zero injected carriers",
          "The density where Fresnel reflection vanishes",
        ],
        correctIndex: 0,
        explanation: "At n = n_tr, the active medium is optically transparent (g = 0).",
        wrongReason: "At zero carriers, the semiconductor strongly absorbs photons > E_g.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-16-06-3",
        type: "numerical",
        prompt: "Using g(n) = 1200·ln(n / n_tr) cm⁻¹, what is material gain when n = e · n_tr (≈ 2.718 n_tr)?",
        options: ["1200 cm⁻¹", "600 cm⁻¹", "2400 cm⁻¹", "0 cm⁻¹"],
        correctIndex: 0,
        explanation: "ln(e) = 1 ⇒ g = 1200 cm⁻¹.",
        wrongReason: "At n = n_tr, g = 0.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-16-06-4",
        type: "conceptual",
        prompt: "Why do Quantum-Well (QW) lasers have lower threshold current density than thick bulk double-heterostructure lasers?",
        options: [
          "Step-like 2D density of states concentrates carriers at the band edge in a ~10 nm volume",
          "Quantum wells have zero bandgap",
          "Quantum wells eliminate mirror loss",
          "Quantum wells use indirect silicon",
        ],
        correctIndex: 0,
        explanation: "2D confinement provides finite density of states right at the lowest subband edge.",
        wrongReason: "QWs still have mirror loss and use direct III-V materials.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-16-06-5",
        type: "application",
        prompt: "If a semiconductor has E_g = 1.40 eV and E_Fc − E_Fv = 1.50 eV, what happens to a 1.60 eV photon passing through it?",
        options: [
          "It is absorbed because hν > E_Fc − E_Fv",
          "It is amplified",
          "It passes with zero interaction",
          "It triggers lasing at 1.60 eV",
        ],
        correctIndex: 0,
        explanation: "Positive gain spans E_g ≤ hν < E_Fc − E_Fv; higher-energy photons are absorbed.",
        wrongReason: "Only photons below the quasi-Fermi separation see inversion.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for photodiode responsivity, quantum efficiency, and receiver noise.",
  },
  {
    id: "ch-07-photodiodes-and-photodetection",
    number: 7,
    title: "Photodiodes and Photodetection",
    readingMinutes: 16,
    badgeTitle: "PHOTODETECTOR ENGINEER",
    introduction: {
      overview:
        "Photodiodes convert incident photons (hν ≥ E_g) into electron-hole pairs swept apart by a depletion electric field, yielding photocurrent strictly proportional to optical power.",
      whyItMatters:
        "Responsivity ℜ = η_e·λ(μm)/1.24 A/W links optical link power budgets directly to receiver microamps and shot noise.",
      realWorldConnection:
        "CMOS image sensors operate near zero bias for ultra-low dark current, while telecom receivers use reverse bias for GHz speed.",
      prerequisites: "Course 02 Chapter 7 diodes and Course 16 Chapter 3.",
    },
    prerequisiteBridge:
      "Connects illuminated p-n junction I-V quadrant shifting to spectral responsivity ℜ(λ) and shot-noise current.",
    equationIds: ["PHOT-PD-001"],
    labPredictionPrompt:
      "Compute responsivity ℜ, photocurrent I_ph, and RMS shot noise i_shot (Δf = 1 GHz) for a 1550 nm InGaAs photodiode (η_e = 0.80, P_opt = 20 μW, I_d = 5 nA).",
    references: ["Kasap, S. O., Optoelectronics and Photonics, Pearson."],
    learningObjectives: [
      "Compute responsivity ℜ = η_e·qλ/(hc) ≈ η_e·λ(μm)/1.2398 (A/W).",
      "Explain why responsivity rises linearly with λ up to cutoff λ_g at constant η_e.",
      "Compare photovoltaic mode (zero dark current) vs. photoconductive reverse-bias mode (GHz speed).",
      "Calculate receiver shot noise i_shot = √(2q(I_ph + I_d)Δf).",
    ],
    foundationalConcepts: [
      "Ideal 100% QE responsivity: ℜ_max ≈ λ(μm) / 1.24 A/W (1.25 A/W at 1550 nm).",
      "Reverse bias widens depletion W, cutting junction capacitance C_j = εA/W and accelerating drift.",
      "Photovoltaic mode (V = 0) eliminates reverse dark leakage for picowatt DC measurements.",
    ],
    detailedTheory: [
      {
        heading: "Quantum Efficiency and Spectral Responsivity",
        body: "External quantum efficiency η_e = (I_ph/q)/(P_opt/hν) yields ℜ = I_ph/P_opt = η_e·λ(μm)/1.2398. Longer wavelengths carry more photons per watt, making ℜ rise linearly until sharp cutoff at λ_g.",
        assumptions: "Unity-gain non-avalanche photodiode; λ < λ_g.",
      },
      {
        heading: "Bias Modes and Shot Noise",
        body: "Under illumination, I = I_s(e^(qV/nkT) − 1) − I_ph. Quadrant IV (V > 0) powers solar cells; zero-bias TIA virtual ground minimizes dark noise; Quadrant III (reverse bias) maximizes bandwidth against shot noise √(2q(I_ph + I_d)Δf).",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 7.1 — Reverse-biased photodiode carrier sweep-out and illuminated I-V quadrant shift.",
    },
    equations: [
      {
        label: "Photodiode Responsivity & Shot Noise",
        latex: "\\Re = \\eta_e\\frac{q\\lambda}{hc} \\approx \\eta_e\\frac{\\lambda(\\mu\\text{m})}{1.2398}, \\qquad i_{\\text{shot,rms}} = \\sqrt{2q(I_{\\text{ph}} + I_d)\\Delta f}",
        variables: [
          { symbol: "ℜ", meaning: "Responsivity", unit: "A/W" },
          { symbol: "η_e", meaning: "External quantum efficiency", unit: "dimensionless" },
          { symbol: "I_d", meaning: "Reverse dark current", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ℜ = 0.80 × 1.550 / 1.2398.",
      "Compute I_ph = ℜ · P_opt and i_shot = √[2q(I_ph + I_d)Δf].",
    ],
    workedExample: {
      title: "Responsivity, Photocurrent, and Shot Noise at 1550 nm",
      given: "λ = 1.550 μm, η_e = 0.80, P_opt = 20 μW, I_d = 5.0 nA, Δf = 1.0 GHz.",
      required: "Responsivity ℜ, photocurrent I_ph, and RMS shot noise i_shot.",
      formulaLatex: "\\Re = \\eta_e\\frac{\\lambda(\\mu\\text{m})}{1.2398}, \\qquad I_{\\text{ph}} = \\Re\\,P_{\\text{opt}}",
      substitution: "ℜ = 0.80×1.550/1.2398 = 1.000 A/W; I_ph = 1.000×20 μW = 20.0 μA",
      calculation: "i_shot = √[2×1.602×10⁻¹⁹×(20×10⁻⁶ + 5×10⁻⁹)×10⁹] = 80.1 nA",
      finalAnswer: "ℜ = 1.00 A/W, I_ph = 20.0 μA, i_shot = 80.1 nA",
      interpretation: "1550 nm InGaAs receivers routinely achieve ~1.0 A/W responsivity with ~48 dB shot-limited electrical SNR at 20 μW.",
    },
    applications: [
      "CMOS image sensor pinned photodiodes.",
      "Zero-bias laboratory optical power meters.",
    ],
    commonMistakes: [
      "Claiming ℜ > λ(μm)/1.24 A/W without internal avalanche gain.",
      "Ignoring slow carrier diffusion tails outside the depletion region.",
    ],
    summary: [
      "Responsivity ℜ = η_e·λ(μm)/1.24 A/W converts optical watts into receiver current.",
      "Zero bias eliminates dark current while reverse bias minimizes C_j for GHz bandwidth.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-07-1",
        type: "numerical",
        prompt: "What is the maximum theoretical responsivity (η_e = 100%) of a silicon photodiode at λ = 850 nm?",
        options: ["0.685 A/W", "1.24 A/W", "1.00 A/W", "0.425 A/W"],
        correctIndex: 0,
        explanation: "ℜ_max = 0.850 / 1.2398 = 0.685 A/W.",
        wrongReason: "1.24 A/W occurs near 1540 nm, not 850 nm.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-16-07-2",
        type: "conceptual",
        prompt: "Why does reverse-biasing a photodiode increase its modulation bandwidth?",
        options: [
          "It widens the depletion region, reducing junction capacitance C_j and sweeping carriers faster at drift velocity",
          "It increases the semiconductor bandgap",
          "It eliminates dark current",
          "It turns the photodiode into a laser",
        ],
        correctIndex: 0,
        explanation: "Larger W cuts RC time constant (C_j ∝ 1/W) and maintains high drift field.",
        wrongReason: "Reverse bias slightly increases dark current rather than eliminating it.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-16-07-3",
        type: "numerical",
        prompt: "A photodiode with ℜ = 0.50 A/W receives 40 μW of optical power. What photocurrent flows?",
        options: ["20 μA", "80 μA", "20 mA", "0.5 μA"],
        correctIndex: 0,
        explanation: "I_ph = 0.50 × 40 μW = 20 μA.",
        wrongReason: "Dividing instead of multiplying gives 80 μA.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-16-07-4",
        type: "conceptual",
        prompt: "At fixed η_e = 80%, why is a 1550 nm photodiode's responsivity (A/W) nearly double that of an 800 nm photodiode?",
        options: [
          "Each watt at 1550 nm contains nearly twice as many photons as a watt at 800 nm",
          "1550 nm photons generate two electrons each",
          "Silicon absorbs 1550 nm twice as strongly",
          "Dark current doubles at 1550 nm",
        ],
        correctIndex: 0,
        explanation: "Since E_ph ∝ 1/λ, photon flux per watt scales linearly with λ.",
        wrongReason: "Each absorbed photon still creates only one electron-hole pair.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-16-07-5",
        type: "application",
        prompt: "Which operating mode is preferred for a precision DC optical power meter measuring picowatt light?",
        options: [
          "Zero-bias photovoltaic mode (into a TIA virtual ground) to eliminate reverse dark current",
          "High reverse avalanche bias",
          "Forward bias above 1 V",
          "Open-circuit breakdown",
        ],
        correctIndex: 0,
        explanation: "At V = 0, dark leakage current vanishes, maximizing low-light DC sensitivity.",
        wrongReason: "Avalanche bias adds dark current and excess multiplication noise.",
        chapterRef: "Ch.7 Sec.7.2",
      },
    ],
    furtherExploration: "Continue to Chapter 8 for high-speed PIN transit/RC optimization and Avalanche Photodiodes.",
  },
  {
    id: "ch-08-pin-and-avalanche-photodiodes",
    number: 8,
    title: "PIN and Avalanche Photodiodes",
    readingMinutes: 16,
    badgeTitle: "HIGH-SPEED RECEIVER DESIGNER",
    introduction: {
      overview:
        "Inserting an undoped intrinsic (i) layer creates the PIN photodiode for >40 GHz transit-drift speed, while adding a high-field multiplication zone yields the Avalanche Photodiode (APD) with internal gain M.",
      whyItMatters:
        "Thick i-layers boost quantum efficiency and cut capacitance C_j, but lengthen carrier transit time—creating a sharp bandwidth optimum—while APDs trade excess shot noise F(M) for sensitivity above TIA thermal noise.",
      realWorldConnection:
        "Waveguide Ge-on-Si PIN photodiodes hit >50 GHz in data centers, while Si APDs detect picowatt pulses in automotive LiDAR.",
      prerequisites: "Course 16 Chapter 7 photodiodes.",
    },
    prerequisiteBridge:
      "Balances PIN transit-time bandwidth f_tr ≈ 0.44 v_sat/W against RC bandwidth f_RC, and quantifies McIntyre excess noise F(M) in APDs.",
    equationIds: ["PHOT-APD-001"],
    labPredictionPrompt:
      "Compute C_j, f_RC, f_tr, and combined f_3dB for a silicon PIN photodiode (A = 2×10⁻⁹ m², W = 4.0 μm, R_L = 50 Ω, v_sat = 8×10⁴ m/s).",
    references: ["Saleh, B. E. A., & Teich, M. C., Fundamentals of Photonics, Wiley."],
    learningObjectives: [
      "Balance f_tr ≈ 0.44 v_sat / W against f_RC = 1/(2π R_L C_j) in vertical PIN photodiodes.",
      "Explain internal impact-ionization multiplication M in an APD.",
      "Compute APD shot noise <i²> = 2q(I_ph + I_d) M² F(M) Δf with excess noise F(M).",
      "Explain how waveguide PINs decouple optical absorption length from electrical transit thickness.",
    ],
    foundationalConcepts: [
      "PIN trade-off: wider W raises f_RC (lower C_j) but lowers f_tr (longer transit τ_tr = W/v_sat).",
      "APD gain M (10–100) beats TIA thermal noise until multiplied excess noise M²F(M) dominates.",
      "Low ionization ratio k_A = β/α (like Si, k_A ≈ 0.02) keeps F(M) low.",
    ],
    detailedTheory: [
      {
        heading: "PIN Transit Time vs. RC Bandwidth",
        body: "With W = 4 μm, carriers drift at v_sat (~8×10⁴ m/s) giving f_tr ≈ 0.44 v_sat / W. Combined 3-dB bandwidth satisfies f_3dB ≈ (f_tr⁻² + f_RC⁻²)⁻¹/². Waveguide PINs absorb light horizontally while collecting carriers vertically across ~0.3 μm for >50 GHz speed.",
        assumptions: "Saturated drift velocity across depleted i-layer.",
      },
      {
        heading: "Avalanche Multiplication and Excess Noise Factor",
        body: "Impact ionization multiplies photocurrent by M, but random ionization chains introduce McIntyre excess noise F(M) ≈ k_A M + (1 − k_A)(2 − 1/M). Optimal gain M_opt balances shot noise against downstream amplifier thermal noise.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 8.1 — PIN vs. Separate-Absorption-and-Multiplication (SAM) APD electric-field profiles.",
    },
    equations: [
      {
        label: "PIN Bandwidth & APD Excess Shot Noise",
        latex: "f_{3\\text{dB}} \\approx \\left(f_{\\text{tr}}^{-2} + f_{\\text{RC}}^{-2}\\right)^{-1/2}, \\qquad \\langle i_{\\text{shot}}^2 \\rangle = 2q(I_{\\text{ph}} + I_d) M^2 F(M)\\Delta f",
        variables: [
          { symbol: "f_tr, f_RC", meaning: "Transit-time and RC 3-dB bandwidths", unit: "Hz" },
          { symbol: "M, F(M)", meaning: "Avalanche gain and excess noise factor", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute C_j = ε_0 ε_r A / W and f_RC = 1/(2π R_L C_j).",
      "Compute f_tr = 0.44 v_sat / W and combine via quadrature sum.",
    ],
    workedExample: {
      title: "Bandwidth Optimization of a High-Speed Silicon PIN Photodiode",
      given: "A = 2.0 × 10⁻⁹ m², W = 4.0 μm, ε_r = 11.7, R_L = 50 Ω, v_sat = 8.0 × 10⁴ m/s.",
      required: "C_j, f_RC, f_tr, and combined f_3dB.",
      formulaLatex: "C_j = \\frac{\\varepsilon_0\\varepsilon_r A}{W}, \\quad f_{\\text{tr}} \\approx \\frac{0.44\\,v_{\\text{sat}}}{W}",
      substitution: "C_j = (8.854×10⁻¹²×11.7×2×10⁻⁹)/(4×10⁻⁶) = 51.8 fF; f_RC = 1/(2π×50×51.8 fF) = 61.4 GHz",
      calculation: "f_tr = 0.44×8×10⁴ / 4×10⁻⁶ = 8.80 GHz; f_3dB = (8.80⁻² + 61.4⁻²)⁻¹/² = 8.71 GHz",
      finalAnswer: "C_j = 51.8 fF, f_RC = 61.4 GHz, f_tr = 8.80 GHz, f_3dB = 8.71 GHz",
      interpretation: "The device is transit-time limited; thinning W or switching to a waveguide PIN unlocks >30–50 GHz.",
    },
    applications: [
      "Waveguide Ge-on-Si PINs in 400G/800G optical transceivers.",
      "Si APDs for time-of-flight LiDAR and OTDR fiber fault locators.",
    ],
    commonMistakes: [
      "Assuming higher APD gain M always improves SNR (above M_opt, F(M) degrades SNR).",
      "Applying vertical PIN limits to waveguide photodiodes.",
    ],
    summary: [
      "PIN i-layer thickness W balances transit-time bandwidth f_tr against RC bandwidth f_RC.",
      "APDs use impact-ionization gain M to overcome TIA thermal noise up to an excess-noise optimum M_opt.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-08-1",
        type: "conceptual",
        prompt: "In a vertical PIN photodiode, how does doubling i-layer thickness W affect f_tr and f_RC?",
        options: [
          "f_tr halves while f_RC doubles",
          "Both f_tr and f_RC double",
          "Both f_tr and f_RC halve",
          "f_tr doubles while f_RC halves",
        ],
        correctIndex: 0,
        explanation: "Doubling W doubles transit time (halving f_tr) and halves C_j (doubling f_RC).",
        wrongReason: "f_tr and f_RC move in opposite directions with W.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-16-08-2",
        type: "numerical",
        prompt: "An APD with primary responsivity ℜ = 0.80 A/W operates at gain M = 25 and receives P_opt = 2.0 μW. What is the multiplied photocurrent?",
        options: ["40 μA", "1.6 μA", "20 μA", "50 μA"],
        correctIndex: 0,
        explanation: "I_APD = 25 × 0.80 × 2.0 μW = 40 μA.",
        wrongReason: "1.6 μA is the unmultiplied primary photocurrent.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-16-08-3",
        type: "conceptual",
        prompt: "Why does an Avalanche Photodiode have an optimal gain M_opt rather than operating at M → ∞?",
        options: [
          "Multiplied excess shot noise grows as M²F(M), eventually exceeding fixed amplifier thermal noise",
          "Responsivity drops to zero at high M",
          "Capacitance becomes negative",
          "The bandgap closes at high bias",
        ],
        correctIndex: 0,
        explanation: "Shot noise power grows faster than M², creating an SNR peak at M_opt.",
        wrongReason: "Signal scales as M² while noise scales as M²F(M) with F(M) growing in M.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-16-08-4",
        type: "conceptual",
        prompt: "Why do low-noise APDs prefer materials with small ionization ratio k_A = β/α (such as silicon)?",
        options: [
          "Single-carrier multiplication minimizes random feedback avalanches, keeping excess noise F(M) low",
          "Small k_A eliminates the depletion region",
          "It allows forward-bias operation",
          "It doubles the refractive index",
        ],
        correctIndex: 0,
        explanation: "When k_A → 0, F(M) approaches 2 instead of growing linearly with M.",
        wrongReason: "APDs always operate in reverse bias.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-16-08-5",
        type: "application",
        prompt: "How do integrated waveguide PIN photodiodes achieve >50 GHz bandwidth AND >80% quantum efficiency simultaneously?",
        options: [
          "Light travels horizontally along the waveguide while carriers drift vertically across a thin i-layer",
          "They use thicker 100 μm i-layers",
          "They eliminate the load resistor",
          "They operate at 1000 V bias",
        ],
        correctIndex: 0,
        explanation: "Orthogonal photon propagation and carrier collection decouple absorption length from transit time.",
        wrongReason: "100 μm i-layers would crush f_tr into the MHz range.",
        chapterRef: "Ch.8 Sec.8.1",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for step-index optical waveguides, Numerical Aperture, and single-mode cutoff.",
  },
  {
    id: "ch-09-optical-waveguides-and-light-co",
    number: 9,
    title: "Optical Waveguides and Light Confinement",
    readingMinutes: 17,
    badgeTitle: "WAVEGUIDE & FIBER ENGINEER",
    introduction: {
      overview:
        "Optical fibers and silicon photonic waveguides confine light inside a high-index core (n_1) surrounded by a lower-index cladding (n_2) via Total Internal Reflection.",
      whyItMatters:
        "Sizing core radius a so the normalized frequency V = (2πa/λ)NA < 2.405 eliminates intermodal dispersion, enabling terabit-per-second single-mode links.",
      realWorldConnection:
        "SMF-28 telecom fibers (~9 μm core) and 450 × 220 nm SOI photonic waveguides both rely on single-mode V-number confinement.",
      prerequisites: "Course 16 Chapter 1 Snell's law and TIR.",
    },
    prerequisiteBridge:
      "Derives Numerical Aperture NA = √(n_1² − n_2²), single-mode Bessel cutoff V < 2.405, and evanescent directional coupling.",
    equationIds: ["PHOT-WG-001"],
    labPredictionPrompt:
      "Compute NA, acceptance half-angle θ_a, and maximum single-mode core diameter 2a_max at 1550 nm for n_1 = 1.468, n_2 = 1.463.",
    references: ["Agrawal, G. P., Fiber-Optic Communication Systems, Wiley."],
    learningObjectives: [
      "Calculate Numerical Aperture NA = √(n_1² − n_2²) and acceptance angle θ_a = arcsin(NA).",
      "Compute normalized frequency V = (2πa/λ)·NA for step-index cylindrical fibers.",
      "Size single-mode fiber cores using V < 2.405 to eliminate intermodal dispersion.",
      "Explain evanescent field decay in the cladding and directional-coupler power transfer.",
    ],
    foundationalConcepts: [
      "NA = √(n_1² − n_2²) sets external light-acceptance cone θ_a.",
      "Single-mode condition V < 2.405 uses core RADIUS a (not diameter 2a).",
      "High index contrast (Si 3.48 / SiO₂ 1.44) enables <5 μm bend radii and compact directional couplers.",
    ],
    detailedTheory: [
      {
        heading: "Step-Index Guiding and Numerical Aperture",
        body: "Rays exceeding internal critical angle θ_c = arcsin(n_2/n_1) guide via TIR, mapping to external acceptance NA = sin(θ_a) = √(n_1² − n_2²).",
        assumptions: "Step-index dielectric profile, weakly guiding silica or high-contrast SOI.",
      },
      {
        heading: "V-Number, Single-Mode Cutoff, and Evanescent Coupling",
        body: "Only the fundamental LP₀₁ mode propagates when V = (2πa/λ)NA < 2.405 (first root of J₀), eliminating intermodal pulse spreading. Even in TIR, an exponential evanescent tail extends into the cladding, enabling 50/50 directional couplers.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 9.1 — Step-index core/cladding guiding, acceptance cone NA, and evanescent cladding tail.",
    },
    equations: [
      {
        label: "Numerical Aperture & Single-Mode V-Number",
        latex: "\\text{NA} = \\sqrt{n_1^2 - n_2^2}, \\qquad V = \\frac{2\\pi a}{\\lambda}\\,\\text{NA} < 2.405",
        variables: [
          { symbol: "n_1, n_2", meaning: "Core and cladding refractive indices", unit: "dimensionless" },
          { symbol: "a", meaning: "Core radius", unit: "m" },
          { symbol: "V", meaning: "Normalized frequency", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute NA = √(1.468² − 1.463²) and θ_a = arcsin(NA).",
      "Solve a_max = 2.405 λ / (2π NA) and double for core diameter 2a_max.",
    ],
    workedExample: {
      title: "Numerical Aperture and Single-Mode Core Sizing at 1550 nm",
      given: "n_1 = 1.468, n_2 = 1.463, λ = 1.550 μm.",
      required: "NA, acceptance half-angle θ_a, and maximum single-mode core diameter 2a_max.",
      formulaLatex: "2a_{\\max} = \\frac{2.405\\,\\lambda}{\\pi\\,\\text{NA}}",
      substitution: "NA = √(2.155024 − 2.140369) = 0.1211; θ_a = arcsin(0.1211) = 6.95°",
      calculation: "a_max = (2.405 × 1.550)/(2π × 0.1211) = 4.90 μm ⇒ 2a_max = 9.80 μm",
      finalAnswer: "NA = 0.121, θ_a = 6.95°, 2a_max = 9.80 μm",
      interpretation: "Matches standard ~8–9 μm SMF-28 fiber; operating at 850 nm pushes V to 4.4 (multimode).",
    },
    applications: [
      "SMF-28 single-mode telecom fiber.",
      "SOI photonic 200 nm-gap directional couplers.",
    ],
    commonMistakes: [
      "Plugging core diameter 2a into V instead of radius a (a 2× error).",
      "Assuming zero optical field exists in the cladding during TIR.",
    ],
    summary: [
      "NA = √(n_1² − n_2²) defines acceptance cone; V = (2πa/λ)NA < 2.405 enforces single-mode guiding.",
      "Evanescent cladding tails enable integrated directional couplers and ring resonators.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-09-1",
        type: "numerical",
        prompt: "What is the maximum V-number allowed for a step-index cylindrical fiber to support only a single guided mode?",
        options: ["2.405", "1.000", "3.142", "4.810"],
        correctIndex: 0,
        explanation: "The second mode (LP₁₁) cuts on at the first zero of J₀(V), V = 2.405.",
        wrongReason: "π (3.142) is not the Bessel cutoff.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-16-09-2",
        type: "numerical",
        prompt: "A fiber has n_1 = 1.50 and n_2 = 1.48. What is its Numerical Aperture NA?",
        options: ["0.244", "0.020", "0.141", "0.490"],
        correctIndex: 0,
        explanation: "NA = √(1.50² − 1.48²) = √0.0596 = 0.244.",
        wrongReason: "Forgetting to square n_1 and n_2 before subtracting gives √0.02 = 0.141.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-16-09-3",
        type: "conceptual",
        prompt: "Why do SOI waveguides allow micrometre-scale bends whereas silica fibers require centimetre-scale bends?",
        options: [
          "Silicon/SiO₂ has huge refractive-index contrast (3.48 vs 1.44), tightly confining the mode",
          "Silicon has zero absorption at all wavelengths",
          "Silica fibers have no cladding",
          "Light travels faster in silicon than in air",
        ],
        correctIndex: 0,
        explanation: "Large Δn shrinks the evanescent tail, preventing bend radiation loss.",
        wrongReason: "Light actually travels slower in silicon (c/3.48) than in air.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-16-09-4",
        type: "conceptual",
        prompt: "If an optical fiber is single-mode at 1550 nm (V = 2.1), what happens when a 650 nm red laser is coupled into the same fiber?",
        options: [
          "V increases to ~5.0, so multiple spatial modes propagate simultaneously",
          "The fiber becomes completely opaque",
          "V drops below 1.0",
          "Numerical Aperture becomes zero",
        ],
        correctIndex: 0,
        explanation: "V ∝ 1/λ, so shortening λ pushes V well above 2.405.",
        wrongReason: "Silica remains transparent at 650 nm.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-16-09-5",
        type: "application",
        prompt: "What physical mechanism allows two parallel waveguides separated by a 200 nm oxide gap to exchange optical power?",
        options: [
          "Overlap of their exponentially decaying evanescent cladding fields",
          "Free-space diffraction only",
          "Electrical conduction through SiO₂",
          "Thermoelectric heating",
        ],
        correctIndex: 0,
        explanation: "Evanescent field overlap couples symmetric and antisymmetric supermodes.",
        wrongReason: "SiO₂ is an electrical insulator.",
        chapterRef: "Ch.9 Sec.9.2",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for dBm fiber link budgets, chromatic dispersion, Mach-Zehnder modulators, and DWDM.",
  },
  {
    id: "ch-10-optical-communication-components",
    number: 10,
    title: "Optical Communication Components and Applications",
    readingMinutes: 17,
    badgeTitle: "OPTICAL LINK ARCHITECT",
    introduction: {
      overview:
        "Modern optical networks combine DFB lasers, external Mach-Zehnder modulators, low-loss SMF-28 fibers, EDFAs, and WDM multiplexers to carry terabits per second.",
      whyItMatters:
        "Validating an optical link requires closing both the dBm attenuation power budget and the chromatic dispersion pulse-broadening budget Δτ = |D|·L·Δλ.",
      realWorldConnection:
        "Subsea DWDM trunks amplify 100+ C-band channels every ~80 km in EDFAs, while silicon-photonic Mach-Zehnder modulators drive >100G/lane links.",
      prerequisites: "Course 16 Chapters 8 and 9.",
    },
    prerequisiteBridge:
      "Integrates transmitters, modulators, fibers, and receivers into end-to-end dBm power budgets and chromatic dispersion limits.",
    equationIds: ["PHOT-SYS-001"],
    labPredictionPrompt:
      "Verify the power budget and compute dispersion broadening Δτ for an 80 km 1550 nm link (P_tx = +4 dBm, P_rx = −26 dBm, α = 0.22 dB/km, 4 connectors × 0.5 dB, 6 splices × 0.1 dB, 4 dB margin, D = 17 ps/(nm·km), Δλ = 0.08 nm).",
    references: [
      "Agrawal, G. P., Fiber-Optic Communication Systems, Wiley.",
      "Kasap, S. O., Optoelectronics and Photonics, Pearson.",
    ],
    learningObjectives: [
      "Convert power between mW and dBm (P_dBm = 10·log₁₀(P_mW)) and close a fiber link power budget.",
      "Compute chromatic dispersion broadening Δτ = |D|·L·Δλ.",
      "Explain why external Mach-Zehnder modulators avoid direct-modulation laser chirp.",
      "Explain how WDM and EDFAs scale single-fiber capacity in the 1550 nm C-band.",
    ],
    foundationalConcepts: [
      "dBm budget: P_tx(dBm) − P_rx(dBm) ≥ α·L + connector/splice losses + system margin.",
      "Chromatic dispersion: Δτ = |D|·L·Δλ (~17 ps/(nm·km) in SMF-28 at 1550 nm).",
      "EDFAs amplify dozens of 1550 nm DWDM channels simultaneously in the optical domain.",
    ],
    detailedTheory: [
      {
        heading: "Optical Link Power Budget (dBm)",
        body: "Expressing P_tx and P_rx in dBm turns multiplicative attenuation into linear dB subtraction: P_tx − P_rx must exceed fiber loss (0.20–0.25 dB/km), connector/splice losses, and a 3–6 dB aging margin.",
        assumptions: "Linear fiber regime below nonlinear self-phase modulation.",
      },
      {
        heading: "Chromatic Dispersion, External Modulators, and DWDM",
        body: "Direct laser modulation chirps wavelength, inflating Δλ and dispersion Δτ = |D|LΔλ. Running a CW DFB laser through an external Mach-Zehnder modulator keeps Δλ narrow, while DWDM + EDFAs pack >10 Tbps per fiber.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 10.1 — End-to-end DWDM optical link with Mach-Zehnder modulator, EDFA, and PIN/TIA receiver.",
    },
    equations: [
      {
        label: "Link Power Budget & Chromatic Dispersion",
        latex: "P_{\\text{tx}}(\\text{dBm}) - P_{\\text{rx}}(\\text{dBm}) \\ge \\alpha_{\\text{dB}} L + L_{\\text{conn}} + M_{\\text{sys}}, \\qquad \\Delta\\tau = |D|\\,L\\,\\Delta\\lambda",
        variables: [
          { symbol: "P_tx, P_rx", meaning: "Transmitter power and receiver sensitivity", unit: "dBm" },
          { symbol: "D", meaning: "Chromatic dispersion parameter", unit: "ps/(nm·km)" },
          { symbol: "Δλ", meaning: "Modulated optical spectral width", unit: "nm" },
        ],
      },
    ],
    derivationSteps: [
      "Compute available budget P_tx − P_rx = 4.0 − (−26.0) = 30.0 dB.",
      "Sum fiber, connector, splice, and margin losses.",
      "Compute Δτ = |D|·L·Δλ.",
    ],
    workedExample: {
      title: "80 km 1550 nm Link Power Budget and Dispersion Check",
      given: "P_tx = +4 dBm, P_rx = −26 dBm, L = 80 km, α = 0.22 dB/km, 4 conn (0.5 dB), 6 splices (0.1 dB), 4 dB margin, D = 17 ps/(nm·km), Δλ = 0.08 nm.",
      required: "Power budget margin and chromatic dispersion Δτ.",
      formulaLatex: "\\text{Loss}_{\\text{tot}} = \\alpha L + L_{\\text{conn}} + L_{\\text{splice}} + M_{\\text{sys}}, \\qquad \\Delta\\tau = |D| L \\Delta\\lambda",
      substitution: "Budget = 30.0 dB; Loss = 80(0.22) + 4(0.5) + 6(0.1) + 4.0 = 17.6 + 2.0 + 0.6 + 4.0 = 24.2 dB",
      calculation: "Headroom = 30.0 − 24.2 = +5.8 dB (passes); Δτ = 17 × 80 × 0.08 = 108.8 ps",
      finalAnswer: "24.2 / 30.0 dB used (+5.8 dB headroom); Δτ = 108.8 ps",
      interpretation: "External modulation keeps Δλ = 0.08 nm tight enough for multi-Gbps reach without dispersion compensation.",
    },
    applications: [
      "Subsea DWDM optical fiber trunks with EDFA repeaters.",
      "Co-packaged silicon-photonic Mach-Zehnder switch interconnects.",
    ],
    commonMistakes: [
      "Mixing dBm and mW directly without logarithmic conversion.",
      "Ignoring laser chirp in directly modulated >10 Gbps links.",
    ],
    summary: [
      "dBm link budgets verify attenuation margin across fiber, connectors, and splices.",
      "Narrow-linewidth external modulation and DWDM/EDFA amplification maximize reach and capacity.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-10-1",
        type: "numerical",
        prompt: "What is 10 mW expressed in dBm?",
        options: ["+10 dBm", "+20 dBm", "+1 dBm", "+3 dBm"],
        correctIndex: 0,
        explanation: "10·log₁₀(10 mW / 1 mW) = +10 dBm.",
        wrongReason: "20·log₁₀ applies to voltage/field ratios, not power.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-16-10-2",
        type: "numerical",
        prompt: "A 50 km SMF-28 link (D = 17 ps/(nm·km)) uses a laser with Δλ = 0.10 nm. What is chromatic dispersion Δτ?",
        options: ["85 ps", "170 ps", "8.5 ps", "50 ps"],
        correctIndex: 0,
        explanation: "Δτ = 17 × 50 × 0.10 = 85 ps.",
        wrongReason: "Forgetting 0.10 gives 850 ps.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-16-10-3",
        type: "conceptual",
        prompt: "Why do >10 Gbps long-haul optical transmitters use external Mach-Zehnder modulators instead of direct laser modulation?",
        options: [
          "External modulation avoids dynamic laser frequency chirp, minimizing chromatic dispersion broadening",
          "Mach-Zehnder modulators amplify optical power by 20 dB",
          "Direct modulation cannot turn a laser off",
          "External modulators eliminate fiber attenuation",
        ],
        correctIndex: 0,
        explanation: "Direct current modulation perturbs carrier density and chirps the wavelength.",
        wrongReason: "Mach-Zehnder modulators actually introduce ~3–5 dB insertion loss rather than gain.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-16-10-4",
        type: "conceptual",
        prompt: "What is the key advantage of an Erbium-Doped Fiber Amplifier (EDFA) in a DWDM network?",
        options: [
          "It amplifies dozens of 1550 nm WDM channels simultaneously in the optical domain without electronic regeneration",
          "It converts 850 nm light to 1550 nm",
          "It eliminates chromatic dispersion",
          "It acts as a high-speed photodiode",
        ],
        correctIndex: 0,
        explanation: "Erbium ions pumped at 980/1480 nm provide broadband stimulated gain across the C-band.",
        wrongReason: "EDFAs do not compensate chromatic dispersion.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-16-10-5",
        type: "application",
        prompt: "A link has P_tx = +2 dBm, P_rx = −22 dBm, total connector/margin loss = 6 dB, and fiber loss = 0.25 dB/km. What is the maximum reach L?",
        options: ["72 km", "96 km", "80 km", "48 km"],
        correctIndex: 0,
        explanation: "Available fiber loss = (2 − (−22)) − 6 = 18 dB; L_max = 18 / 0.25 = 72 km.",
        wrongReason: "Forgetting to subtract the 6 dB margin gives 96 km.",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-16: Photonics & Optoelectronics to simulate LEDs, laser thresholds, photodiodes, and waveguides.",
  },
];
