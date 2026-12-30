import { ChapterContent } from "@/types/learning";

export const PHOTONICS_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-fundamentals-of-optoelectronics",
    number: 1,
    title: "Fundamentals of Optoelectronics",
    readingMinutes: 15,
    badgeTitle: "PHOTON FLUX ANALYST",
    introduction: {
      overview:
        "Optoelectronics bridges quantum light waves and solid-state electronics—converting carriers into coherent photons inside laser diodes and converting optical pulses back into photocurrent inside receivers.",
      whyItMatters:
        "Every optoelectronic calculation starts from Planck-Einstein photon quantization E_ph = hc/λ ≈ 1.24/λ(μm), photon flux P_opt/E_ph, and Fresnel dielectric interface reflectance.",
      realWorldConnection:
        "Telecom 1550 nm C-band links, cleaved laser facets (~31% reflectance), and quarter-wave Si₃N₄ anti-reflection solar coatings all stem from these relations.",
      prerequisites: "Course 02 Chapter 2 energy bands.",
    },
    prerequisiteBridge:
      "Connects electromagnetic wave propagation to quantized photon energy E_ph = hc/λ and Fresnel normal-incidence reflectance R = ((n_1−n_2)/(n_1+n_2))².",
    equationIds: ["PHOT-FUND-001", "PHOT-FUND-002"],
    labPredictionPrompt:
      "Compute photon energy (eV), photon flux (photons/s), and cleaved-facet reflectance R for a 5.0 mW, 1550 nm InGaAsP laser (n_s = 3.50) into air.",
    references: [
      "Kasap, S. O., Optoelectronics and Photonics: Principles and Practices, Pearson.",
      "Saleh, B. E. A., & Teich, M. C., Fundamentals of Photonics, Wiley.",
    ],
    learningObjectives: [
      "Convert between optical wavelength λ, frequency ν, and photon energy E_ph ≈ 1.2398 / λ(μm).",
      "Calculate photon flux Φ_ph = P_opt / (hν) from optical power.",
      "Apply Fresnel normal-incidence reflectance R = [(n_1 − n_2)/(n_1 + n_2)]².",
      "Identify why 850 nm, 1310 nm, and 1550 nm serve as standard optical fiber windows.",
    ],
    foundationalConcepts: [
      "Photon energy E_ph(eV) ≈ 1.2398 / λ(μm): 1550 nm photons carry 0.800 eV.",
      "Frequency ν is invariant across dielectric interfaces; wavelength shrinks to λ/n.",
      "High-index semiconductors (n ≈ 3.5) reflect ~31% of normal-incidence light at bare air interfaces.",
    ],
    detailedTheory: [
      {
        heading: "Photon Energy, Momentum, and Optical Flux",
        body: "Light of vacuum wavelength λ carries quantized energy E_ph = hν = hc/λ. Dividing beam power P_opt by E_ph yields photon flux Φ_ph = P_opt/(hν). A photon's momentum h/λ is orders of magnitude smaller than crystal Brillouin-zone momentum π/a.",
        assumptions: "Monochromatic continuous-wave optical beam in vacuum/air.",
      },
      {
        heading: "Refractive Index and Fresnel Reflection",
        body: "Inside a medium of index n, phase speed drops to c/n. At normal incidence between n_1 and n_2, R = [(n_1 − n_2)/(n_1 + n_2)]². Uncoated semiconductor facets reflect ~30%, serving as natural Fabry-Pérot laser mirrors or requiring quarter-wave AR coatings on photodiodes.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 1.1 — Optical spectrum from UV to 1550 nm C-band mapped to photon energy and Fresnel facet reflection.",
    },
    equations: [
      {
        label: "Photon Energy & Fresnel Power Reflectance",
        latex: "E_{\\text{ph}}(\\text{eV}) \\approx \\frac{1.2398}{\\lambda(\\mu\\text{m})}, \\qquad R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2",
        variables: [
          { symbol: "E_ph", meaning: "Photon energy", unit: "eV or J" },
          { symbol: "λ", meaning: "Vacuum wavelength", unit: "μm" },
          { symbol: "n_1, n_2", meaning: "Refractive indices", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate E_ph = 1.2398 / 1.550 eV and convert to Joules (× 1.6022×10⁻¹⁹).",
      "Compute Φ_ph = P_opt / E_ph(J).",
      "Compute R = ((3.50 − 1.00)/(3.50 + 1.00))².",
    ],
    workedExample: {
      title: "Photon Flux and Cleaved-Facet Reflectance at 1550 nm",
      given: "λ = 1.550 μm, P_opt = 5.0 mW, semiconductor n_s = 3.50, air n_a = 1.00.",
      required: "Photon energy E_ph, photon flux Φ_ph, and cleaved-facet reflectance R.",
      formulaLatex: "\\Phi_{\\text{ph}} = \\frac{P_{\\text{opt}}}{hc/\\lambda}, \\qquad R = \\left(\\frac{n_s - n_a}{n_s + n_a}\\right)^2",
      substitution: "E_ph = 1.2398/1.550 = 0.800 eV = 1.282×10⁻¹⁹ J; R = (2.50/4.50)²",
      calculation: "Φ_ph = 5.0×10⁻³ / 1.282×10⁻¹⁹ = 3.90×10¹⁶ s⁻¹; R = 0.3086 (30.9%)",
      finalAnswer: "E_ph = 0.800 eV, Φ_ph = 3.90 × 10¹⁶ photons/s, R = 30.9%",
      interpretation: "A cleaved crystal facet naturally reflects 30.9%, forming a Fabry-Pérot laser resonator without external mirrors.",
    },
    applications: [
      "1550 nm C-band long-haul fiber links (~0.2 dB/km attenuation).",
      "Quarter-wave Si₃N₄ anti-reflection coatings on silicon solar cells.",
    ],
    commonMistakes: [
      "Using internal wavelength λ/n instead of vacuum λ when computing E_ph.",
      "Forgetting to square the amplitude reflection ratio when computing power reflectance R.",
    ],
    summary: [
      "Photon energy scales inversely with wavelength (E_ph ≈ 1.24/λ(μm)).",
      "Fresnel reflectance R = [(n_1 − n_2)/(n_1 + n_2)]² governs facet feedback and AR coating design.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-01-1",
        type: "numerical",
        prompt: "What is the approximate photon energy of a 620 nm red LED?",
        options: ["2.00 eV", "1.24 eV", "3.10 eV", "0.80 eV"],
        correctIndex: 0,
        explanation: "E_ph ≈ 1.24 / 0.620 = 2.00 eV.",
        wrongReason: "Dividing 1.24 by 1.55 gives 0.80 eV (1550 nm).",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-16-01-2",
        type: "numerical",
        prompt: "An uncoated silicon photodiode (n = 3.5) is illuminated at normal incidence in air (n = 1.0). What fraction of power is reflected?",
        options: ["30.9%", "55.6%", "4.0%", "10.0%"],
        correctIndex: 0,
        explanation: "R = ((3.5 − 1)/(3.5 + 1))² = (2.5/4.5)² = 30.9%.",
        wrongReason: "55.6% is the field amplitude reflection coefficient before squaring.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-16-01-3",
        type: "conceptual",
        prompt: "When an optical wave enters glass (n = 1.5) from air (n = 1.0), which wave property remains strictly unchanged?",
        options: ["Frequency ν (and photon energy hν)", "Wavelength λ", "Phase velocity v_p", "Wavevector magnitude k"],
        correctIndex: 0,
        explanation: "Frequency ν is conserved across linear dielectric interfaces; λ and v_p scale as 1/n.",
        wrongReason: "Wavelength and phase velocity both shrink by 1/n inside glass.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-16-01-4",
        type: "conceptual",
        prompt: "At constant optical power P_opt, how does photon flux Φ_ph compare between a 1550 nm IR beam and a 775 nm red beam?",
        options: [
          "The 1550 nm beam carries twice as many photons per second",
          "The 775 nm beam carries twice as many photons per second",
          "Both carry the exact same photon flux",
          "The 1550 nm beam carries four times as many photons per second",
        ],
        correctIndex: 0,
        explanation: "Each 1550 nm photon has half the energy of a 775 nm photon, so twice as many are needed per watt.",
        wrongReason: "Flux is P_opt / E_ph, inversely proportional to photon energy.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-16-01-5",
        type: "application",
        prompt: "Why is 1550 nm preferred over 850 nm for transoceanic optical fiber links?",
        options: [
          "Silica fiber attenuation reaches its global minimum (~0.2 dB/km) near 1550 nm",
          "1550 nm photons carry more energy per photon",
          "Silicon photodiodes have highest responsivity at 1550 nm",
          "1550 nm light cannot reflect at glass-air interfaces",
        ],
        correctIndex: 0,
        explanation: "Rayleigh scattering and IR absorption intersect at a ~0.2 dB/km minimum around 1550 nm.",
        wrongReason: "Silicon is actually transparent (blind) at 1550 nm.",
        chapterRef: "Ch.1 Sec.1.1",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for direct vs. indirect E-k bandgaps and III-V alloy engineering.",
  },
  {
    id: "ch-02-semiconductor-energy-bands-and-o",
    number: 2,
    title: "Semiconductor Energy Bands and Optical Transitions",
    readingMinutes: 16,
    badgeTitle: "BANDGAP OPTICS ARCHITECT",
    introduction: {
      overview:
        "Why do GaAs and InGaN glow brightly as LEDs while silicon is an abysmal light emitter? Crystal momentum conservation on the E-k diagram dictates whether electron-hole recombination can emit photons directly.",
      whyItMatters:
        "Direct-bandgap III-V alloys enable high-efficiency lasers and LEDs, whereas indirect silicon (E_g = 1.12 eV) is transparent at 1550 nm—making it ideal for photonic waveguides.",
      realWorldConnection:
        "Silicon photonics routes 1550 nm light through Si waveguides while bonding III-V/Ge layers for light emission and detection.",
      prerequisites: "Course 02 Chapter 2 and Course 16 Chapter 1.",
    },
    prerequisiteBridge:
      "Applies E-k crystal momentum conservation to separate direct (GaAs, InP, GaN) from indirect (Si, Ge) optical transitions.",
    equationIds: ["PHOT-BAND-001"],
    labPredictionPrompt:
      "Compute bandgap cutoff wavelengths λ_g for Si (1.12 eV), GaAs (1.42 eV), and GaN (3.40 eV).",
    references: ["Chuang, S. L., Physics of Photonic Devices, Wiley."],
    learningObjectives: [
      "Distinguish direct-bandgap from indirect-bandgap semiconductors on an E-k diagram.",
      "Explain why phonon momentum transfer makes indirect radiative recombination orders of magnitude slower.",
      "Compute cutoff wavelength λ_g ≈ 1.2398 / E_g(eV).",
      "Explain lattice-matching constraints in ternary/quaternary III-V epitaxy.",
    ],
    foundationalConcepts: [
      "Photon momentum h/λ << Brillouin zone width π/a, so optical transitions are vertical on E-k plots.",
      "Direct bandgap (GaAs, InP, GaN): CBM sits directly above VBM at k = 0 ⇒ fast two-body emission.",
      "Indirect bandgap (Si, Ge): requires a lattice phonon ⇒ non-radiative SRH/Auger recombination wins.",
    ],
    detailedTheory: [
      {
        heading: "Direct vs. Indirect Bandgap Transitions",
        body: "Conservation of energy (ΔE = hν) and momentum (Δk ≈ 0) forces radiative recombination to be vertical on E-k. In direct materials, electrons at the k = 0 conduction minimum drop straight to k = 0 valence holes in ~1 ns. In silicon, misaligned extrema require a simultaneous phonon, making emission ~10⁴× slower.",
        assumptions: "Bulk parabolic band edges near room temperature.",
      },
      {
        heading: "III-V Alloy Bandgap Engineering and Lattice Matching",
        body: "Alloys such as In_{0.53}Ga_{0.47}As lattice-matched to InP tune E_g across 1310–1650 nm without misfit dislocations that otherwise kill radiative efficiency.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 2.1 — Vertical direct-bandgap transition vs. phonon-assisted indirect E-k transition.",
    },
    equations: [
      {
        label: "Bandgap Cutoff Wavelength",
        latex: "\\lambda_g(\\mu\\text{m}) = \\frac{hc}{E_g} \\approx \\frac{1.2398}{E_g(\\text{eV})}",
        variables: [
          { symbol: "λ_g", meaning: "Bandgap cutoff wavelength", unit: "μm" },
          { symbol: "E_g", meaning: "Semiconductor bandgap", unit: "eV" },
        ],
      },
    ],
    derivationSteps: [
      "Divide 1.2398 eV·μm by each material's bandgap E_g.",
      "Classify each material as direct emitter or indirect absorber/waveguide.",
    ],
    workedExample: {
      title: "Bandgap Cutoff Wavelengths of Si, GaAs, and GaN",
      given: "E_g(Si) = 1.12 eV (indirect), E_g(GaAs) = 1.42 eV (direct), E_g(GaN) = 3.40 eV (direct).",
      required: "Cutoff wavelengths λ_g and optoelectronic role.",
      formulaLatex: "\\lambda_g(\\mu\\text{m}) \\approx \\frac{1.2398}{E_g(\\text{eV})}",
      substitution: "Si: 1.2398/1.12; GaAs: 1.2398/1.42; GaN: 1.2398/3.40",
      calculation: "λ_g(Si) = 1.107 μm (1107 nm); λ_g(GaAs) = 0.873 μm (873 nm); λ_g(GaN) = 0.365 μm (365 nm)",
      finalAnswer: "Si: 1107 nm, GaAs: 873 nm, GaN: 365 nm",
      interpretation: "1550 nm photons (0.80 eV) pass transparently through silicon waveguides, while GaAs and GaN emit efficiently.",
    },
    applications: [
      "1550 nm silicon-on-insulator (SOI) photonic integrated circuits.",
      "InGaN blue/white solid-state lighting LEDs.",
    ],
    commonMistakes: [
      "Thinking indirect silicon cannot absorb light (it absorbs well above E_g over ~10–100 μm; it just emits poorly).",
      "Ignoring lattice mismatch strain that creates non-radiative dislocations.",
    ],
    summary: [
      "Vertical k-conserving transitions in direct-bandgap III-V materials enable efficient light emission.",
      "Photons with λ > λ_g pass without band-to-band absorption.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-02-1",
        type: "conceptual",
        prompt: "Why is silicon an inefficient material for fabricating LEDs and laser diodes?",
        options: [
          "Its indirect bandgap requires phonon momentum transfer, making radiative recombination much slower than non-radiative paths",
          "Silicon has zero bandgap",
          "Silicon reflects 100% of internal photons",
          "Electrons cannot enter the conduction band of silicon",
        ],
        correctIndex: 0,
        explanation: "Three-body electron-hole-phonon recombination is orders of magnitude slower than direct k=0 emission.",
        wrongReason: "Silicon has a 1.12 eV bandgap and normal carrier conduction.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-16-02-2",
        type: "numerical",
        prompt: "What is the longest wavelength λ_g a pure GaAs photodiode (E_g = 1.42 eV) can detect via band-to-band absorption?",
        options: ["~873 nm", "~1550 nm", "~1107 nm", "~450 nm"],
        correctIndex: 0,
        explanation: "λ_g = 1.24 / 1.42 ≈ 873 nm.",
        wrongReason: "1107 nm corresponds to silicon (1.12 eV).",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-16-02-3",
        type: "conceptual",
        prompt: "Why are optical transitions drawn as vertical arrows on an E-k band diagram?",
        options: [
          "A photon's momentum h/λ is negligible compared to the Brillouin zone width π/a",
          "Electrons have zero mass",
          "Photons only travel vertically in crystals",
          "The valence band is always flat",
        ],
        correctIndex: 0,
        explanation: "k_photon ≈ 10⁷ m⁻¹ << 10¹⁰ m⁻¹, so Δk ≈ 0.",
        wrongReason: "Direction in real space is unrelated to E-k wavevector space.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-16-02-4",
        type: "application",
        prompt: "Why does Silicon Photonics operate at 1310 nm or 1550 nm rather than 850 nm inside silicon waveguides?",
        options: [
          "Photon energy at 1310/1550 nm is below silicon's 1.12 eV bandgap, avoiding band-to-band absorption loss",
          "Silicon has a direct bandgap at 1550 nm",
          "850 nm light cannot propagate in any dielectric",
          "Silicon becomes metallic below 1000 nm",
        ],
        correctIndex: 0,
        explanation: "At 850 nm (1.46 eV > 1.12 eV) silicon absorbs strongly; at 1310/1550 nm it is transparent.",
        wrongReason: "Silicon's band structure does not become direct at 1550 nm.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-16-02-5",
        type: "conceptual",
        prompt: "What happens if an epitaxial InGaAs layer has a large lattice mismatch with its substrate above critical thickness?",
        options: [
          "Misfit dislocations form, creating non-radiative recombination centers that degrade efficiency",
          "The bandgap becomes infinite",
          "Fresnel reflectance drops to zero",
          "The refractive index becomes negative",
        ],
        correctIndex: 0,
        explanation: "Relaxed strain spawns threading dislocations that trap carriers non-radiatively.",
        wrongReason: "Dislocations harm optical gain and lifetime rather than eliminating reflection.",
        chapterRef: "Ch.2 Sec.2.2",
      },
    ],
    furtherExploration: "Continue to Chapter 3 for Einstein emission/absorption rates and Beer-Lambert optical attenuation.",
  },
  {
    id: "ch-03-photon-emission-and-absorption",
    number: 3,
    title: "Photon Emission and Absorption",
    readingMinutes: 16,
    badgeTitle: "RADIATIVE KINETICS ANALYST",
    introduction: {
      overview:
        "Every LED, laser, and photodetector is governed by Einstein's three optical transitions—absorption, spontaneous emission, and stimulated emission—alongside Beer-Lambert depth absorption.",
      whyItMatters:
        "Absorption coefficient α(λ) dictates photodiode active thickness d, while radiative vs. non-radiative lifetimes (τ_r, τ_nr) determine Internal Quantum Efficiency.",
      realWorldConnection:
        "InGaAs telecom photodiodes achieve 90% absorption in just ~3 μm thanks to direct-bandgap α ≈ 7000 cm⁻¹.",
      prerequisites: "Course 16 Chapter 2 optical bandgaps.",
    },
    prerequisiteBridge:
      "Formalizes Einstein A/B coefficients, exponential Beer-Lambert absorption I_0 e^(−αx), and Internal Quantum Efficiency η_int.",
    equationIds: ["PHOT-ABS-001", "PHOT-ABS-002"],
    labPredictionPrompt:
      "Find the InGaAs thickness d for 90% absorption at 1550 nm (α = 7000 cm⁻¹) and LED IQE η_int for τ_r = 4.0 ns, τ_nr = 12.0 ns.",
    references: ["Kasap, S. O., Optoelectronics and Photonics, Pearson."],
    learningObjectives: [
      "Contrast absorption, spontaneous emission (incoherent), and stimulated emission (coherent clone).",
      "Apply the Beer-Lambert law I(x) = I_0 exp(−αx) to size absorber thickness d.",
      "Compute Internal Quantum Efficiency η_int = τ_nr / (τ_r + τ_nr).",
      "Compare direct (~10⁴ cm⁻¹) vs. indirect (~500 cm⁻¹) absorption coefficients.",
    ],
    foundationalConcepts: [
      "Stimulated emission produces a twin photon identical in frequency, phase, polarization, and direction.",
      "Beer-Lambert penetration depth δ_p = 1/α: 90% absorption requires d = ln(10)/α ≈ 2.303/α.",
      "Recombination rates add: 1/τ_eff = 1/τ_r + 1/τ_nr, giving η_int = τ_nr/(τ_r + τ_nr).",
    ],
    detailedTheory: [
      {
        heading: "Einstein Transitions: Absorption, Spontaneous, and Stimulated",
        body: "Between levels E_1 and E_2 (hν = E_2 − E_1), detailed balance proves B_{12} = B_{21} and A_{21}/B_{21} = 8πhν³n³/c³. Spontaneous emission fuels incoherent LEDs; stimulated emission fuels coherent lasers.",
        assumptions: "Two-level thermal equilibrium detailed balance.",
      },
      {
        heading: "Beer-Lambert Absorption and Internal Quantum Efficiency",
        body: "Optical intensity decays as I(x) = I_0 e^(−αx), giving absorbed fraction 1 − e^(−αd). Meanwhile, injected carriers recombine radiatively (rate 1/τ_r) or via traps/Auger (1/τ_nr), setting η_int = τ_nr / (τ_r + τ_nr).",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 3.1 — Einstein two-level transitions and exponential Beer-Lambert absorption depth 1/α.",
    },
    equations: [
      {
        label: "Beer-Lambert Absorption & Internal Quantum Efficiency",
        latex: "I(x) = I_0\\,e^{-\\alpha(\\lambda)\\,x}, \\qquad \\eta_{\\text{int}} = \\frac{\\tau_{nr}}{\\tau_r + \\tau_{nr}}",
        variables: [
          { symbol: "α(λ)", meaning: "Absorption coefficient", unit: "cm⁻¹" },
          { symbol: "τ_r, τ_nr", meaning: "Radiative and non-radiative lifetimes", unit: "s" },
        ],
      },
    ],
    derivationSteps: [
      "Set 1 − e^(−αd) = 0.90 ⇒ d = ln(10)/α.",
      "Evaluate η_int = τ_nr / (τ_r + τ_nr).",
    ],
    workedExample: {
      title: "InGaAs Absorber Thickness and LED Internal Quantum Efficiency",
      given: "α = 7000 cm⁻¹ at 1550 nm; LED lifetimes τ_r = 4.0 ns, τ_nr = 12.0 ns.",
      required: "Thickness d for 90% absorption and LED IQE η_int.",
      formulaLatex: "1 - e^{-\\alpha d} = 0.90, \\qquad \\eta_{\\text{int}} = \\frac{\\tau_{nr}}{\\tau_r + \\tau_{nr}}",
      substitution: "d = ln(10) / 7000 cm⁻¹; η_int = 12.0 / (4.0 + 12.0)",
      calculation: "d = 2.3026 / 7000 = 3.29 μm; η_int = 12/16 = 0.75 (75%)",
      finalAnswer: "d = 3.29 μm; η_int = 75%",
      interpretation: "A ~3 μm InGaAs layer captures 90% of 1550 nm photons while keeping transit time under ~30 ps.",
    },
    applications: [
      "High-speed telecom InGaAs PIN photodiodes.",
      "Thin-film GaAs (~2 μm) vs. wafer Si (~180 μm) solar absorbers.",
    ],
    commonMistakes: [
      "Forgetting surface Fresnel loss (1 − R) before applying Beer-Lambert depth absorption.",
      "Adding τ_r + τ_nr directly instead of harmonic sum 1/τ_eff = 1/τ_r + 1/τ_nr.",
    ],
    summary: [
      "Beer-Lambert absorption I_0 e^(−αx) sets photodiode thickness requirements.",
      "Internal quantum efficiency η_int = τ_nr/(τ_r + τ_nr) rewards defect-free direct-bandgap crystals.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-03-1",
        type: "conceptual",
        prompt: "Which optical process produces a second photon identical in frequency, phase, polarization, and direction to the triggering photon?",
        options: ["Stimulated emission", "Spontaneous emission", "Stimulated absorption", "Rayleigh scattering"],
        correctIndex: 0,
        explanation: "Stimulated emission clones the incident photon's quantum mode.",
        wrongReason: "Spontaneous emission has random phase and direction.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-16-03-2",
        type: "numerical",
        prompt: "A semiconductor has α = 10⁴ cm⁻¹. What fraction of light entering the surface is absorbed within the first 1.0 μm (10⁻⁴ cm)?",
        options: ["63.2%", "10.0%", "90.0%", "36.8%"],
        correctIndex: 0,
        explanation: "1 − e^(−10⁴ × 10⁻⁴) = 1 − e⁻¹ = 63.2%.",
        wrongReason: "36.8% is the unabsorbed transmitted fraction e⁻¹.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-16-03-3",
        type: "numerical",
        prompt: "If τ_r = 2.0 ns and τ_nr = 8.0 ns, what is the Internal Quantum Efficiency η_int?",
        options: ["80%", "20%", "25%", "75%"],
        correctIndex: 0,
        explanation: "η_int = 8 / (2 + 8) = 80%.",
        wrongReason: "Using τ_r in the numerator gives 20%.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-16-03-4",
        type: "conceptual",
        prompt: "If both τ_r and τ_nr are active simultaneously, what is the effective carrier recombination lifetime τ_eff?",
        options: ["(τ_r · τ_nr) / (τ_r + τ_nr)", "τ_r + τ_nr", "(τ_r + τ_nr) / 2", "τ_r − τ_nr"],
        correctIndex: 0,
        explanation: "Parallel recombination rates add: 1/τ_eff = 1/τ_r + 1/τ_nr.",
        wrongReason: "Lifetimes combine like parallel resistors, not series resistors.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-16-03-5",
        type: "application",
        prompt: "Why does an LED's optical efficiency drop if crystal dislocation density increases?",
        options: [
          "Defects shorten τ_nr, diverting injected carriers into non-radiative heat instead of photons",
          "Defects increase τ_r",
          "Defects make the bandgap wider",
          "Defects convert spontaneous emission into stimulated emission",
        ],
        correctIndex: 0,
        explanation: "Shockley-Read-Hall traps reduce τ_nr, lowering η_int = τ_nr/(τ_r + τ_nr).",
        wrongReason: "Dislocations act as non-radiative recombination centers.",
        chapterRef: "Ch.3 Sec.3.2",
      },
    ],
    furtherExploration: "Continue to Chapter 4 for double-heterojunction LEDs and Total Internal Reflection light extraction.",
  },
  {
    id: "ch-04-leds-and-electroluminescence",
    number: 4,
    title: "LEDs and Electroluminescence",
    readingMinutes: 16,
    badgeTitle: "SOLID-STATE LIGHTING ENGINEER",
    introduction: {
      overview:
        "Light-Emitting Diodes (LEDs) convert forward-bias current into spontaneous photons, requiring both carrier confinement in a double heterojunction and optical extraction past the semiconductor-air Total Internal Reflection barrier.",
      whyItMatters:
        "Without hemispherical epoxy domes or surface texturing, >95% of internally generated photons are trapped inside flat high-index semiconductor chips by TIR.",
      realWorldConnection:
        "White solid-state lighting pairs 450 nm InGaN quantum-well chips with YAG:Ce yellow phosphors and textured sapphire substrates.",
      prerequisites: "Course 02 Chapter 6 PN junctions and Course 16 Chapter 3.",
    },
    prerequisiteBridge:
      "Applies double-heterostructure confinement and Snell's critical angle θ_c = arcsin(n_out/n_s) to factor External Quantum Efficiency η_EQE.",
    equationIds: ["PHOT-LED-001"],
    labPredictionPrompt:
      "Compute bare flat-top critical angle θ_c into air, η_EQE, and optical power P_opt for a 450 nm GaN LED (n_s = 2.50, I = 350 mA, η_inj = 0.95, η_int = 0.85, η_ext = 0.65).",
    references: ["Schubert, E. F., Light-Emitting Diodes, Cambridge University Press."],
    learningObjectives: [
      "Explain carrier confinement in a narrow-gap double-heterojunction active layer.",
      "Calculate the TIR critical escape angle θ_c = arcsin(n_out / n_s).",
      "Compute η_EQE = η_inj·η_int·η_ext and P_opt = η_EQE·(I/q)·hν.",
      "Describe epoxy domes and surface roughening used to boost extraction.",
    ],
    foundationalConcepts: [
      "Double heterojunction: wide-gap cladding traps electrons and holes in a thin active well.",
      "Escape cone: for GaAs (n=3.5) into air, θ_c = 16.6°, letting only ~2.1% exit a flat top face!",
      "η_EQE = photons out / electrons in; Wall-Plug Efficiency η_WPE = P_opt / (I·V_f).",
    ],
    detailedTheory: [
      {
        heading: "Double-Heterojunction Carrier Confinement",
        body: "Forward bias V_f ≈ E_g/q injects carriers into a 10–100 nm narrow-gap active layer sandwiched between wider-gap p/n cladding. Potential barriers prevent carrier escape and boost radiative n·p recombination.",
        assumptions: "Negligible Auger droop at nominal drive current.",
      },
      {
        heading: "Total Internal Reflection and Extraction",
        body: "Rays striking a flat semiconductor-air surface steeper than θ_c = arcsin(n_out/n_s) undergo TIR and re-absorb. Hemispherical epoxy domes (n ≈ 1.5) and surface roughening scatter trapped photons back into the escape cone.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 4.1 — Double-heterojunction LED band diagram and TIR escape cone θ_c.",
    },
    equations: [
      {
        label: "TIR Escape Cone & LED Optical Power",
        latex: "\\theta_c = \\arcsin\\!\\left(\\frac{n_{\\text{out}}}{n_s}\\right), \\qquad \\eta_{\\text{EQE}} = \\eta_{\\text{inj}}\\,\\eta_{\\text{int}}\\,\\eta_{\\text{ext}}, \\qquad P_{\\text{opt}} = \\eta_{\\text{EQE}}\\frac{I}{q}h\\nu",
        variables: [
          { symbol: "θ_c", meaning: "Total internal reflection critical angle", unit: "deg" },
          { symbol: "η_EQE", meaning: "External quantum efficiency", unit: "dimensionless" },
          { symbol: "I", meaning: "Forward current", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate θ_c = arcsin(1.0 / 2.50).",
      "Multiply η_EQE = η_inj · η_int · η_ext.",
      "Compute hν/q = 1.2398/0.450 V and P_opt = η_EQE · I · (hν/q).",
    ],
    workedExample: {
      title: "Escape-Cone Extraction and Optical Power of a Blue GaN LED",
      given: "n_s = 2.50, λ = 450 nm, I = 350 mA, η_inj = 0.95, η_int = 0.85, η_ext = 0.65.",
      required: "Bare critical angle θ_c, η_EQE, and optical power P_opt.",
      formulaLatex: "P_{\\text{opt}} = \\eta_{\\text{EQE}}\\cdot I \\cdot \\left(\\frac{h\\nu}{q}\\right)",
      substitution: "θ_c = arcsin(0.40) = 23.58°; η_EQE = 0.95×0.85×0.65 = 0.5249; hν/q = 2.755 V",
      calculation: "P_opt = 0.5249 × 0.350 × 2.755 = 0.506 W (506 mW)",
      finalAnswer: "θ_c = 23.58°, η_EQE = 52.5%, P_opt = 506 mW",
      interpretation: "Textured surfaces lift η_ext to 65%, turning half of injected electrons into external blue photons.",
    },
    applications: [
      "Phosphor-converted white LED illumination.",
      "High-PPI micro-LED display arrays.",
    ],
    commonMistakes: [
      "Confusing η_EQE (photon/electron ratio) with wall-plug efficiency P_opt/(I·V_f).",
      "Using a flat epoxy cap instead of a hemispherical dome (which preserves normal incidence at the dome-air interface).",
    ],
    summary: [
      "Double heterojunctions confine carriers for high η_int.",
      "Surface texturing and hemispherical domes overcome the narrow TIR escape cone θ_c.",
    ],
    knowledgeCheck: [
      {
        id: "q-16-04-1",
        type: "numerical",
        prompt: "What is the critical angle θ_c for Total Internal Reflection at a flat GaAs (n = 3.5) to air (n = 1.0) interface?",
        options: ["16.6°", "41.8°", "23.6°", "30.0°"],
        correctIndex: 0,
        explanation: "θ_c = arcsin(1.0 / 3.5) = 16.6°.",
        wrongReason: "41.8° corresponds to glass (n = 1.5), not GaAs.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-16-04-2",
        type: "conceptual",
        prompt: "Why does a double-heterojunction LED outperform a simple p-n homojunction LED?",
        options: [
          "Wide-bandgap cladding layers confine injected electrons and holes inside a thin active region",
          "It eliminates the need for forward bias",
          "It converts indirect silicon into a direct bandgap",
          "It reduces refractive index to 1.0",
        ],
        correctIndex: 0,
        explanation: "Potential barriers trap carriers in high density inside the active layer.",
        wrongReason: "Double heterojunctions still require forward bias.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-16-04-3",
        type: "numerical",
        prompt: "An LED has η_inj = 0.90, η_int = 0.80, and η_ext = 0.50. What is its External Quantum Efficiency η_EQE?",
        options: ["36%", "73%", "40%", "72%"],
        correctIndex: 0,
        explanation: "0.90 × 0.80 × 0.50 = 0.36 = 36%.",
        wrongReason: "Adding efficiencies instead of multiplying is physically invalid.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-16-04-4",
        type: "conceptual",
        prompt: "Why is an LED's forward turn-on voltage roughly proportional to its emitted photon energy (hν/q)?",
        options: [
          "Injected carriers must overcome the junction barrier of height ~E_g ≈ hν",
          "Series resistance equals hν/q",
          "TIR increases forward voltage",
          "Phosphor coating sets the turn-on voltage",
        ],
        correctIndex: 0,
        explanation: "Red (~1.9 eV) LEDs turn on near ~1.9 V while blue (~2.75 eV) LEDs require ~2.9 V.",
        wrongReason: "Turn-on voltage is set by semiconductor bandgap, not phosphor or TIR.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-16-04-5",
        type: "application",
        prompt: "How does the spectral linewidth of an LED compare to a laser diode?",
        options: [
          "LEDs have broad (~20–50 nm) spectra due to thermal k_B T carrier energy spread in spontaneous emission",
          "LEDs have narrower spectra (<0.1 nm)",
          "LEDs emit only a single longitudinal cavity mode",
          "LEDs only emit monochromatic UV light",
        ],
        correctIndex: 0,
        explanation: "Spontaneous emission spans ~2–3 k_B T without cavity mode filtering.",
        wrongReason: "Narrow sub-nm linewidths require stimulated emission inside a resonant cavity.",
        chapterRef: "Ch.4 Sec.4.1",
      },
    ],
    furtherExploration: "Continue to Chapter 5 to place gain media inside Fabry-Pérot, DFB, and VCSEL laser cavities.",
  },
  {
    id: "ch-05-laser-diode-physics",
    number: 5,
    title: "Laser Diode Physics",
    readingMinutes: 17,
    badgeTitle: "LASER CAVITY ARCHITECT",
    introduction: {
      overview:
        "A semiconductor laser diode converts electrical pumping into coherent stimulated emission by enclosing a direct-bandgap gain region inside a resonant optical cavity.",
      whyItMatters:
        "Threshold gain Γg_th = α_i + α_m sets the laser's threshold current I_th, while cavity length L and group index n_g set the longitudinal mode spacing Δλ.",
      realWorldConnection:
        "DWDM telecom networks use single-mode DFB lasers, whereas 100G/400G data-center transceivers and FaceID LiDAR use 850/940 nm VCSELs.",
      prerequisites: "Course 16 Chapter 4 LEDs.",
    },
    prerequisiteBridge:
      "Derives Fabry-Pérot round-trip threshold gain, external slope efficiency η_d, and mode spacing Δλ = λ²/(2n_g L).",
    equationIds: ["PHOT-LAS-001", "PHOT-LAS-002"],
    labPredictionPrompt:
      "Compute mirror loss α_m, threshold gain g_th, mode spacing Δλ, and output power at I = 58 mA for a 400 μm 1550 nm FP laser (R = 0.31, α_i = 12 cm⁻¹, Γ = 0.25, n_g = 3.7, η_i = 0.85, I_th = 18 mA).",
    references: ["Coldren, L. A., Corzine, S. W., & Mashanovitch, M. L., Diode Lasers and Photonic Integrated Circuits, Wiley."],
    learningObjectives: [
      "Derive the round-trip threshold condition Γ·g_th = α_i + (1/2L)ln(1/(R_1 R_2)).",
      "Compute Fabry-Pérot longitudinal mode spacing Δλ = λ²/(2 n_g L).",
      "Calculate output power P_opt = η_d (hν/q)(I − I_th) above threshold.",
      "Contrast Fabry-Pérot, DFB (Bragg grating), and VCSEL (DBR vertical cavity) lasers.",
    ],
    foundationalConcepts: [
      "Above I_th, carrier density and gain clamp at threshold while excess current converts linearly into stimulated photons.",
      "Mirror loss α_m = (1/2L)ln(1/(R_1 R_2)) increases as cavity length L shrinks.",
      "VCSELs need >99.5% DBR mirrors because their vertical gain thickness is only tens of nanometres.",
    ],
    detailedTheory: [
      {
        heading: "Round-Trip Gain and Threshold Condition",
        body: "Requiring round-trip survival R_1 R_2 exp[(Γg − α_i)2L] = 1 gives Γg_th = α_i + α_m. Above I_th, slope efficiency is η_d = η_i·α_m/(α_i + α_m) and P_opt = η_d(hν/q)(I − I_th).",
        assumptions: "Steady-state single-transverse-mode lasing above I_th.",
      },
      {
        heading: "Longitudinal Modes, DFB, and VCSELs",
        body: "Standing waves satisfy m(λ/2n) = L, spacing adjacent modes by Δλ = λ²/(2n_g L). DFB lasers etch a periodic Bragg grating for single-mode operation; VCSELs sandwich quantum wells between vertical DBR stacks for wafer-scale testing.",
      },
    ],
    diagram: {
      kind: "photonics-wg",
      caption: "Figure 5.1 — Fabry-Pérot cleaved-facet cavity and L-I curve showing spontaneous-to-stimulated threshold at I_th.",
    },
    equations: [
      {
        label: "Laser Threshold Gain, Power & Mode Spacing",
        latex: "\\Gamma g_{\\text{th}} = \\alpha_i + \\frac{1}{2L}\\ln\\!\\left(\\frac{1}{R_1 R_2}\\right), \\quad P_{\\text{opt}} = \\eta_d\\frac{h\\nu}{q}(I - I_{\\text{th}}), \\quad \\Delta\\lambda = \\frac{\\lambda^2}{2n_g L}",
        variables: [
          { symbol: "Γ, α_i", meaning: "Confinement factor and internal loss", unit: "dimensionless, cm⁻¹" },
          { symbol: "L, n_g", meaning: "Cavity length and group index", unit: "cm, dimensionless" },
          { symbol: "η_d", meaning: "Differential quantum efficiency", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute α_m = [1/(2×0.040)] ln(1/0.31²) and g_th = (α_i + α_m)/Γ.",
      "Compute Δλ = λ²/(2 n_g L) and η_d = η_i α_m/(α_i + α_m).",
      "Evaluate P_opt = η_d (0.800 V)(0.058 − 0.018 A).",
    ],
    workedExample: {
      title: "Threshold Gain, Mode Spacing, and Power of an FP Laser",
      given: "λ = 1.55 μm, L = 400 μm, R_1=R_2=0.31, α_i = 12 cm⁻¹, Γ = 0.25, n_g = 3.7, η_i = 0.85, I_th = 18 mA, I = 58 mA.",
      required: "α_m, g_th, Δλ, and total optical power P_opt.",
      formulaLatex: "\\alpha_m = \\frac{1}{2L}\\ln\\!\\left(\\frac{1}{R_1 R_2}\\right), \\qquad \\Delta\\lambda = \\frac{\\lambda^2}{2 n_g L}",
      substitution: "α_m = 12.5×ln(10.406) = 29.28 cm⁻¹; g_th = (12+29.28)/0.25 = 165.1 cm⁻¹; η_d = 0.85×29.28/41.28 = 0.603",
      calculation: "Δλ = (1.55×10⁻⁶)²/(2×3.7×400×10⁻⁶) = 0.812 nm; P_opt = 0.603×0.800×0.040 = 19.3 mW",
      finalAnswer: "α_m = 29.3 cm⁻¹, g_th = 165 cm⁻¹, Δλ = 0.812 nm, P_opt = 19.3 mW",
      interpretation: "Symmetric uncoated facets emit 9.65 mW per facet; HR/AR coatings shift most power out the front facet.",
    },
    applications: [
      "Single-mode DFB lasers for DWDM fiber networks.",
      "850/940 nm VCSEL arrays for data-center optics and LiDAR.",
    ],
    commonMistakes: [
      "Using phase index n instead of group index n_g in Δλ.",
      "Forgetting that total P_opt splits across both facets when R_1 = R_2.",
    ],
    summary: [
      "Threshold occurs when modal gain balances internal and mirror losses (Γg_th = α_i + α_m).",
      "Above I_th, gain clamps and output rises linearly with Δλ = λ²/(2n_g L).",
    ],
    knowledgeCheck: [
      {
        id: "q-16-05-1",
        type: "numerical",
        prompt: "If a Fabry-Pérot cavity length L is doubled while n_g and λ stay fixed, what happens to mode spacing Δλ?",
        options: ["Halves (0.5×)", "Doubles (2×)", "Unchanged", "Quadruples (4×)"],
        correctIndex: 0,
        explanation: "Δλ = λ²/(2n_g L) is inversely proportional to L.",
        wrongReason: "Longer cavities pack modes closer together.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-16-05-2",
        type: "conceptual",
        prompt: "What happens to injected carrier density and material gain inside a laser active region once I > I_th?",
        options: [
          "Both clamp near threshold values as extra carriers convert into stimulated photons",
          "Both drop to zero",
          "Gain increases exponentially forever",
          "Spontaneous emission dominates over stimulated emission",
        ],
        correctIndex: 0,
        explanation: "Gain clamping locks round-trip gain at 1 above threshold.",
        wrongReason: "Unbounded gain would violate steady-state photon balance.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-16-05-3",
        type: "numerical",
        prompt: "A laser at hν/q = 1.50 V has I_th = 10 mA and η_d = 0.60. What total optical power does it emit at I = 30 mA?",
        options: ["18.0 mW", "27.0 mW", "9.0 mW", "45.0 mW"],
        correctIndex: 0,
        explanation: "P_opt = 0.60 × 1.50 × (0.030 − 0.010) = 18.0 mW.",
        wrongReason: "Forgetting to subtract I_th gives 27.0 mW.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-16-05-4",
        type: "conceptual",
        prompt: "Why do VCSELs require >99.5% reflectivity DBR mirrors instead of 31% cleaved facets?",
        options: [
          "Their vertical gain region is only ~10–100 nm thick, so mirror loss α_m would be huge without ultra-high R",
          "VCSELs use indirect silicon",
          "31% facets absorb 850 nm light",
          "DBRs increase longitudinal mode count",
        ],
        correctIndex: 0,
        explanation: "Tiny active length L_a makes (1/2L_a)ln(1/R²) prohibitively large unless R > 0.995.",
        wrongReason: "DBRs actually reduce mode count to a single longitudinal mode.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-16-05-5",
        type: "application",
        prompt: "How does a Distributed Feedback (DFB) laser achieve single-longitudinal-mode emission?",
        options: [
          "A periodic refractive-index Bragg grating along the cavity selects one narrow wavelength λ_B = 2 n_eff Λ",
          "It removes both end mirrors",
          "It operates below threshold current",
          "It uses a spherical epoxy lens",
        ],
        correctIndex: 0,
        explanation: "Bragg reflection provides wavelength-selective feedback exclusively at λ_B.",
        wrongReason: "Operating below threshold gives broadband LED emission.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for quasi-Fermi population inversion and quantum-well optical gain.",
  },
];
