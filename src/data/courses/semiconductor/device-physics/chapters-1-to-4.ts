import { ChapterContent } from "@/types/learning";

export const DEVICE_PHYSICS_CHAPTERS_1_TO_4: ChapterContent[] = [
  {
    id: "ch-01-semiconductor-fundamentals",
    number: 1,
    title: "Semiconductor Fundamentals",
    readingMinutes: 14,
    badgeTitle: "COVALENT LATTICE ANALYST",
    introduction: {
      overview:
        "Semiconductors occupy the electrical middle ground between metals (~10²² free electrons/cm³) and insulators, but their engineering utility stems from controllable conductivity over ten orders of magnitude via temperature, optical excitation, and impurity doping.",
      whyItMatters:
        "Every diode, solar cell, photodetector, and CMOS transistor relies on breaking and reforming covalent bonds in a crystalline host whose bandgap separates bound valence states from mobile conduction states.",
      realWorldConnection:
        "Silicon (Eg = 1.12 eV at 300 K) dominates integrated logic due to its stable thermal oxide, whereas GaAs (1.42 eV) and GaN (3.4 eV) enable high-speed RF, LEDs, and high-voltage power switching.",
      prerequisites: "General atomic structure, basic electrostatics, and diamond-cubic crystal geometry.",
    },
    prerequisiteBridge:
      "Builds upon crystal lattice geometry introduced in Course 01, Chapter 02 (Silicon Crystal Structure and Wafer Preparation); shifts focus from mechanical wafer slicing to electronic bonding and optical absorption thresholds.",
    equationIds: ["SEMI-BAND-001"],
    labPredictionPrompt:
      "Before testing LAB-02, predict how raising lattice temperature from 300 K to 400 K changes covalent bond ionization across the silicon bandgap.",
    learningObjectives: [
      "Contrast metallic, semiconducting, and insulating solids using valence-band occupancy and bandgap energy Eg.",
      "Explain covalent tetrahedral sp³ bonding in silicon and distinguish a mobile hole from a free electron.",
      "Compute the thermal voltage kBT/q and photon cutoff wavelength λc = hc/Eg for a semiconductor bandgap.",
      "Compare direct-bandgap semiconductors (GaAs) with indirect-bandgap semiconductors (Si) for optical emission.",
    ],
    foundationalConcepts: [
      "Tetrahedral sp³ Bonding: each silicon atom shares four valence electrons with four nearest neighbors; zero-kelvin crystals have completely filled valence bonds and zero free carriers.",
      "Thermal Electron-Hole Pair Generation: lattice vibrations above 0 K occasionally supply energy ≥ Eg, promoting an electron to the conduction band and leaving a positively charged vacancy (hole).",
      "Hole Conduction Mechanism: a hole represents collective motion of bound valence electrons shifting into an unoccupied bond, mathematically modeled as a positive charge +q with effective mass mp*.",
    ],
    detailedTheory: [
      {
        heading: "Bond Model and Bandgap Classification",
        body: "At T = 0 K, silicon's four outermost 3s²3p² electrons per atom fill every bonding orbital. Insulators such as SiO₂ (Eg ≈ 9.0 eV) require far too much thermal energy to break bonds at operating temperatures, whereas metals exhibit overlapping or partially filled bands with free electron densities near 10²² cm⁻³. Semiconductors possess moderate bandgaps (0.3–3.5 eV) so thermal or optical perturbations measurably modulate carrier density.",
        assumptions: "Single-crystal periodic lattice free of grain-boundary trap states.",
      },
      {
        heading: "Direct vs. Indirect Bandgaps and Optical Cutoff",
        body: "In a direct-bandgap material such as GaAs, the conduction-band minimum and valence-band maximum align at crystal momentum k = 0, allowing efficient photon emission during recombination. In indirect-bandgap silicon, the conduction minimum is offset along <100>, so optical transitions require phonon momentum assistance. Any photon with energy hν ≥ Eg can still excite an electron-hole pair if absorbed over a sufficient thickness.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 1.1 — Semiconductor bandgap separating filled valence states (Ev) from unoccupied conduction states (Ec).",
    },
    equations: [
      {
        label: "Bandgap Optical Cutoff Wavelength & Thermal Voltage",
        latex: "\\lambda_c = \\frac{h c}{E_g}, \\qquad V_T = \\frac{k_B T}{q}",
        variables: [
          { symbol: "λ_c", meaning: "Longest photon wavelength absorbed across Eg", unit: "m (often nm)" },
          { symbol: "h c", meaning: "Planck constant × speed of light (1240 eV·nm)", unit: "J·m" },
          { symbol: "E_g", meaning: "Semiconductor energy bandgap (Si: 1.12 eV at 300 K)", unit: "eV or J" },
          { symbol: "V_T", meaning: "Thermal voltage (0.02585 V at 300 K)", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Equate incoming photon energy E_ph = hν = hc/λ to the minimum band-to-band excitation threshold Eg.",
      "Rearrange for wavelength λc = hc/Eg; converting 1 eV = 1.602 × 10⁻¹⁹ J gives hc ≈ 1.986 × 10⁻²⁵ J·m = 1240 eV·nm.",
      "Divide thermal energy scale kBT (1.3806 × 10⁻²³ J/K × 300 K) by elementary charge q = 1.602 × 10⁻¹⁹ C to obtain VT ≈ 25.85 mV.",
    ],
    workedExample: {
      title: "Silicon vs. GaAs Photodetector Cutoff Wavelength",
      given: "At 300 K, silicon bandgap Eg(Si) = 1.12 eV and GaAs bandgap Eg(GaAs) = 1.42 eV; hc = 1240 eV·nm.",
      required: "Calculate the longest detectable photon wavelength λc for Si and GaAs.",
      formulaLatex: "\\lambda_c = \\frac{1240\\,\\text{eV}\\cdot\\text{nm}}{E_g}",
      substitution: "λc(Si) = 1240 / 1.12;  λc(GaAs) = 1240 / 1.42",
      calculation: "λc(Si) = 1107.1 nm;  λc(GaAs) = 873.2 nm",
      finalAnswer: "Si: 1107 nm (near-IR), GaAs: 873 nm",
      interpretation:
        "Silicon absorbs visible light and near-infrared up to ~1.1 µm, making it transparent to 1310 nm and 1550 nm telecom wavelengths.",
    },
    applications: [
      "CMOS image sensors exploit silicon absorption from 400 nm to 1000 nm with integrated IR-cut filters.",
      "Wide-bandgap SiC (3.26 eV) and GaN (3.4 eV) raise breakdown field and suppress unwanted thermal generation in high-temperature inverters.",
    ],
    commonMistakes: [
      "Confusing covalent bond electrons with free valence conduction; a full valence band carries zero net current.",
      "Treating silicon's 1.12 eV bandgap as temperature-independent (Varshni shrinkage slightly narrows Eg at high T).",
    ],
    summary: [
      "Semiconductor conductivity is governed by thermal or optical excitation across an energy bandgap Eg of order 1 eV.",
      "Photons with λ ≤ hc/Eg excite electron-hole pairs; at 300 K, kBT/q = 25.85 mV sets the natural thermal energy scale.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch1-q1",
        type: "conceptual",
        prompt: "Why does pure silicon behave as an insulator at T = 0 K?",
        options: [
          "Every covalent bond is completely filled, leaving zero free electrons or holes",
          "Its valence band overlaps the conduction band and cancels charge motion",
          "Its crystal lattice turns amorphous below 100 K",
        ],
        correctIndex: 0,
        explanation: "At 0 K, zero thermal energy is available to break sp³ bonds, so all valence states are full and all conduction states are empty.",
        wrongReason: "Band overlap creates a metal, and single-crystal silicon remains crystalline down to 0 K.",
        chapterRef: "ch-01-semiconductor-fundamentals",
      },
      {
        id: "dev-ch1-q2",
        type: "numerical",
        prompt: "What is the optical absorption cutoff wavelength of a semiconductor with Eg = 2.0 eV?",
        options: ["2480 nm", "620 nm", "310 nm"],
        correctIndex: 1,
        explanation: "λc = hc/Eg = 1240 eV·nm / 2.0 eV = 620 nm (orange-red boundary).",
        wrongReason: "Do not multiply hc by Eg; wavelength is inversely proportional to photon energy.",
        chapterRef: "ch-01-semiconductor-fundamentals",
      },
      {
        id: "dev-ch1-q3",
        type: "mcq",
        prompt: "Why is silicon poorly suited for making laser diodes compared to GaAs?",
        options: [
          "Silicon has an indirect bandgap requiring phonon momentum transfer during recombination",
          "Silicon has zero holes in its valence band",
          "Silicon conducts electricity too poorly at room temperature",
        ],
        correctIndex: 0,
        explanation: "Radiative electron-hole recombination in indirect-bandgap silicon requires a simultaneous phonon, yielding low internal quantum efficiency.",
        wrongReason: "Silicon supports abundant holes when doped and conducts well, but lacks a direct k-space band alignment.",
        chapterRef: "ch-01-semiconductor-fundamentals",
      },
      {
        id: "dev-ch1-q4",
        type: "conceptual",
        prompt: "On an energy band diagram, why is hole kinetic energy measured downward below Ev?",
        options: [
          "Removing lower-energy valence electrons corresponds to higher-energy holes floating toward Ev",
          "Holes possess negative gravitational mass",
          "Valence electrons move faster than light near Ev",
        ],
        correctIndex: 0,
        explanation: "Bubbles rise in water just as missing electrons move toward the valence-band edge Ev, gaining hole potential/kinetic energy downward.",
        wrongReason: "Energy diagrams track single-particle electron energy upward; a hole is an absent electron.",
        chapterRef: "ch-01-semiconductor-fundamentals",
      },
      {
        id: "dev-ch1-q5",
        type: "application",
        prompt: "Why can silicon CMOS photodetectors not directly detect 1550 nm fiber-optic signals?",
        options: [
          "1550 nm photons carry 0.80 eV < 1.12 eV, so they pass through silicon unabsorbed",
          "1550 nm exceeds the plasma frequency of copper interconnects",
          "Thermal voltage VT blocks wavelengths above 900 nm",
        ],
        correctIndex: 0,
        explanation: "Because hc/1550 nm = 0.80 eV is smaller than silicon's 1.12 eV bandgap, band-to-band absorption cannot occur (InGaAs is used instead).",
        wrongReason: "Check photon energy vs. Eg rather than interconnect plasma frequency.",
        chapterRef: "ch-01-semiconductor-fundamentals",
      },
    ],
    references: [
      "Streetman, B. G., & Banerjee, S. K. Solid State Electronic Devices.",
      "Pierret, R. F. Semiconductor Device Fundamentals.",
    ],
    furtherExploration: "Proceed to Chapter 2 to see how E-k dispersion curvature produces effective mass and band-edge density of states.",
  },
  {
    id: "ch-02-energy-bands-and-charge-carriers",
    number: 2,
    title: "Energy Bands and Charge Carriers",
    readingMinutes: 16,
    badgeTitle: "BAND STRUCTURE SPECIALIST",
    introduction: {
      overview:
        "Inside a periodic crystal potential, discrete atomic energy levels broaden into continuous allowed bands separated by forbidden gaps, and carrier dynamics obey an effective mass determined by E(k) band curvature.",
      whyItMatters:
        "Device current is proportional to carrier velocity and density of states near band edges; knowing how effective mass and temperature shape NC and NV explains carrier availability across technologies.",
      realWorldConnection:
        "Strained-silicon channel engineering intentionally deforms the silicon lattice in nanoscale FinFETs to reduce hole effective mass and boost PMOS drive current.",
      prerequisites: "Chapter 1 bandgap basics and elementary calculus (second derivatives).",
    },
    prerequisiteBridge:
      "Extends Chapter 1's scalar bandgap Eg into momentum-resolved E-k dispersion, effective mass m*, and three-dimensional density of states.",
    equationIds: ["SEMI-BAND-002"],
    labPredictionPrompt:
      "Compare conduction-band curvature vs. valence-band curvature to predict why electrons generally travel faster than holes at the same electric field.",
    learningObjectives: [
      "Interpret Kronig-Penney band splitting from isolated atoms to macroscopic crystal bands.",
      "Derive carrier effective mass m* = ħ² / (d²E/dk²) from parabolic band-edge approximations.",
      "Formulate the 3D conduction-band density of states gC(E) and effective density of states NC(T).",
      "Compute temperature scaling of NC and NV using the T^(3/2) relation.",
    ],
    foundationalConcepts: [
      "Crystal Momentum p = ħk: Bloch waves propagate through a periodic lattice without scattering off perfect host atoms; lattice force enters via band curvature.",
      "Effective Mass m*: summarizes all periodic lattice-potential interactions into a single inertial parameter near band minima/maxima.",
      "Effective Density of States (NC, NV): integrates parabolic density of states weighted by thermal occupancy into an equivalent single energy-level degeneracy at Ec or Ev.",
    ],
    detailedTheory: [
      {
        heading: "E(k) Dispersion and Effective Mass",
        body: "For a free electron, E = ħ²k²/(2m0) gives constant curvature and mass m0. Inside silicon, Bragg reflection at Brillouin zone boundaries opens bandgaps and warps E(k). Expanding around a conduction minimum E ≈ Ec + ħ²(k − k0)²/(2mn*) reveals that external fields accelerate the wavepacket as if its mass were mn* = ħ²/(d²E/dk²). Sharply curved bands yield small effective mass and higher mobility.",
        assumptions: "Parabolic isotropic/ellipsoidal band-edge approximation valid within a few kBT of Ec and Ev.",
      },
      {
        heading: "Density of States and Effective Band-Edge Degeneracy",
        body: "Quantum states in k-space occupy uniform volume (2π/L)³. Counting states between energy E and E + dE yields gC(E) ∝ (mn*)^(3/2) √(E − Ec). Integrating gC(E)·exp(−(E − Ec)/kBT) over the entire conduction band collapses cleanly into NC = 2(2π mn,dos* kBT / h²)^(3/2), proportional to T^(3/2).",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 2.1 — Parabolic E(k) extrema showing effective mass curvature and conduction/valence density of states.",
    },
    equations: [
      {
        label: "Effective Mass & Effective Density of States",
        latex: "m^* = \\frac{\\hbar^2}{d^2E/dk^2}, \\qquad N_C(T) = N_C(300\\,\\text{K})\\left(\\frac{T}{300\\,\\text{K}}\\right)^{3/2}",
        variables: [
          { symbol: "m^*", meaning: "Carrier effective mass", unit: "kg" },
          { symbol: "ħ", meaning: "Reduced Planck constant (1.055 × 10⁻³⁴)", unit: "J·s" },
          { symbol: "N_C(T)", meaning: "Effective conduction-band density of states (Si at 300 K: 2.8 × 10¹⁹)", unit: "cm⁻³" },
          { symbol: "T", meaning: "Absolute lattice temperature", unit: "K" },
        ],
      },
    ],
    derivationSteps: [
      "Write wavepacket group velocity vg = (1/ħ)(dE/dk) and differentiate with respect to time using ħ(dk/dt) = F_ext.",
      "Obtain acceleration a = dvg/dt = [ħ⁻² (d²E/dk²)] F_ext, identifying effective mass m* = ħ² / (d²E/dk²).",
      "Integrate 3D density of states gC(E) ∝ √(E − Ec) against the Maxwell-Boltzmann tail exp(−(E − Ec)/kBT) to obtain NC ∝ T^(3/2).",
    ],
    workedExample: {
      title: "High-Temperature Scaling of Silicon Conduction-Band States",
      given: "For silicon at T1 = 300 K, NC(300 K) = 2.8 × 10¹⁹ cm⁻³. Operating chip hotspot temperature T2 = 400 K.",
      required: "Effective conduction-band density of states NC(400 K).",
      formulaLatex: "N_C(400\\,\\text{K}) = N_C(300\\,\\text{K}) \\left(\\frac{400}{300}\\right)^{3/2}",
      substitution: "NC(400 K) = 2.8 × 10¹⁹ × (1.3333)^(1.5)",
      calculation: "1.3333^(1.5) = 1.5396;  2.8 × 10¹⁹ × 1.5396 = 4.311 × 10¹⁹",
      finalAnswer: "4.31 × 10¹⁹ cm⁻³",
      interpretation: "Raising temperature from 300 K to 400 K enlarges the thermally accessible k-space shell by 54%, increasing available states.",
    },
    applications: [
      "Six equivalent <100> conduction valleys in silicon double-weight its density-of-states effective mass relative to single-valley GaAs.",
      "Biaxial tensile strain lifts valley degeneracy in silicon FinFETs to suppress intervalley scattering.",
    ],
    commonMistakes: [
      "Using free-electron mass m0 in semiconductor transport equations instead of conductivity or density-of-states effective masses.",
      "Confusing conductivity effective mass (determining mobility) with density-of-states effective mass (determining NC and NV).",
    ],
    summary: [
      "Lattice periodicity enters carrier motion through effective mass m* inversely proportional to E(k) curvature.",
      "The parabolic 3D density of states produces effective band-edge state densities NC and NV that scale as T^(3/2).",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch2-q1",
        type: "conceptual",
        prompt: "If Band A has much sharper upward E(k) curvature at its minimum than Band B, how do their electron effective masses compare?",
        options: [
          "Band A has a larger effective mass",
          "Band A has a smaller effective mass",
          "Both bands have effective mass equal to m0",
        ],
        correctIndex: 1,
        explanation: "Because m* = ħ² / (d²E/dk²), sharper curvature (larger second derivative) yields a smaller effective mass.",
        wrongReason: "Effective mass is inversely proportional, not directly proportional, to band curvature.",
        chapterRef: "ch-02-energy-bands-and-charge-carriers",
      },
      {
        id: "dev-ch2-q2",
        type: "numerical",
        prompt: "If silicon NV(300 K) = 1.04 × 10¹⁹ cm⁻³, what is NV at T = 600 K?",
        options: ["2.08 × 10¹⁹ cm⁻³", "2.94 × 10¹⁹ cm⁻³", "4.16 × 10¹⁹ cm⁻³"],
        correctIndex: 1,
        explanation: "NV scales as (600/300)^(3/2) = 2√2 ≈ 2.8284, giving 1.04 × 10¹⁹ × 2.8284 = 2.94 × 10¹⁹ cm⁻³.",
        wrongReason: "Use T^(3/2) scaling rather than linear T or quadratic T² scaling.",
        chapterRef: "ch-02-energy-bands-and-charge-carriers",
      },
      {
        id: "dev-ch2-q3",
        type: "mcq",
        prompt: "At the top of the valence band, d²E/dk² for electrons is negative. What does that imply for the hole model?",
        options: [
          "Hole mass is treated as positive because absence of a negative-mass electron behaves like +q and +mp*",
          "Valence holes accelerate opposite to all applied forces",
          "Electrons vanish at the Brillouin zone edge",
        ],
        correctIndex: 0,
        explanation: "Reversing both charge (−q → +q) and effective mass signs yields standard positive-mass hole dynamics.",
        wrongReason: "Hole formalism eliminates negative effective masses by flipping both charge and energy axis direction.",
        chapterRef: "ch-02-energy-bands-and-charge-carriers",
      },
      {
        id: "dev-ch2-q4",
        type: "conceptual",
        prompt: "Why does the 3D density of states gC(E) equal zero right at E = Ec and grow as √(E − Ec)?",
        options: [
          "Constant-energy spheres in 3D k-space have surface area proportional to k², and E − Ec ∝ k²",
          "Silicon crystal surfaces block states near Ec",
          "Fermi-Dirac probability equals zero at Ec",
        ],
        correctIndex: 0,
        explanation: "Counting states per unit energy gives dN/dE = (dN/dk)(dk/dE) ∝ k² / k = k ∝ √(E − Ec).",
        wrongReason: "The square-root dependence comes purely from 3D k-space geometry, independent of occupancy probability.",
        chapterRef: "ch-02-energy-bands-and-charge-carriers",
      },
      {
        id: "dev-ch2-q5",
        type: "application",
        prompt: "Why do nanoscale PMOS transistors employ compressively strained SiGe channels?",
        options: [
          "Lattice strain warps valence subbands to lower hole effective mass and increase mobility",
          "SiGe turns the gate oxide metallic",
          "Strain reduces NC below zero",
        ],
        correctIndex: 0,
        explanation: "Compressive uniaxial/biaxial strain splits heavy-hole and light-hole bands, reducing in-plane transport effective mass.",
        wrongReason: "Strain engineering modifies E(k) curvature in the silicon channel rather than oxide properties.",
        chapterRef: "ch-02-energy-bands-and-charge-carriers",
      },
    ],
    references: [
      "Neamen, D. A. Semiconductor Physics and Devices.",
      "Sze, S. M., & Ng, K. K. Physics of Semiconductor Devices.",
    ],
    furtherExploration: "Proceed to Chapter 3 to combine band-edge states with impurity doping via the law of mass action and charge neutrality.",
  },
  {
    id: "ch-03-intrinsic-and-extrinsic-semico",
    number: 3,
    title: "Intrinsic and Extrinsic Semiconductors",
    readingMinutes: 15,
    badgeTitle: "DOPING EQUILIBRIUM ENGINEER",
    introduction: {
      overview:
        "Intrinsic silicon has only ~10¹⁰ carriers/cm³ at room temperature—far too resistive for fast transistors. Substituting Group V donors (P, As) or Group III acceptors (B) transforms conductivity by introducing controllable majority and minority populations.",
      whyItMatters:
        "Every p-n junction, bipolar base, and CMOS well relies on exact majority/minority carrier ratios locked together by thermal equilibrium statistics.",
      realWorldConnection:
        "Counter-doping (compensating existing donors with higher-dose acceptors) occurs routinely when forming self-aligned p-wells or source/drain extensions inside doped substrates.",
      prerequisites: "Chapter 2 band-edge densities NC, NV and Course 01 ion implantation basics.",
    },
    prerequisiteBridge:
      "Links Chapter 2 band concepts to impurity ionization; serves as VOLT FORGE's canonical owner of intrinsic carrier concentration ni and compensated equilibrium neutrality.",
    equationIds: ["SEMI-CARRIER-001"],
    labPredictionPrompt:
      "When phosphorus donor concentration increases by 100× in silicon at constant temperature, predict the factor by which hole concentration changes.",
    learningObjectives: [
      "Relate intrinsic carrier concentration ni to bandgap Eg and effective densities NC, NV.",
      "Apply the thermal-equilibrium mass-action law n0·p0 = ni² across undoped and doped crystals.",
      "Solve the charge-neutrality quadratic equation for compensated semiconductors (both ND and NA present).",
      "Identify freeze-out, extrinsic plateau, and high-temperature intrinsic regimes on an n(T) plot.",
    ],
    foundationalConcepts: [
      "Law of Mass Action (n0 p0 = ni²): at fixed T in non-degenerate equilibrium, raising electrons proportionally suppresses holes via increased recombination.",
      "Complete Ionization (Extrinsic Plateau): near 300 K, shallow donors (~45 meV below Ec) and acceptors (~45 meV above Ev) are virtually 100% ionized.",
      "Space-Charge Neutrality: bulk doped silicon remains electrically neutral overall because every ionized donor (+q) or acceptor (−q) sits fixed in the lattice.",
    ],
    detailedTheory: [
      {
        heading: "Intrinsic Equilibrium vs. Impurity Ionization",
        body: "In pure silicon, thermal generation balances recombination such that n0 = p0 = ni = √(NC NV) exp(−Eg / (2kBT)). At 300 K, ni ≈ 1.0 × 10¹⁰ cm⁻³. Adding pentavalent phosphorus creates weakly bound donor states ~45 meV below Ec; thermal energy easily ionizes them into conduction electrons without creating holes.",
        assumptions: "Non-degenerate doping (< ~10¹⁹ cm⁻³ in Si) with complete impurity ionization at 300 K.",
      },
      {
        heading: "Charge Neutrality in Compensated Semiconductors",
        body: "When both donors (ND) and acceptors (NA) coexist, fixed positive charges (ND⁺) plus holes (p0) must balance fixed negative charges (NA⁻) plus electrons (n0): n0 + NA = p0 + ND. Substituting p0 = ni²/n0 yields n0 = ½[(ND − NA) + √((ND − NA)² + 4ni²)], collapsing to n0 ≈ ND − NA whenever |ND − NA| ≫ ni.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 3.1 — Shallow donor (ED) and acceptor (EA) energy levels within the silicon bandgap.",
    },
    equations: [
      {
        label: "Mass-Action Law & Charge Neutrality",
        latex: "n_0 p_0 = n_i^2 = N_C N_V e^{-E_g/(k_B T)}, \\qquad n_0 + N_A = p_0 + N_D",
        variables: [
          { symbol: "n_0, p_0", meaning: "Equilibrium electron and hole concentrations", unit: "cm⁻³" },
          { symbol: "n_i", meaning: "Intrinsic carrier concentration (Si at 300 K ≈ 1.0 × 10¹⁰)", unit: "cm⁻³" },
          { symbol: "N_D, N_A", meaning: "Ionized donor and acceptor concentrations", unit: "cm⁻³" },
        ],
      },
    ],
    derivationSteps: [
      "Start from overall bulk charge neutrality: q(p0 + ND⁺ − n0 − NA⁻) = 0, assuming full ionization ND⁺ ≈ ND, NA⁻ ≈ NA.",
      "Eliminate p0 using the equilibrium mass-action product p0 = ni² / n0.",
      "Multiply through by n0 to form n0² − (ND − NA)n0 − ni² = 0 and retain the physically positive root.",
    ],
    workedExample: {
      title: "Compensated n-Type Silicon Carrier Concentrations",
      given: "Silicon wafer at 300 K (ni = 1.0 × 10¹⁰ cm⁻³) implanted with ND = 5.0 × 10¹⁶ cm⁻³ phosphorus and counter-doped with NA = 1.0 × 10¹⁶ cm⁻³ boron.",
      required: "Equilibrium majority electron (n0) and minority hole (p0) concentrations.",
      formulaLatex: "n_0 \\approx N_D - N_A, \\qquad p_0 = \\frac{n_i^2}{n_0}",
      substitution: "n0 = 5.0 × 10¹⁶ − 1.0 × 10¹⁶ = 4.0 × 10¹⁶ cm⁻³;  p0 = (1.0 × 10¹⁰)² / (4.0 × 10¹⁶)",
      calculation: "p0 = 1.0 × 10²⁰ / (4.0 × 10¹⁶) = 2.5 × 10³",
      finalAnswer: "n0 = 4.0 × 10¹⁶ cm⁻³,  p0 = 2.5 × 10³ cm⁻³",
      interpretation:
        "Net doping exceeds ni by six orders of magnitude; majority electrons drop only by the compensation difference while minority holes remain suppressed by 13 orders of magnitude below n0.",
    },
    applications: [
      "CMOS twin-well processes counter-dope lightly doped p-substrates with higher-concentration phosphorus implants to form isolated n-wells.",
      "High-temperature silicon power electronics hit thermal runaway once ni(T) approaches the background doping ND.",
    ],
    commonMistakes: [
      "Adding ND + NA instead of taking the net difference ND − NA in compensated semiconductors.",
      "Forgetting to square ni when computing minority carrier density p0 = ni² / n0.",
    ],
    summary: [
      "At thermal equilibrium, n0 p0 = ni² holds regardless of doping level in non-degenerate silicon.",
      "Compensated majority density equals |ND − NA| whenever net doping greatly exceeds ni.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch3-q1",
        type: "numerical",
        prompt: "P-type silicon at 300 K has NA = 2.0 × 10¹⁵ cm⁻³ and ni = 1.0 × 10¹⁰ cm⁻³. Find equilibrium electron concentration n0.",
        options: ["5.0 × 10⁴ cm⁻³", "2.0 × 10⁵ cm⁻³", "5.0 × 10⁻⁵ cm⁻³"],
        correctIndex: 0,
        explanation: "n0 = ni² / p0 = 1.0 × 10²⁰ / (2.0 × 10¹⁵) = 5.0 × 10⁴ cm⁻³.",
        wrongReason: "Remember to square ni before dividing by p0 ≈ NA.",
        chapterRef: "ch-03-intrinsic-and-extrinsic-semico",
      },
      {
        id: "dev-ch3-q2",
        type: "conceptual",
        prompt: "If equal concentrations of donors and acceptors (ND = NA = 10¹⁶ cm⁻³) are added to pure silicon at 300 K, what are n0 and p0?",
        options: ["n0 = p0 = ni", "n0 = p0 = 10¹⁶ cm⁻³", "n0 = 10¹⁶ cm⁻³, p0 = 0"],
        correctIndex: 0,
        explanation: "Exact compensation leaves ND − NA = 0, returning carrier densities to intrinsic ni (though mobility degrades from ionized impurity scattering).",
        wrongReason: "Donors transfer electrons to lower-energy acceptor states, leaving net free density equal to ni.",
        chapterRef: "ch-03-intrinsic-and-extrinsic-semico",
      },
      {
        id: "dev-ch3-q3",
        type: "mcq",
        prompt: "At very high temperature (e.g., 700 K), why does an n-type silicon resistor lose its extrinsic behavior?",
        options: [
          "Intrinsic thermal generation ni(T) overtakes ND so n0 ≈ p0 ≈ ni",
          "Phosphorus atoms diffuse out instantly into air",
          "Donor ionization energy increases above Eg",
        ],
        correctIndex: 0,
        explanation: "Because ni grows exponentially with T while ND is fixed, intrinsic band-to-band generation eventually swamps extrinsic doping.",
        wrongReason: "Check the temperature dependence of ni(T) vs. constant ND.",
        chapterRef: "ch-03-intrinsic-and-extrinsic-semico",
      },
      {
        id: "dev-ch3-q4",
        type: "conceptual",
        prompt: "Is an n-type silicon crystal positively charged, negatively charged, or electrically neutral overall?",
        options: [
          "Electrically neutral, because every mobile electron balances a fixed positive donor ion",
          "Negatively charged because electrons are the majority carrier",
          "Positively charged due to phosphorus nuclei",
        ],
        correctIndex: 0,
        explanation: "Each phosphorus atom entered neutral and donated one electron while retaining one +q net nuclear charge.",
        wrongReason: "Doping supplies mobile carriers without injecting net electrical charge.",
        chapterRef: "ch-03-intrinsic-and-extrinsic-semico",
      },
      {
        id: "dev-ch3-q5",
        type: "application",
        prompt: "Which dopant element acts as a p-type acceptor in silicon?",
        options: ["Boron (Group III)", "Arsenic (Group V)", "Antimony (Group V)"],
        correctIndex: 0,
        explanation: "Boron possesses 3 valence electrons, creating an electron deficiency (hole) in silicon's 4-bond tetrahedral network.",
        wrongReason: "Group V impurities (P, As, Sb) act as donors, not acceptors.",
        chapterRef: "ch-03-intrinsic-and-extrinsic-semico",
      },
    ],
    references: [
      "Streetman, B. G., & Banerjee, S. K. Solid State Electronic Devices.",
      "Neamen, D. A. Semiconductor Physics and Devices.",
    ],
    furtherExploration: "Proceed to Chapter 4 to express these exact electron and hole densities through the Fermi-Dirac level EF.",
  },
  {
    id: "ch-04-carrier-concentration-and-fermi-",
    number: 4,
    title: "Carrier Concentration and Fermi Level",
    readingMinutes: 16,
    badgeTitle: "FERMI-DIRAC STATISTICIAN",
    introduction: {
      overview:
        "While doping specifies carrier numbers algebraically, band diagrams require an energy-domain potential—the Fermi level EF—that stays spatially flat across any multi-region structure at thermal equilibrium.",
      whyItMatters:
        "Knowing how EF shifts with doping and temperature immediately tells an engineer how bands bend at metal contacts, heterojunctions, p-n interfaces, and MOS gates.",
      realWorldConnection:
        "Dual-workfunction gate metals in modern CMOS match their Fermi energies near silicon's conduction or valence edge to set balanced NMOS and PMOS threshold voltages.",
      prerequisites: "Chapter 2 effective density of states and Chapter 3 mass-action law.",
    },
    prerequisiteBridge:
      "Translates Chapter 3 carrier concentrations into energy-band position EF; canonical owner of SEMI-FERMI-001 used later in PN junctions (Ch. 6) and MOS threshold theory (Ch. 8).",
    equationIds: ["SEMI-FERMI-001"],
    labPredictionPrompt:
      "Predict which way the Fermi level EF moves relative to intrinsic midgap Ei when boron acceptor concentration increases 100-fold.",
    learningObjectives: [
      "Evaluate the Fermi-Dirac occupancy probability f(E) and identify when the Boltzmann approximation holds.",
      "Compute carrier densities n0 and p0 from EF relative to band edges Ec, Ev or intrinsic level Ei.",
      "Locate the Fermi energy shift (EF − Ei) as a function of donor or acceptor concentration.",
      "Explain why EF drifts back toward midgap Ei as temperature rises.",
    ],
    foundationalConcepts: [
      "Fermi-Dirac Function f(E): probability that a state at energy E is occupied in equilibrium; strictly equals 1/2 at E = EF.",
      "Boltzmann Tail Approximation: when EF lies at least 3kBT (~78 meV) inside the bandgap away from Ec and Ev, exponential tails replace 1/(1 + exp).",
      "Quasi-Fermi Levels (Fn, Fp): under bias or illumination, non-equilibrium electron and hole populations decouple into separate quasi-Fermi levels.",
    ],
    detailedTheory: [
      {
        heading: "Fermi-Dirac Distribution and Boltzmann Simplification",
        body: "Electrons obey Pauli exclusion, so each quantum state holds at most one electron per spin with occupancy f(E) = 1 / [1 + exp((E − EF)/(kBT))]. When E − EF ≥ 3kBT, the +1 in the denominator contributes under 5%, simplifying f(E) ≈ exp(−(E − EF)/(kBT)). Integrating f(E)gC(E) yields n0 = NC exp(−(Ec − EF)/(kBT)).",
        assumptions: "Non-degenerate semiconductor (Ec − EF ≥ 3kBT and EF − Ev ≥ 3kBT).",
      },
      {
        heading: "Intrinsic Reference Form and Degeneracy",
        body: "Using intrinsic silicon as reference (where n0 = ni at EF = Ei), we obtain n0 = ni exp((EF − Ei)/(kBT)) and p0 = ni exp((Ei − EF)/(kBT)). Multiplying them immediately recovers n0 p0 = ni². Above ~10¹⁹ cm⁻³ doping, EF approaches or enters Ec or Ev, breaking Boltzmann tails and creating degenerate source/drain contacts.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 4.1 — Bandgap positions of Ec, Ei, EF, and Ev for n-type, intrinsic, and p-type silicon alongside f(E).",
    },
    equations: [
      {
        label: "Carrier Concentrations via Fermi Level",
        latex: "n_0 = n_i \\exp\\!\\left(\\frac{E_F - E_i}{k_B T}\\right), \\qquad p_0 = n_i \\exp\\!\\left(\\frac{E_i - E_F}{k_B T}\\right)",
        variables: [
          { symbol: "E_F", meaning: "Equilibrium Fermi energy", unit: "eV" },
          { symbol: "E_i", meaning: "Intrinsic Fermi level (near midgap)", unit: "eV" },
          { symbol: "k_B T", meaning: "Thermal energy (0.02585 eV at 300 K)", unit: "eV" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate the non-degenerate conduction electron density n0 = NC exp(−(Ec − EF)/(kBT)).",
      "Divide by the intrinsic equation ni = NC exp(−(Ec − Ei)/(kBT)) so NC cancels cleanly.",
      "Invert the exponential to solve for Fermi shift: EF − Ei = kBT ln(n0 / ni) for n-type, or Ei − EF = kBT ln(p0 / ni) for p-type.",
    ],
    workedExample: {
      title: "Fermi-Level Shift in a p-Type Silicon Channel",
      given: "p-type silicon substrate doped at NA = 1.0 × 10¹⁷ cm⁻³, ni = 1.0 × 10¹⁰ cm⁻³, T = 300 K (kBT = 0.02585 eV).",
      required: "Energy separation (Ei − EF) between intrinsic level and Fermi level.",
      formulaLatex: "E_i - E_F = k_B T \\ln\\!\\left(\\frac{p_0}{n_i}\\right)",
      substitution: "Ei − EF = 0.02585 eV × ln(1.0 × 10¹⁷ / 1.0 × 10¹⁰)",
      calculation: "ln(10⁷) = 16.1181;  0.02585 × 16.1181 = 0.4167",
      finalAnswer: "EF lies 0.417 eV below Ei",
      interpretation:
        "Because half the 1.12 eV bandgap is ~0.56 eV, EF sits 0.143 eV above the valence edge Ev—still safely non-degenerate (> 5 kBT above Ev).",
    },
    applications: [
      "This exact bulk Fermi potential qφF = Ei − EF = 0.417 V directly sets the 2φF inversion barrier of a MOSFET.",
      "Polysilicon gate degenerately doped above 10²⁰ cm⁻³ pins EF inside the conduction band so the gate behaves quasi-metallically.",
    ],
    commonMistakes: [
      "Using base-10 logarithm log₁₀ instead of natural logarithm ln without multiplying by 2.3026.",
      "Assuming EF = Ev at 10¹⁸ cm⁻³ doping; Boltzmann equations apply only before degeneracy sets in.",
    ],
    summary: [
      "At 300 K, every decade increase in doping shifts EF by kBT ln(10) ≈ 59.5 meV toward the majority band edge.",
      "Flat equilibrium EF across joined regions forces the electrostatic potential and energy bands to bend.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch4-q1",
        type: "numerical",
        prompt: "At 300 K, how far does EF move toward Ec when n-type donor doping increases by a factor of 100?",
        options: ["~60 meV", "~119 meV", "~26 meV"],
        correctIndex: 1,
        explanation: "ΔEF = kBT ln(100) = 0.02585 × 4.605 = 0.119 eV ≈ 119 meV (~59.5 meV per decade).",
        wrongReason: "Each factor of 10 shifts EF by ~59.5 meV at 300 K, so 100× doubles that shift.",
        chapterRef: "ch-04-carrier-concentration-and-fermi-",
      },
      {
        id: "dev-ch4-q2",
        type: "conceptual",
        prompt: "At any finite temperature T > 0 K, what is the Fermi-Dirac occupancy probability exactly at E = EF?",
        options: ["0.5", "1.0", "1/e ≈ 0.368"],
        correctIndex: 0,
        explanation: "Evaluating 1 / (1 + exp(0)) always equals 1/2 = 0.5.",
        wrongReason: "Even when EF lies inside the forbidden gap (zero states exist there), the mathematical occupancy function equals 0.5 at E = EF.",
        chapterRef: "ch-04-carrier-concentration-and-fermi-",
      },
      {
        id: "dev-ch4-q3",
        type: "mcq",
        prompt: "When is the Maxwell-Boltzmann approximation invalid for a doped silicon region?",
        options: [
          "When doping pushes EF within < 3 kBT of Ec or Ev (degenerate regime)",
          "Whenever temperature equals 300 K",
          "When NA exceeds 10¹⁴ cm⁻³",
        ],
        correctIndex: 0,
        explanation: "Within ~3kBT of a band edge, the +1 in the Fermi-Dirac denominator cannot be neglected.",
        wrongReason: "Light or moderate doping around 10¹⁴–10¹⁸ cm⁻³ at 300 K remains strongly non-degenerate.",
        chapterRef: "ch-04-carrier-concentration-and-fermi-",
      },
      {
        id: "dev-ch4-q4",
        type: "conceptual",
        prompt: "What happens to the Fermi level EF of an extrinsic wafer as temperature rises well past 600 K?",
        options: [
          "EF moves steadily toward intrinsic midgap Ei",
          "EF climbs permanently above Ec",
          "EF splits into two equilibrium levels even in the dark with zero bias",
        ],
        correctIndex: 0,
        explanation: "As ni(T) approaches doping concentration, n0/ni approaches 1 so kBT ln(n0/ni) → 0 and EF → Ei.",
        wrongReason: "At thermal equilibrium without external excitation, there is only one unique Fermi level.",
        chapterRef: "ch-04-carrier-concentration-and-fermi-",
      },
      {
        id: "dev-ch4-q5",
        type: "application",
        prompt: "Why does Ei sit slightly below exact midgap in real silicon at 300 K if NV ≠ NC?",
        options: [
          "Ei = (Ec + Ev)/2 + ½ kBT ln(NV / NC) shifts toward the band with fewer effective states",
          "Boron impurities move Ei mechanically",
          "Electric fields always tilt Ei",
        ],
        correctIndex: 0,
        explanation: "Setting n0 = p0 gives (Ei − midgap) = (kBT/2) ln(NV/NC), creating a minor ~10 meV offset.",
        wrongReason: "Check the intrinsic condition NC exp(−(Ec−Ei)/kBT) = NV exp(−(Ei−Ev)/kBT).",
        chapterRef: "ch-04-carrier-concentration-and-fermi-",
      },
    ],
    references: [
      "Pierret, R. F. Semiconductor Device Fundamentals.",
      "Neamen, D. A. Semiconductor Physics and Devices.",
    ],
    furtherExploration: "Proceed to Chapter 5 to see how gradients in concentration and electric fields drive drift and diffusion currents.",
  },
];
