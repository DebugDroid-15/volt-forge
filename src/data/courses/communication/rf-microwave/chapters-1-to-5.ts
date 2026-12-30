import { ChapterContent } from "@/types/learning";

export const RF_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-rf-and-microwave-fundamentals",
    number: 1,
    title: "RF and Microwave Fundamentals",
    readingMinutes: 15,
    badgeTitle: "MICROWAVE SPECTRUM ANALYST",
    introduction: {
      overview:
        "Above tens of megahertz, circuit traces stop behaving as equipotential lumped nodes because electromagnetic wavelength λ approaches physical board dimensions—requiring wave phase tracking, decibel-milliwatt (dBm) power budgets, and distributed transmission modeling.",
      whyItMatters:
        "Applying ordinary low-frequency KVL/KCL across a 5 cm PCB trace at 2.4 GHz misses a near-full-wavelength phase flip that turns an open stub into a dead short circuit.",
      realWorldConnection:
        "Wi-Fi (2.4 / 5 / 6 GHz), 5G mmWave (28 GHz), and automotive radar (77 GHz) operate deep in the distributed RF/microwave regime where trace millimeters alter impedance dramatically.",
      prerequisites: "Course 05 AC phasors/decibels and Course 06 Fourier frequencies.",
    },
    prerequisiteBridge:
      "Transitions from Course 05's lumped circuit regime (λ ≫ board size) into high-frequency distributed RF/microwave bands (300 MHz – 300 GHz) using logarithmic dBm power scaling.",
    equationIds: ["RF-FUND-001"],
    labPredictionPrompt:
      "Calculate the guided wavelength λ_g of a 2.40 GHz Wi-Fi signal inside an FR-4 PCB substrate (ε_eff = 3.24) and determine the max trace length valid for lumped KVL.",
    learningObjectives: [
      "Identify the RF (3 MHz–300 MHz), Microwave (300 MHz–30 GHz), and Millimeter-Wave (30–300 GHz) spectrum bands.",
      "Determine when a wire shifts from lumped to distributed using the λ/10 phase-variation criterion.",
      "Calculate guided wavelength λ_g = c / (f √ε_eff) inside dielectric PCB/chip substrates.",
      "Convert seamlessly between absolute Watts/milliwatts, dBm (10 log10(P_mW)), and relative gain dB.",
    ],
    foundationalConcepts: [
      "Lumped-Element Breakdown (l ≥ λ / 10): once wire length exceeds one-tenth wavelength, voltage varies materially along the trace—invalidating equipotential KCL/KVL.",
      "Dielectric Slowing (√ε_eff): electromagnetic fields travel slower inside FR-4 epoxy (ε_r ≈ 4.3) or alumina than air, shrinking guided wavelength λ_g = λ_0 / √ε_eff.",
      "dBm Logarithmic Power Scale: referenced to 1 mW (0 dBm = 1 mW, +30 dBm = 1 W, −30 dBm = 1 µW); adding dB gains directly gives output dBm.",
    ],
    detailedTheory: [
      {
        heading: "Wavelength Scaling and Distributed Regimes",
        body: "At 60 Hz mains, free-space wavelength λ_0 = c/f = 5,000 km—so household circuits sit firmly in the lumped regime. By 2.4 GHz, λ_0 drops to 12.5 cm, and on a dielectric PCB with effective permittivity ε_eff = 3.24, wave phase speed slows by √3.24 = 1.80× so guided wavelength shrinks to 6.94 cm! Even a short 1 cm copper trace spans ~52° of electrical phase shift, requiring distributed transmission-line analysis.",
        assumptions: "Quasi-TEM dielectric propagation with constant effective relative permittivity ε_eff.",
      },
      {
        heading: "RF Power Budgeting with dBm",
        body: "Radio links span 15+ orders of magnitude from kilowatt radar pulses (+60 dBm) down to picowatt receiver sensitivity (−100 dBm = 0.1 pW). Expressing power in dBm = 10 log10(P / 1 mW) converts cascade amplifier gains (+G dB) and cable insertion losses (−IL dB) into simple addition/subtraction. Never add two dBm values directly—only add dB gain/loss onto a dBm baseline!",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 1.1 — Electromagnetic spectrum bands and the λ/10 lumped-to-distributed boundary on FR-4 substrates.",
    },
    equations: [
      {
        label: "Guided RF Wavelength & dBm Power Scale",
        latex: "\\lambda_g = \\frac{c}{f\\sqrt{\\varepsilon_{\\text{eff}}}}, \\qquad P_{\\text{dBm}} = 10\\log_{10}\\!\\left(\\frac{P}{1\\,\\text{mW}}\\right)",
        variables: [
          { symbol: "\\lambda_g", meaning: "Guided wavelength inside substrate", unit: "m" },
          { symbol: "c", meaning: "Speed of light in vacuum (3.00 × 10⁸)", unit: "m/s" },
          { symbol: "\\varepsilon_{\\text{eff}}", meaning: "Effective dielectric permittivity", unit: "dimensionless" },
          { symbol: "P_{\\text{dBm}}", meaning: "Absolute logarithmic power referenced to 1 mW", unit: "dBm" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate free-space wavelength λ_0 = c / f = 3.00 × 10⁸ / 2.40 × 10⁹ = 0.125 m.",
      "Divide by dielectric slowing factor √ε_eff = √3.24 = 1.80 to get guided wavelength λ_g.",
      "Take λ_g / 10 for the lumped-trace threshold and convert +23.0 dBm cleanly via 10^(23/10) mW.",
    ],
    workedExample: {
      title: "2.4 GHz Microstrip Wavelength & dBm Transmitter Power",
      given: "A 2.40 GHz Wi-Fi PA delivers +23.0 dBm onto an FR-4 microstrip with effective permittivity ε_eff = 3.24 (c = 3.00 × 10⁸ m/s).",
      required: "Guided wavelength λ_g, maximum lumped-assumption trace length (λ_g / 10), and linear RF output power in mW.",
      formulaLatex: "\\lambda_g = \\frac{3.00\\times 10^8}{2.40\\times 10^9 \\cdot \\sqrt{3.24}}, \\qquad P_{\\text{mW}} = 10^{23.0/10}",
      substitution: "λ_0 = 12.50 cm;  √3.24 = 1.80;  P_mW = 10^(2.30)",
      calculation: "λ_g = 12.50 / 1.80 = 6.94 cm;  λ_g / 10 = 6.94 mm;  P_mW = 199.5 mW (≈ 200 mW)",
      finalAnswer: "λ_g = 6.94 cm,  Lumped limit = 6.94 mm,  Output Power = 200 mW",
      interpretation:
        "Any 2.4 GHz PCB trace longer than ~7 mm behaves as a distributed transmission line whose impedance varies with length, while +23 dBm equals exactly 200 mW.",
    },
    applications: [
      "Quick dB mental math: +3 dB doubles power (2×), +10 dB multiplies by 10×, so +23 dBm = 0 dBm (1 mW) + 20 dB (×100) + 3 dB (×2) = 200 mW!",
      "At 77 GHz automotive radar, λ_0 shrinks to 3.9 mm—allowing full phased-array antennas to etch right onto compact PCB bumpers.",
    ],
    commonMistakes: [
      "Using 20 log10 instead of 10 log10 when converting linear Watts/milliwatts into dBm.",
      "Forgetting √ε_eff when calculating wavelength inside FR-4 PCB or silicon dioxide dielectrics.",
    ],
    summary: [
      "Traces exceeding ~λ_g/10 leave the lumped KCL/KVL regime and require distributed wave modeling.",
      "dBm expresses dynamic microwave power levels cleanly as additive logarithmic gains and losses.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch1-q1",
        type: "numerical",
        prompt: "A radio receiver outputs +10 dBm after passing through a 3 dB attenuator. What was the signal power in milliwatts BEFORE the 3 dB attenuator (i.e. at +13 dBm)?",
        options: ["20 mW", "13 mW", "200 mW"],
        correctIndex: 0,
        explanation: "+13 dBm = 10 dBm (10 mW) + 3 dB (×2) = 20 mW.",
        wrongReason: "Remember +3 dB doubles linear power cleanly.",
        chapterRef: "ch-01-rf-and-microwave-fundamentals",
      },
      {
        id: "rf-ch1-q2",
        type: "numerical",
        prompt: "What is the free-space wavelength λ_0 of a 10.0 GHz X-band radar carrier (c = 3.0 × 10⁸ m/s)?",
        options: ["3.0 cm", "30 cm", "0.30 cm"],
        correctIndex: 0,
        explanation: "λ_0 = 3.0 × 10⁸ / (10 × 10⁹) = 0.030 m = 3.0 cm.",
        wrongReason: "Check powers of ten: 10 GHz = 10¹⁰ Hz.",
        chapterRef: "ch-01-rf-and-microwave-fundamentals",
      },
      {
        id: "rf-ch1-q3",
        type: "conceptual",
        prompt: "If you replace air dielectric (ε_r = 1) inside a coax cable with PTFE (ε_r = 2.1), how does signal wavelength λ inside the cable change at fixed frequency?",
        options: [
          "Shrinks by factor √2.1 ≈ 1.45× because wave phase velocity slows down inside higher permittivity",
          "Expands by 2.1×",
          "Stays completely unchanged",
        ],
        correctIndex: 0,
        explanation: "Higher permittivity slows electromagnetic propagation (v = c/√ε_r), compressing wavelength λ = v/f proportionally.",
        wrongReason: "Dielectric miniaturization shrinks microwave structures inversely as √ε_r.",
        chapterRef: "ch-01-rf-and-microwave-fundamentals",
      },
      {
        id: "rf-ch1-q4",
        type: "mcq",
        prompt: "Why do two separate +10 dBm transmitters combined incoherently NOT sum to +20 dBm?",
        options: [
          "10 mW + 10 mW = 20 mW, which is +13 dBm (adding equal powers raises level by only +3 dB!)",
          "Because dBm subtracts instead of adding",
          "Transmitters cancel completely",
        ],
        correctIndex: 0,
        explanation: "Always convert dBm back to linear milliwatts before adding physical signal powers.",
        wrongReason: "+20 dBm equals 100 mW (ten times 10 mW), not 20 mW.",
        chapterRef: "ch-01-rf-and-microwave-fundamentals",
      },
      {
        id: "rf-ch1-q5",
        type: "application",
        prompt: "At 300 MHz (λ_0 = 1.0 m), when should a designer switch from lumped SPICE R/L/C wire assumptions to transmission-line modeling?",
        options: [
          "Once interconnect trace length approaches or exceeds ~λ/10 = 10 cm (or shorter in dielectrics)",
          "Only above 100 meters",
          "Only for DC power leads",
        ],
        correctIndex: 0,
        explanation: "The λ/10 criterion (~36° electrical phase shift) marks the standard engineering threshold for distributed modeling.",
        wrongReason: "Distributed phase shift becomes non-negligible past λ/10.",
        chapterRef: "ch-01-rf-and-microwave-fundamentals",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Ludwig, R., & Bogdanov, G. RF Circuit Design: Theory and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 2 to examine electromagnetic wave propagation, complex intrinsic impedance, and high-frequency copper skin depth.",
  },
  {
    id: "ch-02-electromagnetic-wave-propagation",
    number: 2,
    title: "Electromagnetic Wave Propagation",
    readingMinutes: 16,
    badgeTitle: "SKIN-EFFECT & WAVE PROPAGATOR",
    introduction: {
      overview:
        "High-frequency alternating currents refuse to flow uniformly through thick copper cross-sections; induced eddy currents push current exponentially onto a sub-micrometer outer skin layer δ_s while dielectric polarization losses (tan δ) absorb wave energy along travel.",
      whyItMatters:
        "At 10 GHz, skin effect crowds current into less than 1 µm of copper surface—increasing RF trace resistance dramatically and making PCB copper foil roughness critical to insertion loss.",
      realWorldConnection:
        "High-speed 112G SerDes channels and satellite Ku-band feeds silver-plate waveguide walls and specify ultra-smooth HVLP copper foil specifically to minimize skin-depth ohmic attenuation α_c.",
      prerequisites: "Chapter 1 microwave frequencies and basic Maxwell curl awareness.",
    },
    prerequisiteBridge:
      "Connects Chapter 1 guided wave speed v_p = c/√ε_r to complex propagation constant γ = α + jβ, dielectric loss tangent, and conductor skin depth δ_s.",
    equationIds: ["RF-SKIN-001"],
    labPredictionPrompt:
      "Calculate how deep 10.0 GHz RF current penetrates into solid copper (σ = 5.8 × 10⁷ S/m) before decaying by 1/e (36.8%).",
    learningObjectives: [
      "Relate Transverse Electromagnetic (TEM) wave phase velocity v_p = 1/√(με), wavenumber β = ω√(με), and intrinsic medium impedance η = √(μ/ε).",
      "Distinguish conductor attenuation α_c (growing as √f due to skin effect) from dielectric loss α_d (growing linearly with f · tan δ).",
      "Calculate electromagnetic Skin Depth δ_s = 1 / √(π f μ σ) inside good conductors.",
      "Compute RF surface sheet resistance R_s = 1 / (σ δ_s) and understand conductor thickness guidelines (t ≥ 4–5 δ_s).",
    ],
    foundationalConcepts: [
      "Skin Depth (δ_s = 1/√(π f μ σ)): characteristic distance inside a conductor where current density falls to e⁻¹ (36.8%); shrinks as 1/√f.",
      "Dielectric Loss Tangent (tan δ = ε''/ε'): ratio of dissipative conduction/polarization loss to lossless reactive displacement current inside substrates (FR-4 tan δ ≈ 0.02 vs. PTFE/Rogers ~0.002).",
      "Surface Resistance R_s = √(π f μ / σ): effective Ohms-per-square sheet resistance seen by high-frequency skin currents.",
    ],
    detailedTheory: [
      {
        heading: "Wave Propagation Constant γ = α + jβ and Intrinsic Impedance",
        body: "Plane TEM waves propagating along +z obey phasor form E(z) = E_0 e^(−γz) = E_0 e^(−αz) e^(−jβz), where attenuation α (Np/m) measures amplitude decay and phase constant β = ω/v_p = 2π/λ (rad/m) tracks phase rotation. In vacuum, η_0 = √(μ_0/ε_0) ≈ 376.7 Ω; inside dielectric ε_r, intrinsic wave impedance drops to η_0 / √ε_r. Low-loss dielectrics introduce small dielectric attenuation α_d ≈ (π f √ε_r / c) tan δ, explaining why cheap lossy FR-4 ruins multi-GHz RF links unless swapped for low-tan δ PTFE laminates.",
        assumptions: "Good-conductor approximation (σ ≫ ωε) inside non-magnetic copper/silver traces (μ = μ_0).",
      },
      {
        heading: "Skin Effect Physics and Plating Thickness",
        body: "By Lenz's law, time-varying magnetic flux inside a wire induces opposing internal eddy currents that cancel current deep in the core and reinforce flow near the outer perimeter. Solving Maxwell's diffusion equation inside metal yields exponential decay J(z) = J_0 e^(−z/δ_s) with δ_s = 1/√(π f μ_0 σ). Once metal thickness exceeds ~4–5 δ_s, >98% of RF current flows near the surface—meaning gold/copper plating only a few micrometers thick conducts identically to solid bulk metal at microwave frequencies!",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 2.1 — Orthogonal TEM E/H fields decaying exponentially inside a conductor wall over skin depth δ_s.",
    },
    equations: [
      {
        label: "Good-Conductor Skin Depth & RF Surface Sheet Resistance",
        latex: "\\delta_s = \\frac{1}{\\sqrt{\\pi f \\mu_0 \\sigma}}, \\qquad R_s = \\frac{1}{\\sigma\\,\\delta_s} = \\sqrt{\\frac{\\pi f \\mu_0}{\\sigma}}",
        variables: [
          { symbol: "\\delta_s", meaning: "Electromagnetic skin depth (1/e current decay)", unit: "m" },
          { symbol: "\\sigma", meaning: "Bulk DC metal conductivity (Cu: 5.8 × 10⁷)", unit: "S/m" },
          { symbol: "\\mu_0", meaning: "Free-space permeability (4π × 10⁻⁷)", unit: "H/m" },
          { symbol: "R_s", meaning: "High-frequency RF surface sheet resistance", unit: "Ω/sq" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate product π f μ_0 σ for copper (σ = 5.8 × 10⁷ S/m) at f = 10.0 GHz (10¹⁰ Hz).",
      "Take inverse square root to isolate skin depth δ_s in meters (converting to micrometers × 10⁶).",
      "Divide 1 / (σ · δ_s) to obtain effective RF sheet resistance R_s in mΩ/sq.",
    ],
    workedExample: {
      title: "10 GHz Copper Skin Depth and RF Surface Resistance",
      given: "Copper trace with conductivity σ = 5.80 × 10⁷ S/m, μ_0 = 4π × 10⁻⁷ H/m, operating at f = 10.0 GHz.",
      required: "Skin depth δ_s (µm) and RF surface sheet resistance R_s (mΩ/sq).",
      formulaLatex: "\\delta_s = \\frac{1}{\\sqrt{\\pi (10^{10})(4\\pi\\times 10^{-7})(5.80\\times 10^7)}}, \\qquad R_s = \\frac{1}{\\sigma\\,\\delta_s}",
      substitution: "π f μ_0 σ = 4π² × 5.80 × 10¹⁰ = 2.2898 × 10¹² m⁻²",
      calculation: "δ_s = 1 / √(2.2898×10¹²) = 6.608 × 10⁻⁷ m = 0.661 µm;  R_s = 1 / (5.80×10⁷ × 6.608×10⁻⁷) = 0.02609 Ω/sq = 26.1 mΩ/sq",
      finalAnswer: "δ_s = 0.661 µm,  R_s = 26.1 mΩ/sq",
      interpretation:
        "Even on a thick 35 µm (1 oz) PCB trace, 10 GHz current squeezes entirely into the outer 0.66 µm skin—over 50× thinner than the foil, inflating RF resistance proportionately.",
    },
    applications: [
      "Nickel electroless plating (`ENIG`) is magnetic (μ_r ≫ 1), shrinking skin depth sharply and boosting 10+ GHz PCB trace loss compared to bare copper or immersion silver.",
      "Microwave cavity resonators plate cheap brass/aluminum blocks with 3–5 µm of pure silver because currents stay strictly within ~0.6–2 µm of the interior wall.",
    ],
    commonMistakes: [
      "Using DC wire resistance R = ρ L / A in GHz link budgets instead of skin-limited surface resistance R_s.",
      "Assuming dielectric attenuation α_d dominates at low frequencies or conductor loss α_c dominates at extreme mmWave—conductor loss grows as √f while dielectric loss grows faster linearly as f!",
    ],
    summary: [
      "Skin effect confines GHz currents within δ_s ∝ 1/√f of conductor surfaces, making surface resistance grow as √f.",
      "Low-tan δ substrates and smooth copper foils minimize combined dielectric and skin attenuation at microwave frequencies.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch2-q1",
        type: "numerical",
        prompt: "If copper skin depth at 1.0 GHz is 2.09 µm, what is copper skin depth at 4.0 GHz (4× frequency)?",
        options: ["1.045 µm (halves)", "4.18 µm", "0.52 µm"],
        correctIndex: 0,
        explanation: "Because δ_s ∝ 1/√f, quadrupling frequency halves skin depth: 2.09 / √4 = 1.045 µm.",
        wrongReason: "Skin depth scales inversely as the square root of frequency.",
        chapterRef: "ch-02-electromagnetic-wave-propagation",
      },
      {
        id: "rf-ch2-q2",
        type: "conceptual",
        prompt: "Why do millimeter-wave (28 GHz) radar boards switch away from standard green FR-4 fiberglass (tan δ ≈ 0.02) to PTFE/ceramic substrates (tan δ ≈ 0.002)?",
        options: [
          "Dielectric attenuation α_d grows linearly with BOTH frequency and tan δ, causing intolerable dB/cm signal absorption in FR-4 at 28 GHz",
          "FR-4 turns magnetic above 1 GHz",
          "PTFE eliminates skin depth completely",
        ],
        correctIndex: 0,
        explanation: "Ten-fold lower loss tangent slashes dielectric heating loss per centimeter by ~10× at mmWave.",
        wrongReason: "High-frequency dielectric polarization friction in epoxy resin absorbs RF power rapidly.",
        chapterRef: "ch-02-electromagnetic-wave-propagation",
      },
      {
        id: "rf-ch2-q3",
        type: "mcq",
        prompt: "Why does gold-over-nickel (`ENIG`) surface finish degrade 24 GHz microstrip insertion loss compared to bare copper?",
        options: [
          "Ferromagnetic nickel has high relative permeability μ_r ≫ 1 and lower conductivity, dramatically shrinking skin depth and raising R_s",
          "Gold is an insulator",
          "Nickel doubles substrate ε_r",
        ],
        correctIndex: 0,
        explanation: "Remember δ_s = 1/√(π f μ σ) has permeability μ in the denominator and R_s = √(π f μ / σ) has μ in the numerator!",
        wrongReason: "Because skin depth is <1 µm, current flows directly inside the resistive nickel under-layer.",
        chapterRef: "ch-02-electromagnetic-wave-propagation",
      },
      {
        id: "rf-ch2-q4",
        type: "numerical",
        prompt: "What is the approximate intrinsic wave impedance η inside a lossless non-magnetic medium with ε_r = 4.0 (given free-space η_0 = 377 Ω)?",
        options: ["188.5 Ω", "754 Ω", "94.25 Ω"],
        correctIndex: 0,
        explanation: "η = η_0 / √ε_r = 377 / √4.0 = 188.5 Ω.",
        wrongReason: "Intrinsic impedance drops inversely with refractive index √ε_r.",
        chapterRef: "ch-02-electromagnetic-wave-propagation",
      },
      {
        id: "rf-ch2-q5",
        type: "application",
        prompt: "To avoid high-frequency current loss through excessive copper roughness, how smooth should PCB copper surface profile be relative to 20 GHz skin depth (~0.47 µm)?",
        options: [
          "Surface RMS roughness well below δ_s (≤ 0.3–0.5 µm using HVLP foil)",
          "Roughness ≥ 20 µm improves bonding and lowers RF loss",
          "Copper roughness affects only DC",
        ],
        correctIndex: 0,
        explanation: "When copper teeth exceed skin depth, RF currents must detour up and down every microscopic tooth, multiplying effective trace resistance.",
        wrongReason: "At DC, current fills the whole cross-section; at GHz, current hugs the rough foil skin!",
        chapterRef: "ch-02-electromagnetic-wave-propagation",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 3 to derive voltage/current standing waves and input impedance transformations along finite transmission lines.",
  },
  {
    id: "ch-03-transmission-line-theory",
    number: 3,
    title: "Transmission Line Theory",
    readingMinutes: 17,
    badgeTitle: "TRANSMISSION LINE ANALYST",
    introduction: {
      overview:
        "By modeling a continuous pair of conductors as an infinite cascade of differential R'Δz, L'Δz, G'Δz, and C'Δz segments, Telegrapher's Equations govern wave travel along PCB traces and coaxial cables—predicting how a terminating load Z_L transforms into totally different impedances Z_in(l) down the line.",
      whyItMatters:
        "At microwave frequencies, short open-circuited or short-circuited wire stubs behave exactly like pure inductors and capacitors—forming resonant filters and matching networks with zero discrete SMD parts!",
      realWorldConnection:
        "Every RF power amplifier PCB layout replaces lossy bulky SMD inductors at 2–60 GHz with crisp etched shorted or open transmission-line stubs predicted directly by Z_in(l).",
      prerequisites: "Chapter 1 electrical length and Course 05 AC phasors.",
    },
    prerequisiteBridge:
      "Applies distributed per-unit-length R'L'G'C' modeling (extending Course 04 Chapter 2 RC wires with series inductance L') to derive lossless input impedance transformation.",
    equationIds: ["RF-TLINE-001"],
    labPredictionPrompt:
      "Predict whether a shorted 50 Ω transmission line stub of electrical length 30° (λ/12) behaves at its input terminals like a resistor, an inductor, or a capacitor.",
    learningObjectives: [
      "Formulate Telegrapher's Equations from per-unit-length distributed R', L', G', C' parameters.",
      "Apply the lossless input impedance formula Z_in(l) = Z_0 [Z_L + j Z_0 tan(β l)] / [Z_0 + j Z_L tan(β l)].",
      "Synthesize pure reactive inductors and capacitors using shorted (Z_sc = j Z_0 tan(β l)) and open (Z_oc = −j Z_0 cot(β l)) stubs.",
      "Recognize half-wavelength (λ/2 repeats Z_L identically) and quarter-wavelength (λ/4 inverts shorts ↔ opens) landmarks.",
    ],
    foundationalConcepts: [
      "Lossless Standing-Wave Voltage/Current Phasors: general solutions combine forward (+z) and backward (−z) traveling waves V(z) = V₀⁺ e^(−jβz) + V₀⁻ e^(+jβz).",
      "Periodic λ/2 Repetition: since tan(β · λ/2) = tan(π) = 0, EVERY half-wavelength section repeats load impedance Z_L identically!",
      "Quarter-Wave Short-Open Inverter: at l = λ/4 (βl = π/2), a dead short at the far end looks like an infinite open circuit at the input (creating RF bias chokes!).",
    ],
    detailedTheory: [
      {
        heading: "Telegrapher's Equations and Impedance Transformation",
        body: "Writing KVL and KCL across an infinitesimal line slice Δz gives dV/dz = −(R' + jωL')I and dI/dz = −(G' + jωC')V. Eliminating I produces wave equation d²V/dz² − γ²V = 0 with γ = √[(R'+jωL')(G'+jωC')]. For a lossless line (R' = G' = 0), γ = jβ = jω√(L'C') and voltage-to-current wave ratio locks to Z_0 = √(L'/C'). Taking V/I at distance l back toward the generator from load Z_L yields Z_in(l) = Z_0 [Z_L + j Z_0 tan(βl)] / [Z_0 + j Z_L tan(βl)].",
        assumptions: "TEM/quasi-TEM uniform lossless transmission line in sinusoidal steady state.",
      },
      {
        heading: "Stub Reactances and Quarter-Wave Bias Feeds",
        body: "Plugging Z_L = 0 (short circuit) gives Z_sc(l) = +j Z_0 tan(βl): for 0 < l < λ/4, tan(βl) > 0, so a short stub acts as a pure INDUCTOR! Plugging Z_L → ∞ (open circuit) gives Z_oc(l) = −j Z_0 cot(βl): for 0 < l < λ/4, an open stub acts as a pure CAPACITOR! At exact l = λ/4, tan(π/2) → ∞ flips Z_sc → ∞ (an open circuit!), allowing DC drain bias to inject cleanly onto a 5 GHz RF line without loading RF power to ground.",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 3.1 — Distributed RLGC transmission-line model alongside shorted inductive stub and λ/4 RF bias choke.",
    },
    equations: [
      {
        label: "Lossless Input Impedance & Short/Open Stub Reactances",
        latex: "Z_{\\text{in}}(l) = Z_0 \\frac{Z_L + j Z_0 \\tan(\\beta l)}{Z_0 + j Z_L \\tan(\\beta l)}, \\qquad Z_{sc} = j Z_0 \\tan(\\beta l), \\qquad Z_{oc} = -j Z_0 \\cot(\\beta l)",
        variables: [
          { symbol: "Z_0", meaning: "Line characteristic impedance", unit: "Ω" },
          { symbol: "Z_L", meaning: "Load impedance at z = 0", unit: "Ω" },
          { symbol: "\\beta l", meaning: "Electrical line length (2π l / λ_g)", unit: "rad (or deg)" },
        ],
      },
    ],
    derivationSteps: [
      "Set Z_L = 0 in Z_in(l) for a shorted stub: Z_sc = Z_0 (j Z_0 tan(βl)) / Z_0 = +j Z_0 tan(βl).",
      "Evaluate tan(30°) = 1/√3 = 0.57735 for electrical length l = λ/12 (βl = 30°).",
      "Equate positive reactance X = 2π f L_eq at f = 2.40 GHz to extract equivalent lumped inductance.",
    ],
    workedExample: {
      title: "Equivalent Inductance & Capacitance of Microwave Microstrip Stubs",
      given: "A lossless Z_0 = 50.0 Ω microstrip line operates at f = 2.40 GHz. Stub A is short-circuited of length l_A = λ_g / 12 (β l_A = 30°); Stub B is open-circuited of length l_B = λ_g / 8 (β l_B = 45°).",
      required: "Input impedances Z_sc and Z_oc, plus equivalent lumped inductance L_eq (nH) of Stub A and capacitance C_eq (pF) of Stub B.",
      formulaLatex: "Z_{sc} = j 50\\tan(30^\\circ), \\qquad Z_{oc} = -j 50\\cot(45^\\circ)",
      substitution: "tan(30°) = 0.57735;  cot(45°) = 1.000;  ω = 2π × 2.40×10⁹ = 1.508 × 10¹⁰ rad/s",
      calculation: "Z_sc = +j 28.87 Ω → L_eq = 28.87 / (1.508×10¹⁰) = 1.914 nH;  Z_oc = −j 50.0 Ω → C_eq = 1 / (50.0 × 1.508×10¹⁰) = 1.326 pF",
      finalAnswer: "Stub A: +j 28.87 Ω (1.91 nH inductor),  Stub B: −j 50.0 Ω (1.33 pF capacitor)",
      interpretation:
        "Etched copper traces a fraction of a wavelength long act cleanly as high-Q microwave inductors and capacitors without discrete SMD parasitic self-resonance.",
    },
    applications: [
      "Quarter-wave λ/4 shorted stubs ground out lightning/DC ESD safely on GPS antenna feeds while appearing as an infinite open circuit at 1.575 GHz.",
      "Radial fan-shaped open stubs ('butterfly stubs') widen impedance-null bandwidth cleanly across RF bias decoupling lines.",
    ],
    commonMistakes: [
      "Evaluating tan(βl) with calculators accidentally set to Radians when entering degrees (or vice versa!).",
      "Assuming an open-ended line ALWAYS reads ∞ Ω back at its input—an open λ/4 stub actually reads 0 Ω dead short!",
    ],
    summary: [
      "Lossless transmission lines rotate impedances periodically every λ/2 while inverting across λ/4.",
      "Shorted stubs < λ/4 act inductively (+jX), whereas open stubs < λ/4 act capacitively (−jX).",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch3-q1",
        type: "numerical",
        prompt: "What input impedance does an IDEAL lossless open-circuited 50 Ω line present at electrical length l = λ/4 (βl = 90°)?",
        options: ["0 Ω (dead short circuit!)", "∞ Ω (open circuit)", "50 Ω"],
        correctIndex: 0,
        explanation: "Z_oc = −j 50 cot(90°) = 0 Ω! Quarter-wave transforms open circuits cleanly into dead shorts.",
        wrongReason: "Remember λ/4 inverts impedances: Z_in = Z_0² / Z_L.",
        chapterRef: "ch-03-transmission-line-theory",
      },
      {
        id: "rf-ch3-q2",
        type: "conceptual",
        prompt: "Why do microwave amplifiers inject DC supply voltage onto a 5 GHz RF line through a SHORTED λ/4 stub (grounded through an RF bypass capacitor)?",
        options: [
          "At 5 GHz, the λ/4 short transforms into an infinite open circuit at the main line so zero RF energy leaks into the power supply",
          "It doubles DC voltage",
          "It blocks DC current while passing RF",
        ],
        correctIndex: 0,
        explanation: "A λ/4 RF-shorted stub acts as an ideal high-Q RF choke at the design frequency while passing DC cleanly.",
        wrongReason: "The RF bypass capacitor grounds the stub end ONLY at 5 GHz without shorting DC!",
        chapterRef: "ch-03-transmission-line-theory",
      },
      {
        id: "rf-ch3-q3",
        type: "numerical",
        prompt: "If a 50 Ω line is terminated in Z_L = (35 − j 20) Ω and measures l = λ/2 (180°), what is input impedance Z_in?",
        options: ["(35 − j 20) Ω (repeats identically)", "(35 + j 20) Ω", "50 Ω"],
        correctIndex: 0,
        explanation: "Every exact integer multiple of λ/2 satisfies tan(nπ) = 0, returning Z_in = Z_L unchanged.",
        wrongReason: "Half-wave lines mirror arbitrary loads 1:1 regardless of Z_0.",
        chapterRef: "ch-03-transmission-line-theory",
      },
      {
        id: "rf-ch3-q4",
        type: "mcq",
        prompt: "What lumped component does a short-circuited lossless stub of length l = 0.35 λ (between λ/4 and λ/2) act as?",
        options: [
          "A Capacitor (−j reactance, because tan(βl) is negative in the 2nd quadrant)",
          "An Inductor (+j reactance)",
          "A pure resistor",
        ],
        correctIndex: 0,
        explanation: "At 0.35 λ, βl = 126°, where tan(126°) = −1.376 → Z_sc = −j 1.376 Z_0 (capacitive!).",
        wrongReason: "Short stubs switch from inductive (0 < l < λ/4) to capacitive (λ/4 < l < λ/2) right past resonance at λ/4.",
        chapterRef: "ch-03-transmission-line-theory",
      },
      {
        id: "rf-ch3-q5",
        type: "application",
        prompt: "Why do high-speed digital/RF connectors strictly match trace impedance to Z_0 rather than using thick fat wide traces everywhere?",
        options: [
          "Thick traces raise C' and lower L', dropping Z_0 = √(L'/C') well below 50 Ω and causing severe impedance mismatch reflections",
          "Wide traces radiate infinite gamma rays",
          "Narrow traces have zero resistance",
        ],
        correctIndex: 0,
        explanation: "Trace geometry (width vs. height above ground plane) locks Z_0 = √(L'/C'), not minimum DC resistance.",
        wrongReason: "Always maintain fixed width-to-height ratio to preserve 50 Ω Z_0 across bends and pads.",
        chapterRef: "ch-03-transmission-line-theory",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Balanis, C. A. Advanced Engineering Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 4 to calculate characteristic impedance Z_0 directly from physical coaxial, microstrip, and stripline dimensions.",
  },
  {
    id: "ch-04-characteristic-impedance",
    number: 4,
    title: "Characteristic Impedance",
    readingMinutes: 15,
    badgeTitle: "IMPEDANCE GEOMETRY ENGINEER",
    introduction: {
      overview:
        "Characteristic impedance Z_0 = √(L'/C') is NOT an ohmic dissipative resistance—an infinitely long lossless 50 Ω cable turns zero energy into heat, yet absorbs power endlessly at V/I = 50 Ω purely by pushing traveling electric and magnetic fields outward at speed v_p.",
      whyItMatters:
        "Standardizing instrumentation, connectors, and antennas at 50 Ω (a compromise between minimum coaxial attenuation at 77 Ω and peak power handling at 30 Ω) lets global RF hardware interconnect without reflection.",
      realWorldConnection:
        "PCB fab houses etch controlled-impedance 50 Ω microstrips and 90/100 Ω USB/PCIe differential pairs by controlling copper width w, dielectric height h, and glass-weave permittivity.",
      prerequisites: "Chapter 3 Telegrapher's Z_0 = √(L'/C') and electrostatics/magnetostatics.",
    },
    prerequisiteBridge:
      "Connects Chapter 3's algebraic parameter Z_0 = √(L'/C') directly to physical geometry of coaxial cables, microstrips, and striplines (extending Course 05 capacitance basics).",
    equationIds: ["RF-Z0-001"],
    labPredictionPrompt:
      "Compute the characteristic impedance Z_0 and phase speed v_p of a PTFE coaxial cable with outer shield radius b = 1.475 mm and inner wire radius a = 0.45 mm.",
    learningObjectives: [
      "Explain physically why lossless Z_0 = √(L'/C') is real and frequency-independent without dissipating energy.",
      "Derive coaxial characteristic impedance Z_0 = (60 / √ε_r) ln(b / a) from coaxial L' and C' per unit length.",
      "Distinguish homogeneous Coax/Stripline (pure TEM) from inhomogeneous Microstrip (quasi-TEM with mixed air + substrate ε_eff).",
      "Identify why RF engineering standardizes on 50 Ω coax vs. 75 Ω video/CATV distribution coax.",
    ],
    foundationalConcepts: [
      "Lossless Real Z_0: ratio of forward voltage wave V₀⁺ to forward current wave I₀⁺ depends strictly on √(L'/C') geometry and dielectric ε_r—independent of cable length!",
      "50 Ω Compromise: air-filled coax hits minimum attenuation per meter around ~77 Ω (basis for 75 Ω CATV video links) and maximum breakdown power around ~30 Ω; 50 Ω strikes the geometric/practical optimum.",
      "Differential Pair Odd-Mode Impedance (Z_diff = 2 Z_odd): tightly coupled differential traces lower individual odd-mode impedance slightly below single-ended Z_0 due to mutual inter-trace capacitance.",
    ],
    detailedTheory: [
      {
        heading: "Coaxial Geometry, Capacitance, and Characteristic Impedance",
        body: "For concentric coaxial cylinders of inner conductor radius a and outer shield inner radius b filled with dielectric ε_r, Gauss's law yields C' = 2π ε_0 ε_r / ln(b/a) and Ampere's law gives L' = (μ_0 / 2π) ln(b/a). Taking Z_0 = √(L'/C') = (1 / 2π) √(μ_0 / ε_0 ε_r) ln(b/a) cleanly evaluates η_0/(2π) ≈ 376.7 / (2π) = 59.96 Ω ≈ 60 Ω → Z_0 = (60 / √ε_r) ln(b/a)! Meanwhile √(L' C') = √(μ_0 ε_0 ε_r) = 1/v_p, confirming wave speed depends solely on dielectric ε_r.",
        assumptions: "Concentric TEM lossless coaxial line with non-magnetic dielectric (μ = μ_0).",
      },
      {
        heading: "Microstrip Quasi-TEM vs. Buried Stripline",
        body: "On outer PCB layers, a microstrip copper trace sits atop FR-4/Rogers substrate while air sits above it—splitting electric field lines between air (ε_r = 1) and dielectric (ε_r). Consequently, effective permittivity obeys 1 < ε_eff < ε_r (roughly (ε_r + 1)/2 + ...) and Hammerstad/Wheeler formulas set Z_0 from w/h ratio. Burying the trace cleanly between TWO solid ground planes (Stripline) traps 100% of fields inside one uniform ε_r, yielding true dispersion-free TEM propagation and built-in EMI shielding.",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 4.1 — Coaxial b/a field distribution vs. outer PCB Microstrip (mixed air/dielectric) and buried Stripline cross-sections.",
    },
    equations: [
      {
        label: "Coaxial Characteristic Impedance & Phase Velocity",
        latex: "Z_0 = \\frac{60}{\\sqrt{\\varepsilon_r}}\\ln\\!\\left(\\frac{b}{a}\\right), \\qquad C' = \\frac{2\\pi\\varepsilon_0\\varepsilon_r}{\\ln(b/a)}, \\qquad v_p = \\frac{c}{\\sqrt{\\varepsilon_r}}",
        variables: [
          { symbol: "a, b", meaning: "Inner conductor radius and outer shield inner radius", unit: "mm (ratio b/a)" },
          { symbol: "\\varepsilon_r", meaning: "Relative permittivity of insulating spacer", unit: "dimensionless" },
          { symbol: "C'", meaning: "Capacitance per unit cable length", unit: "F/m (or pF/m)" },
        ],
      },
    ],
    derivationSteps: [
      "Compute conductor radius ratio b/a = 1.475 / 0.450 = 3.2778 and natural log ln(3.2778) = 1.1872.",
      "Multiply (60 / √2.10) × 1.1872 to obtain Z_0 ≈ 49.2 Ω (RG-58 / RG-316 50 Ω coax geometry).",
      "Evaluate phase velocity c / √2.10 and unit capacitance C' = 1 / (Z_0 v_p).",
    ],
    workedExample: {
      title: "PTFE Coaxial Cable Impedance, Speed & Unit Capacitance",
      given: "A microwave coaxial cable uses PTFE insulation (ε_r = 2.10), inner copper wire diameter 2a = 0.90 mm (a = 0.45 mm), and outer braid inner diameter 2b = 2.95 mm (b = 1.475 mm).",
      required: "Characteristic impedance Z_0 (Ω), wave phase velocity v_p (m/s), and capacitance per meter C' (pF/m).",
      formulaLatex: "Z_0 = \\frac{60}{\\sqrt{2.10}}\\ln\\!\\left(\\frac{1.475}{0.450}\\right), \\qquad v_p = \\frac{3.00\\times 10^8}{\\sqrt{2.10}}, \\qquad C' = \\frac{1}{Z_0 v_p}",
      substitution: "b/a = 3.2778 → ln(3.2778) = 1.1872;  √2.10 = 1.4491",
      calculation: "Z_0 = (60 / 1.4491) × 1.1872 = 41.404 × 1.1872 = 49.16 Ω;  v_p = 2.070 × 10⁸ m/s (69% of c);  C' = 1 / (49.16 × 2.070×10⁸) = 98.3 pF/m",
      finalAnswer: "Z_0 = 49.2 Ω (nominal 50 Ω),  v_p = 2.07 × 10⁸ m/s,  C' = 98.3 pF/m",
      interpretation:
        "Changing shield-to-core ratio b/a or PTFE foam density tunes cable impedance directly—and every 1 meter of standard 50 Ω coax adds nearly 100 pF of shunt capacitance if misused at low frequency!",
    },
    applications: [
      "Time-Domain Reflectometry (TDR) sends a fast step pulse down a cable and maps echoes at t = 2d / v_p directly to exact millimeter fault locations.",
      "Solid vs. foam-injected PTFE lowers ε_r toward ~1.4 to push v_p closer to 85% c and cut dielectric cable loss.",
    ],
    commonMistakes: [
      "Measuring an open-ended 10-foot 50 Ω coax cable with a DC ohmmeter expecting to read 50 Ω (a DC ohmmeter reads ∞ Ω; Z_0 governs dynamic high-frequency traveling waves!).",
      "Assuming widening a coax core wire leaves Z_0 unchanged—widening a shrinks b/a, dropping Z_0 sharply.",
    ],
    summary: [
      "Characteristic impedance Z_0 = √(L'/C') is fixed strictly by cross-sectional geometry and dielectric ε_r, independent of line length.",
      "Microstrip carries quasi-TEM waves partly in air and substrate; coax and buried stripline confine fields in uniform ε_r.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch4-q1",
        type: "numerical",
        prompt: "If a coaxial cable has characteristic impedance Z_0 = 50 Ω and propagation velocity v_p = 2.0 × 10⁸ m/s, what is its inductance per meter L'?",
        options: ["250 nH/m", "100 nH/m", "50 nH/m"],
        correctIndex: 0,
        explanation: "Since Z_0 = √(L'/C') and v_p = 1/√(L'C'), multiplying Z_0 · v_p? Wait: Z_0 / v_p = L'! Check: (L'/C')^(1/2) · (L'C')^(1/2) = L' = 50 / (2.0×10⁸) = 250 × 10⁻⁹ H/m = 250 nH/m.",
        wrongReason: "Recall L' = Z_0 / v_p and C' = 1 / (Z_0 v_p).",
        chapterRef: "ch-04-characteristic-impedance",
      },
      {
        id: "rf-ch4-q2",
        type: "conceptual",
        prompt: "Why does cutting a 50 Ω coaxial cable from 10 meters down to 10 centimeters keep Z_0 identically equal to 50 Ω?",
        options: [
          "Both L' and C' scale identically per unit length, so their ratio √(L'/C') cancels length completely",
          "Because 50 Ω resistors are soldered at both ends",
          "Because copper length cancels speed of light",
        ],
        correctIndex: 0,
        explanation: "Characteristic impedance is an intensive cross-sectional geometry property, not total bulk length resistance.",
        wrongReason: "Check √[(L'·l)/(C'·l)] = √(L'/C').",
        chapterRef: "ch-04-characteristic-impedance",
      },
      {
        id: "rf-ch4-q3",
        type: "mcq",
        prompt: "Why was 50 Ω chosen as the global RF coaxial standard instead of 75 Ω or 30 Ω?",
        options: [
          "Balances minimum cable attenuation (~77 Ω in air coax) against maximum high-power breakdown handling (~30 Ω)",
          "50 Ω is the exact resistance of pure copper",
          "Antennas cannot radiate at 75 Ω",
        ],
        correctIndex: 0,
        explanation: "Air-dielectric coax optimizes peak voltage/power handling near 30 Ω and lowest insertion loss near 77 Ω; ~50 Ω balances both.",
        wrongReason: "Receive-only video/cable TV uses 75 Ω specifically for minimum attenuation without high transmit power.",
        chapterRef: "ch-04-characteristic-impedance",
      },
      {
        id: "rf-ch4-q4",
        type: "conceptual",
        prompt: "In a PCB outer-layer Microstrip (trace above ground plane on ε_r = 4.2 FR-4 with air above), where does its effective permittivity ε_eff lie?",
        options: ["Strictly between 1.0 and 4.2 (e.g. ~3.1)", "Greater than 4.2", "Equal to 1.0"],
        correctIndex: 0,
        explanation: "Electric field lines split partly in ε_r = 4.2 resin and partly in ε_r = 1 air, averaging out in between.",
        wrongReason: "Only buried Stripline (sandwiched completely inside substrate) sees ε_eff = ε_r.",
        chapterRef: "ch-04-characteristic-impedance",
      },
      {
        id: "rf-ch4-q5",
        type: "application",
        prompt: "To keep microstrip characteristic impedance fixed at 50 Ω when switching to a THINNER dielectric layer (halving height h), how must copper trace width w change?",
        options: [
          "Narrow trace width w roughly in half to preserve fixed w/h ratio",
          "Double trace width w",
          "Keep w unchanged",
        ],
        correctIndex: 0,
        explanation: "Bringing ground closer boosts capacitance C'; narrowing width w restores original L'/C' balance.",
        wrongReason: "Thin high-density HDI boards require very fine 3–4 mil microstrip widths for 50 Ω.",
        chapterRef: "ch-04-characteristic-impedance",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Bogatin, E. Signal and Power Integrity—Simplified.",
    ],
    furtherExploration: "Proceed to Chapter 5 to quantify reflected power, Return Loss, and Voltage Standing Wave Ratio (VSWR) when loads deviate from Z_0.",
  },
  {
    id: "ch-05-reflection-coefficient-and-vswr",
    number: 5,
    title: "Reflection Coefficient and VSWR",
    readingMinutes: 16,
    badgeTitle: "STANDING WAVE ANALYST",
    introduction: {
      overview:
        "Whenever a traveling wave encounters a load impedance Z_L unequal to characteristic impedance Z_0, boundary continuity forces part of the wave backward—superposing incident and reflected waves into stationary Standing Waves measured by Reflection Coefficient Γ and VSWR.",
      whyItMatters:
        "High reflections steal antenna radiated power, burn out final RF power amplifier transistors via standing-wave voltage peaks, and distort high-speed bits via inter-symbol echoes.",
      realWorldConnection:
        "Cellular base-station technicians sweep antennas daily using VSWR and Return Loss (< 1.5:1 VSWR / > 14 dB Return Loss) to verify weatherproof connectors haven't corroded.",
      prerequisites: "Chapter 3 forward/backward traveling waves and complex arithmetic.",
    },
    prerequisiteBridge:
      "Connects Chapter 3's forward/backward wave superposition directly to complex reflection coefficient Γ_L, VSWR, Return Loss dB, and mismatch power delivery.",
    equationIds: ["RF-VSWR-001"],
    labPredictionPrompt:
      "Calculate |Γ|, VSWR, Return Loss (dB), and exact fraction of incident power delivered to a mismatched Z_L = (75 + j 25) Ω antenna fed by 50 Ω coax.",
    learningObjectives: [
      "Compute complex voltage reflection coefficient Γ_L = (Z_L − Z_0) / (Z_L + Z_0) across resistive and complex reactive loads.",
      "Relate standing-wave peak-to-trough ratio VSWR = (1 + |Γ|) / (1 − |Γ|) directly to |Γ|.",
      "Compute Return Loss RL = −20 log10 |Γ| (dB) and Mismatch Transmission Fraction 1 − |Γ|².",
      "Predict distance between consecutive standing-wave voltage maxima/minima (λ/2 periodicity).",
    ],
    foundationalConcepts: [
      "Complex Reflection Coefficient (Γ = |Γ| ∠ θ): bounded inside the unit circle |Γ| ≤ 1 for all passive loads; |Γ| = 0 means perfect 100% matched absorption, |Γ| = 1 means total reflection (open, short, or pure reactive stub).",
      "VSWR Limits (1 ≤ VSWR < ∞): ratio of constructive peak voltage V_max = |V⁺|(1 + |Γ|) to destructive trough V_min = |V⁺|(1 − |Γ|).",
      "Power Conservation: fraction of incident power reflected backward equals |Γ|², leaving (1 − |Γ|²) delivered cleanly into the real part of the load.",
    ],
    detailedTheory: [
      {
        heading: "Boundary Continuity and Reflection Coefficient",
        body: "At load plane z = 0, total voltage V(0) = V₀⁺ + V₀⁻ and total current I(0) = (V₀⁺ − V₀⁻)/Z_0 must obey Ohm's law V(0)/I(0) = Z_L. Solving for Γ_L = V₀⁻ / V₀⁺ yields (Z_L − Z_0)/(Z_L + Z_0). Check limiting anchors: matched load Z_L = Z_0 gives Γ = 0; open Z_L → ∞ gives Γ = +1 (in-phase double voltage peak at open end!); short Z_L = 0 gives Γ = −1 (180° inverted zero voltage at short!).",
        assumptions: "Passive linear load Z_L with real lossless characteristic impedance Z_0.",
      },
      {
        heading: "VSWR, Return Loss, and Power Delivery",
        body: "Moving back along a lossless line changes phase cleanly: V(l) = V₀⁺ [e^(jβl) + Γ_L e^(−jβl)]. Wherever incident and reflected phasors align in phase, voltage peaks at |V_max| = |V₀⁺|(1 + |Γ|); a quarter-wavelength λ/4 away they cancel down to |V_min| = |V₀⁺|(1 − |Γ|). Their ratio defines VSWR = (1 + |Γ|)/(1 − |Γ|). Note that consecutive peaks repeat every λ/2! RF datasheets typically quote Return Loss RL = −20 log10|Γ| (higher dB = better match: 10 dB RL → 10% reflected, 20 dB RL → 1% reflected).",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 5.1 — Standing-wave voltage envelope |V(z)| along a mismatched 50 Ω line illustrating V_max/V_min peaks spaced by λ/2.",
    },
    equations: [
      {
        label: "Reflection Coefficient, VSWR, Return Loss & Power Delivered",
        latex: "\\Gamma_L = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\qquad \\text{VSWR} = \\frac{1 + |\\Gamma_L|}{1 - |\\Gamma_L|}, \\qquad \\text{RL} = -20\\log_{10}|\\Gamma_L|, \\qquad \\frac{P_L}{P_{\\text{inc}}} = 1 - |\\Gamma_L|^2",
        variables: [
          { symbol: "\\Gamma_L", meaning: "Complex load voltage reflection coefficient", unit: "dimensionless" },
          { symbol: "\\text{VSWR}", meaning: "Voltage Standing Wave Ratio (≥ 1)", unit: "ratio" },
          { symbol: "\\text{RL}", meaning: "Return Loss (positive dB for passive loads)", unit: "dB" },
        ],
      },
    ],
    derivationSteps: [
      "Subtract and add Z_0 = 50 Ω with complex load Z_L = 75 + j 25 Ω to form fraction (25 + j25) / (125 + j25).",
      "Compute magnitude ratio |Γ| = √(25² + 25²) / √(125² + 25²) = √1250 / √16250 = 1/√13.",
      "Substitute |Γ| = 0.2774 into VSWR, Return Loss RL, and delivered power fraction 1 − |Γ|².",
    ],
    workedExample: {
      title: "Complex Antenna Load Reflection, VSWR & Delivered Power",
      given: "A Z_0 = 50.0 Ω coaxial feedline drives a mismatched antenna presenting Z_L = (75.0 + j 25.0) Ω at 2.45 GHz.",
      required: "Reflection magnitude |Γ_L|, VSWR, Return Loss RL (dB), and percentage of incident power actually entering the antenna.",
      formulaLatex: "|\\Gamma_L| = \\frac{|(75-50) + j25|}{|(75+50) + j25|}, \\qquad \\text{VSWR} = \\frac{1+|\\Gamma_L|}{1-|\\Gamma_L|}",
      substitution: "|Γ_L| = √(25² + 25²) / √(125² + 25²) = √1250 / √16250",
      calculation: "|Γ_L| = √(1/13) = 0.2774;  VSWR = 1.2774 / 0.7226 = 1.768;  RL = −20 log10(0.2774) = 11.14 dB;  P_delivered = 1 − (1/13) = 12/13 = 92.31%",
      finalAnswer: "|Γ_L| = 0.277,  VSWR = 1.77:1,  RL = 11.14 dB,  92.3% power delivered",
      interpretation:
        "Even with a noticeable j25 Ω reactive mismatch, over 92% of forward power still radiates (7.7% bounces back)—though high-power transmitters demand VSWR < 1.5:1 (RL > 14 dB) for thermal/PA safety.",
    },
    applications: [
      "Return Loss ≥ 10 dB (VSWR ≤ 1.92:1) is the minimum threshold for most commercial Wi-Fi/BLE antennas, delivering ≥ 90% power.",
      "High-power broadcast transmitters include directional-coupler VSWR protection trips to shut off the PA instantaneously if an antenna ice-crack spikes reflected power.",
    ],
    commonMistakes: [
      "Adding real and imaginary parts as (25 + 25) instead of taking Pythagorean complex magnitude √(25² + 25²).",
      "Using 10 log10(|Γ|) instead of −20 log10(|Γ|) for Return Loss (since Γ is a VOLTAGE ratio, power reflection is |Γ|² → 20 log10).",
    ],
    summary: [
      "Mismatch at Z_L ≠ Z_0 reflects fraction |Γ|² of incident power back toward the source and forms standing waves every λ/2.",
      "Lower |Γ| shrinks VSWR toward 1.0:1 and raises Return Loss (dB) toward infinity.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch5-q1",
        type: "numerical",
        prompt: "What Return Loss (dB) corresponds to VSWR = 3.00:1 (i.e. |Γ| = 0.50)?",
        options: ["6.02 dB", "3.01 dB", "10.0 dB"],
        correctIndex: 0,
        explanation: "RL = −20 log10(0.50) = +6.02 dB (meaning 0.5² = 25% of power bounces back!).",
        wrongReason: "Remember |Γ| = (VSWR − 1)/(VSWR + 1) = 2/4 = 0.5, and RL uses −20 log10|Γ|.",
        chapterRef: "ch-05-reflection-coefficient-and-vswr",
      },
      {
        id: "rf-ch5-q2",
        type: "numerical",
        prompt: "If a 50 Ω transmission line drives a purely real resistive antenna Z_L = 150 Ω, what fraction of incident power is REFLECTED backward?",
        options: ["25%", "50%", "10%"],
        correctIndex: 0,
        explanation: "Γ = (150 − 50)/(150 + 50) = 100/200 = 0.50 → reflected power fraction = |Γ|² = 0.25 (25%).",
        wrongReason: "Square |Γ| to obtain reflected power fraction.",
        chapterRef: "ch-05-reflection-coefficient-and-vswr",
      },
      {
        id: "rf-ch5-q3",
        type: "conceptual",
        prompt: "What is the exact physical distance separating a standing-wave voltage MAXIMUM from the nearest adjacent voltage MINIMUM?",
        options: ["λ_g / 4", "λ_g / 2", "λ_g"],
        correctIndex: 0,
        explanation: "Successive peaks repeat every λ/2, and destructive minima sit strictly halfway between peaks at λ/4 separation.",
        wrongReason: "Full cycle peak-to-peak is λ/2, so peak-to-null is λ/4.",
        chapterRef: "ch-05-reflection-coefficient-and-vswr",
      },
      {
        id: "rf-ch5-q4",
        type: "mcq",
        prompt: "If a pure lossless capacitor (Z_L = −j 50 Ω) terminates a 50 Ω cable, what is |Γ_L| and how much power is absorbed?",
        options: [
          "|Γ_L| = 1.0 (100% reflected), zero average power absorbed",
          "|Γ_L| = 0.5",
          "|Γ_L| = 0",
        ],
        correctIndex: 0,
        explanation: "Any pure reactive load satisfies |(jX − Z_0)/(jX + Z_0)| = 1 because numerator and denominator are complex conjugates of equal magnitude!",
        wrongReason: "A lossless reactance cannot dissipate real watts.",
        chapterRef: "ch-05-reflection-coefficient-and-vswr",
      },
      {
        id: "rf-ch5-q5",
        type: "application",
        prompt: "Why do RF engineers measure 'distance-to-fault' by counting spacing Δf between periodic dips in Return Loss vs. frequency?",
        options: [
          "Standing-wave phase shifts by π across round-trip 2·d when Δf = v_p / (2 d), pinpointing exact distance d to damaged connectors!",
          "Because cable impedance turns infinite every Δf",
          "Because skin depth vanishes periodically",
        ],
        correctIndex: 0,
        explanation: "Destructive/constructive round-trip phase periodicity d = v_p / (2 Δf) turns frequency sweeps into accurate fault locators.",
        wrongReason: "Inverse FFT of swept S11 yields Time-Domain Reflectometry (TDR) directly.",
        chapterRef: "ch-05-reflection-coefficient-and-vswr",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Ludwig, R., & Bogdanov, G. RF Circuit Design.",
    ],
    furtherExploration: "Proceed to Chapter 6 to map every passive complex impedance and reflection wave visually inside the conformal Smith Chart.",
  },
];
