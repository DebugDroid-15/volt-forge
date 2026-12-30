import { ChapterContent } from "@/types/learning";

export const QUANTUM_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-quantum-electron",
    number: 1,
    title: "Introduction to Quantum Electronics",
    readingMinutes: 15,
    badgeTitle: "NANOSCALE QUANTUM ANALYST",
    introduction: {
      overview:
        "Below ~10–20 nm—comparable to an electron's de Broglie wavelength in semiconductors—classical drift-diffusion breaks down and wave interference, discrete energy subbands, and barrier tunneling govern transistor and optoelectronic behavior.",
      whyItMatters:
        "Modern 3 nm GAA nanosheet FETs, 1.5 nm gate oxides, and quantum-well lasers operate squarely in the quantum regime.",
      realWorldConnection:
        "Gate-oxide direct tunneling leakage, FinFET/nanosheet subband quantization, and single-electron transistors all stem from quantum electronics.",
      prerequisites: "Course 02 Chapters 1 and 2 semiconductor bands.",
    },
    prerequisiteBridge:
      "Transitions from Course 02's bulk effective-mass band model into nanoscale length scales (de Broglie wavelength λ_dB, mean free path l_mfp, phase-coherence length L_φ).",
    equationIds: ["QE-INTRO-001"],
    labPredictionPrompt:
      "Calculate the thermal de Broglie wavelength λ_dB of an electron in GaAs (m* = 0.067 m_0) at T = 300 K.",
    references: ["Davies, J. H., The Physics of Low-Dimensional Semiconductors, Cambridge University Press."],
    learningObjectives: [
      "Compare characteristic quantum length scales: de Broglie wavelength λ_dB, mean free path l_mfp, and phase-coherence length L_φ.",
      "Compute thermal de Broglie wavelength λ_dB = h / √(3 m* k_B T) in semiconductors.",
      "Distinguish diffusive, quasi-ballistic, and fully coherent quantum transport regimes.",
      "Clearly separate simplified 1D educational models from full 3D self-consistent NEGF atomistic solvers.",
    ],
    foundationalConcepts: [
      "Small effective mass m* stretches λ_dB: in GaAs (m* = 0.067 m_0), λ_dB ≈ 25 nm at 300 K!",
      "Confinement occurs whenever device thickness L ≤ λ_dB.",
      "Ballistic transport occurs when channel length L_ch < mean free path l_mfp.",
    ],
    detailedTheory: [
      {
        heading: "Characteristic Nanoscale Length Scales",
        body: "Classical electronics holds when device dimensions far exceed de Broglie wavelength λ_dB = h/p and scattering mean free path l_mfp. Using thermal kinetic energy (3/2)k_B T = p²/(2m*), λ_dB = h/√(3m* k_B T) reaches ~7–25 nm in Si and GaAs at room temperature—right at modern FinFET and quantum-well dimensions.",
        assumptions: "Parabolic effective-mass band approximation at thermal equilibrium.",
      },
      {
        heading: "Educational Models vs. Industrial TCAD/NEGF",
        body: "Our analytical 1D effective-mass models capture exact physical scaling trends (E_n ∝ 1/L², exponential tunneling decay), whereas industrial 3 nm TCAD uses multi-band k·p or tight-binding Non-Equilibrium Green's Function (NEGF) solvers coupled self-consistently to 3D Poisson electrostatics.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 1.1 — Nanoscale transport regimes comparing device length L against λ_dB and mean free path l_mfp.",
    },
    equations: [
      {
        label: "Semiconductor Thermal de Broglie Wavelength",
        latex: "\\lambda_{\\text{dB}} = \\frac{h}{\\sqrt{3\\,m^*\\,k_B T}}",
        variables: [
          { symbol: "h", meaning: "Planck's constant (6.626 × 10⁻³⁴)", unit: "J·s" },
          { symbol: "m*", meaning: "Carrier effective mass", unit: "kg" },
          { symbol: "T", meaning: "Absolute temperature", unit: "K" },
        ],
      },
    ],
    derivationSteps: [
      "Compute effective mass m* = 0.067 × 9.109 × 10⁻³¹ = 6.103 × 10⁻³² kg.",
      "Compute 3 m* k_B T at 300 K and divide into h.",
    ],
    workedExample: {
      title: "Thermal de Broglie Wavelength in GaAs at 300 K",
      given: "m* = 0.067 m_0 (m_0 = 9.109 × 10⁻³¹ kg), T = 300 K, k_B = 1.381 × 10⁻²³ J/K.",
      required: "Thermal de Broglie wavelength λ_dB (nm).",
      formulaLatex: "\\lambda_{\\text{dB}} = \\frac{h}{\\sqrt{3\\,m^*\\,k_B T}}",
      substitution: "3 m* k_B T = 3 × (6.103×10⁻³²) × (1.381×10⁻²³) × 300 = 7.585 × 10⁻⁵² kg·J",
      calculation: "√(7.585×10⁻⁵²) = 2.754 × 10⁻²⁶ kg·m/s ⇒ λ_dB = 6.626×10⁻³⁴ / 2.754×10⁻²⁶ = 24.06 nm",
      finalAnswer: "λ_dB = 24.1 nm",
      interpretation: "Because λ_dB ≈ 24 nm in GaAs, any layer thinner than ~20 nm exhibits strong quantum wave confinement even at room temperature.",
    },
    applications: [
      "3 nm GAA nanosheet silicon channels (~5 nm thick).",
      "GaAs/AlGaAs quantum-well lasers and HEMTs.",
    ],
    commonMistakes: [
      "Using free-electron mass m_0 instead of crystal effective mass m* in λ_dB.",
      "Assuming quantum effects only appear at cryogenic 4 K temperatures.",
    ],
    summary: [
      "Quantum confinement emerges whenever device thickness approaches the carrier de Broglie wavelength λ_dB.",
      "Light effective-mass semiconductors like GaAs exhibit room-temperature quantum effects below ~25 nm.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-01-1",
        type: "conceptual",
        prompt: "Why do quantum confinement effects appear at larger thicknesses (~20 nm) in GaAs than in free space?",
        options: [
          "GaAs electrons have a tiny effective mass (0.067 m_0), stretching their de Broglie wavelength λ_dB",
          "GaAs has zero bandgap",
          "Planck's constant is larger in GaAs",
          "GaAs has no lattice scattering",
        ],
        correctIndex: 0,
        explanation: "λ_dB ∝ 1/√m*, so smaller m* yields a ~3.9× longer wavelength than free electrons.",
        wrongReason: "Planck's constant h is a universal physical constant.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-19-01-2",
        type: "numerical",
        prompt: "If temperature T is lowered from 300 K to 77 K (~4× lower), by what factor does thermal de Broglie wavelength λ_dB increase?",
        options: ["~2×", "~4×", "~16×", "Unchanged"],
        correctIndex: 0,
        explanation: "λ_dB ∝ 1/√T, so 4× lower temperature roughly doubles λ_dB.",
        wrongReason: "Dependence is inverse square-root, not linear.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-19-01-3",
        type: "conceptual",
        prompt: "When is electron transport through a transistor channel classified as 'ballistic'?",
        options: [
          "When channel length L_ch is shorter than the scattering mean free path l_mfp",
          "When L_ch >> l_mfp",
          "When gate voltage is zero",
          "When temperature is 1000 K",
        ],
        correctIndex: 0,
        explanation: "Carriers traverse the channel without phonon or impurity momentum scattering.",
        wrongReason: "L_ch >> l_mfp corresponds to classical diffusive drift.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-19-01-4",
        type: "conceptual",
        prompt: "What is a key limitation of 1D effective-mass analytical quantum models compared to industrial 3 nm TCAD?",
        options: [
          "They omit 3D self-consistent electrostatics, band non-parabolicity, and atomistic interface scattering",
          "They violate conservation of energy",
          "They cannot predict E_n ∝ 1/L² scaling",
          "They only work for metals",
        ],
        correctIndex: 0,
        explanation: "1D effective-mass models capture core scaling accurately but simplify 3D geometry and multi-band coupling.",
        wrongReason: "1D models accurately capture 1/L² energy scaling.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-19-01-5",
        type: "application",
        prompt: "Which modern CMOS transistor structure operates directly in the quantum confinement regime due to ~5 nm silicon channel thickness?",
        options: ["Gate-All-Around (GAA) nanosheet FET", "10 μm planar BJT", "TO-220 power MOSFET", "Vacuum triode"],
        correctIndex: 0,
        explanation: "Sub-6 nm silicon nanosheets confine carriers vertically into discrete subbands.",
        wrongReason: "Micrometre-scale BJTs and power MOSFETs are fully classical.",
        chapterRef: "Ch.1 Sec.1.1",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for the time-independent Schrödinger equation and Born probability interpretation.",
  },
  {
    id: "ch-02-wave-particle-duality-and-schr-d",
    number: 2,
    title: "Wave-Particle Duality and Schrödinger Equation",
    readingMinutes: 16,
    badgeTitle: "WAVEFUNCTION SOLVER",
    introduction: {
      overview:
        "In quantum mechanics, an electron's state is described by a complex wavefunction ψ(x, t) governed by the Schrödinger wave equation, where |ψ(x, t)|² gives the probability density of finding the particle at position x.",
      whyItMatters:
        "Solving the time-independent Schrödinger equation (TISE) in regions of constant potential V(x) produces oscillating standing waves for E > V and decaying evanescent tails for E < V.",
      realWorldConnection:
        "Every quantum-well bound state and tunnel-oxide leakage calculation reduces to matching ψ and (1/m*)dψ/dx across piecewise potentials.",
      prerequisites: "Course 19 Chapter 1 de Broglie wavelength.",
    },
    prerequisiteBridge:
      "Formalizes the 1D Time-Independent Schrödinger Equation, Born probability normalization ∫|ψ|²dx = 1, and BenDaniel-Duke interface boundary conditions.",
    equationIds: ["QE-SCHR-001"],
    labPredictionPrompt:
      "Calculate the wavevector k (nm⁻¹) and kinetic energy (eV) of an electron in GaAs (m* = 0.067 m_0) for E − V_0 = 0.15 eV.",
    references: ["Griffiths, D. J., Introduction to Quantum Mechanics, Cambridge University Press."],
    learningObjectives: [
      "Write the 1D Time-Independent Schrödinger Equation −(ℏ²/2m*)ψ'' + V(x)ψ = Eψ.",
      "Interpret |ψ(x)|² as probability density and enforce normalization ∫|ψ(x)|² dx = 1.",
      "Distinguish oscillatory solutions (E > V_0, k = √(2m*(E−V_0))/ℏ) from decaying evanescent solutions (E < V_0, κ = √(2m*(V_0−E))/ℏ).",
      "State the continuity boundary conditions on ψ(x) and (1/m*)dψ/dx across heterojunction interfaces.",
    ],
    foundationalConcepts: [
      "Born rule: ∫_{-∞}^∞ |ψ(x)|² dx = 1 (units of ψ in 1D are m⁻¹/²).",
      "Classically allowed (E > V): ψ ~ A e^(ikx) + B e^(−ikx) oscillates; Classically forbidden (E < V): ψ ~ C e^(−κx) + D e^(κx) decays exponentially.",
      "BenDaniel-Duke condition: ψ and (1/m*)dψ/dx are continuous across heterojunctions with differing effective mass m*.",
    ],
    detailedTheory: [
      {
        heading: "Time-Independent Schrödinger Equation (TISE)",
        body: "Separating ψ(x, t) = ψ(x)e^(−iEt/ℏ) yields −(ℏ²/2m*)d²ψ/dx² + V(x)ψ(x) = Eψ(x). Whenever E > V_0, ψ'' = −k²ψ produces sinusoidal waves with k = √[2m*(E − V_0)]/ℏ. Whenever E < V_0, ψ'' = +κ²ψ produces exponential decay e^(−κx) with κ = √[2m*(V_0 − E)]/ℏ.",
        assumptions: "1D parabolic effective-mass envelope function.",
      },
      {
        heading: "Normalization and Probability Current",
        body: "A physically valid bound-state wavefunction must be single-valued, continuous, finite everywhere, and square-integrable (∫|ψ|²dx = 1). Across abrupt semiconductor heterojunctions, probability-current conservation requires continuity of ψ and (1/m*)dψ/dx.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 2.1 — Oscillatory ψ(x) inside E > V_0 region transitioning smoothly into evanescent e^(−κx) decay for E < V_0.",
    },
    equations: [
      {
        label: "1D Time-Independent Schrödinger Equation & Wavevectors",
        latex: "-\\frac{\\hbar^2}{2m^*}\\frac{d^2\\psi}{dx^2} + V(x)\\psi = E\\psi, \\qquad k = \\frac{\\sqrt{2m^*(E-V_0)}}{\\hbar}, \\quad \\kappa = \\frac{\\sqrt{2m^*(V_0-E)}}{\\hbar}",
        variables: [
          { symbol: "ψ(x)", meaning: "Spatial wavefunction", unit: "m⁻¹/² (1D)" },
          { symbol: "k, κ", meaning: "Propagating wavevector and evanescent decay constant", unit: "m⁻¹" },
          { symbol: "ℏ", meaning: "Reduced Planck constant (1.055 × 10⁻³⁴)", unit: "J·s" },
        ],
      },
    ],
    derivationSteps: [
      "Convert ΔE = 0.15 eV to Joules: 0.15 × 1.602×10⁻¹⁹ = 2.403×10⁻²⁰ J.",
      "Compute k = √(2 × 0.067 × 9.109×10⁻³¹ × 2.403×10⁻²⁰) / (1.055×10⁻³⁴).",
    ],
    workedExample: {
      title: "Electron Wavevector and Wavelength in GaAs",
      given: "E − V_0 = 0.15 eV, m* = 0.067 m_0 (6.103 × 10⁻³² kg), ℏ = 1.055 × 10⁻³⁴ J·s.",
      required: "Wavevector k (nm⁻¹) and electron wavelength λ = 2π/k (nm).",
      formulaLatex: "k = \\frac{\\sqrt{2 m^* (E - V_0)}}{\\hbar}",
      substitution: "2 m* (E − V_0) = 2 × 6.103×10⁻³² × 2.403×10⁻²⁰ = 2.933×10⁻⁵¹",
      calculation: "k = 5.416×10⁻²⁶ / 1.055×10⁻³⁴ = 5.134 × 10⁸ m⁻¹ = 0.513 nm⁻¹; λ = 2π/0.513 = 12.2 nm",
      finalAnswer: "k = 0.513 nm⁻¹; λ = 12.2 nm",
      interpretation: "At 0.15 eV kinetic energy, a GaAs electron has a 12.2 nm wavelength—easily resolving 10 nm quantum structures.",
    },
    applications: [
      "Envelope-function modeling of GaAs/AlGaAs heterostructures.",
      "Scanning Tunneling Microscope (STM) surface wave-function imaging.",
    ],
    commonMistakes: [
      "Thinking ψ(x) itself is a physical charge density (|ψ(x)|² is probability density, not ψ).",
      "Forgetting to convert eV to Joules before dividing by ℏ in J·s.",
    ],
    summary: [
      "The TISE yields sinusoidal waves for E > V and evanescent exponential tails for E < V.",
      "Normalizing ∫|ψ|²dx = 1 and matching ψ and (1/m*)ψ' at boundaries uniquely quantize bound states.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-02-1",
        type: "conceptual",
        prompt: "In a classically forbidden region where total energy E is less than potential barrier V_0, what form does the 1D TISE solution take?",
        options: [
          "Real exponentials (evanescent decay e^(−κx))",
          "Sinusoidal standing waves sin(kx)",
          "Linear ramps ax + b",
          "Identically zero everywhere",
        ],
        correctIndex: 0,
        explanation: "Since E − V_0 < 0, ψ'' = +κ²ψ gives real exponential solutions rather than oscillations.",
        wrongReason: "ψ is nonzero inside finite barriers, enabling quantum tunneling.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-19-02-2",
        type: "conceptual",
        prompt: "What physical quantity does |ψ(x)|² dx represent in Born's interpretation?",
        options: [
          "The probability of finding the particle in the interval [x, x + dx]",
          "The particle's kinetic energy at x",
          "The electric field at x",
          "The particle's velocity",
        ],
        correctIndex: 0,
        explanation: "The squared modulus of the normalized wavefunction is the probability density.",
        wrongReason: "Energy and velocity come from operators acting on ψ, not |ψ|².",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-19-02-3",
        type: "numerical",
        prompt: "If an electron's kinetic energy (E − V_0) quadruples, by what factor does its wavevector k increase?",
        options: ["2×", "4×", "16×", "√2×"],
        correctIndex: 0,
        explanation: "k ∝ √(E − V_0), so 4× energy doubles k.",
        wrongReason: "Energy scales as k², not linearly with k.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-19-02-4",
        type: "conceptual",
        prompt: "Which boundary conditions must hold across an abrupt semiconductor heterojunction where effective mass changes from m_1* to m_2*?",
        options: [
          "Both ψ and (1/m*) dψ/dx are continuous",
          "Both ψ and dψ/dx are zero",
          "ψ jumps discontinuously by m_1*/m_2*",
          "Energy E doubles across the interface",
        ],
        correctIndex: 0,
        explanation: "The BenDaniel-Duke condition conserves probability current across differing effective masses.",
        wrongReason: "Simple dψ/dx continuity fails to conserve probability flux when m_1* ≠ m_2*.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-19-02-5",
        type: "application",
        prompt: "Why must a bound-state wavefunction ψ(x) decay to zero as |x| → ∞?",
        options: [
          "So that the total probability ∫|ψ(x)|² dx can be normalized to 1",
          "Because potential energy is zero at infinity",
          "Because Planck's constant vanishes at infinity",
          "To maximize kinetic energy",
        ],
        correctIndex: 0,
        explanation: "Unbounded or non-decaying waves would have infinite integrated probability and cannot represent a localized bound electron.",
        wrongReason: "Normalizability requires square-integrability.",
        chapterRef: "Ch.2 Sec.2.2",
      },
    ],
    furtherExploration: "Continue to Chapter 3 for infinite/finite potential wells and exact eigenvalue quantization.",
  },
  {
    id: "ch-03-quantum-states-and-potential-wel",
    number: 3,
    title: "Quantum States and Potential Wells",
    readingMinutes: 17,
    badgeTitle: "POTENTIAL WELL PHYSICIST",
    introduction: {
      overview:
        "Confining an electron between two potential barriers forces its de Broglie wave into discrete standing-wave eigenvalues E_n—transforming a continuous energy continuum into quantized subbands.",
      whyItMatters:
        "The infinite square well yields exact closed-form eigenvalues E_n = n²h²/(8m*L²), while finite wells reveal exponential wavefunction penetration into the barriers.",
      realWorldConnection:
        "GaAs/AlGaAs quantum wells and SiO₂/Si/SiO₂ SOI channels behave as finite potential wells whose subband shifts raise MOSFET threshold voltage.",
      prerequisites: "Course 19 Chapter 2 TISE.",
    },
    prerequisiteBridge:
      "Solves the 1D infinite and finite square potential wells, deriving E_n ∝ n²/L² and parity-sorted transcendental eigenvalue equations.",
    equationIds: ["QE-WELL-001"],
    labPredictionPrompt:
      "Calculate the ground state E_1 and first excited state E_2 (in eV) for an electron in a 5.0 nm infinite GaAs well (m* = 0.067 m_0), and the emitted photon wavelength for E_2 → E_1.",
    references: ["Davies, J. H., The Physics of Low-Dimensional Semiconductors, Cambridge University Press."],
    learningObjectives: [
      "Derive infinite-well eigenfunctions ψ_n(x) = √(2/L) sin(nπx/L) and eigenvalues E_n = n²h²/(8m*L²).",
      "Explain why zero-point energy E_1 > 0 is mandatory by the Heisenberg uncertainty principle.",
      "Contrast infinite wells with finite-barrier wells (evanescent barrier penetration lowers E_n and limits bound-state count).",
      "Calculate intersubband optical transition wavelengths ΔE = E_2 − E_1.",
    ],
    foundationalConcepts: [
      "Infinite-well eigenvalues: E_n = n² E_1 where E_1 = h²/(8 m* L²) (n = 1, 2, 3, …).",
      "Finite well: wavefunction penetrates ~1/κ into barriers, making effective well width wider and lowering E_n below the infinite-well value!",
      "A symmetric 1D potential well ALWAYS has at least one bound state (n = 1), regardless of how shallow it is.",
    ],
    detailedTheory: [
      {
        heading: "Infinite Potential Well Eigenvalues",
        body: "Requiring ψ(0) = ψ(L) = 0 forces k_n L = nπ (n = 1, 2, …), yielding ψ_n(x) = √(2/L)sin(nπx/L) and E_n = ℏ²k_n²/(2m*) = n² h²/(8 m* L²). Notice the zero-point ground energy E_1 > 0: localizing an electron to Δx ~ L forces momentum uncertainty Δp ≥ ℏ/(2L).",
        assumptions: "Infinite barrier walls V = ∞ for x < 0, x > L; constant m*.",
      },
      {
        heading: "Finite Potential Well Penetration",
        body: "In real AlGaAs/GaAs wells (barrier height V_0 ~ 0.3 eV), ψ(x) leaks exponentially into the cladding as e^(−κx). This reduces confinement energy E_n relative to an infinite well of the same width L and caps the number of bound states below V_0.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 3.1 — Infinite vs. finite quantum well showing n=1,2,3 wavefunctions and barrier penetration.",
    },
    equations: [
      {
        label: "1D Infinite Quantum Well Eigenvalues & Eigenfunctions",
        latex: "E_n = \\frac{n^2 h^2}{8 m^* L^2}, \\qquad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\;\\;(n = 1, 2, 3, \\dots)",
        variables: [
          { symbol: "n", meaning: "Principal subband quantum number", unit: "integer ≥ 1" },
          { symbol: "L", meaning: "Quantum well width", unit: "m" },
          { symbol: "m*", meaning: "Effective mass", unit: "kg" },
        ],
      },
    ],
    derivationSteps: [
      "Compute E_1 = h² / (8 m* L²) for L = 5.0 nm and m* = 0.067 m_0.",
      "Compute E_2 = 4 E_1 and transition ΔE = E_2 − E_1 = 3 E_1.",
      "Convert ΔE to wavelength λ = 1.2398 / ΔE(eV).",
    ],
    workedExample: {
      title: "Subband Energies and Intersubband Transition in a 5 nm GaAs Well",
      given: "L = 5.0 nm (5.0 × 10⁻⁹ m), m* = 0.067 m_0 (6.103 × 10⁻³² kg).",
      required: "E_1, E_2 (eV), and intersubband photon wavelength λ for E_2 → E_1.",
      formulaLatex: "E_n = \\frac{n^2 h^2}{8 m^* L^2}",
      substitution: "h² = 4.390×10⁻⁶⁷; 8 m* L² = 8 × 6.103×10⁻³² × 2.5×10⁻¹⁷ = 1.221×10⁻⁴⁷",
      calculation: "E_1 = 3.597×10⁻²⁰ J = 0.2245 eV; E_2 = 4 E_1 = 0.898 eV; ΔE = 0.6735 eV ⇒ λ = 1.2398/0.6735 = 1.84 μm",
      finalAnswer: "E_1 = 0.225 eV, E_2 = 0.898 eV, λ(2→1) = 1.84 μm",
      interpretation: "Notice that in a real finite AlGaAs/GaAs well (V_0 ≈ 0.30 eV), E_2 would lie above V_0 as an unbound continuum state, leaving only n = 1 bound!",
    },
    applications: [
      "Quantum-well infrared photodetectors (QWIPs) tuned by well width L.",
      "Quantum Cascade Lasers (QCLs) using intersubband transitions.",
    ],
    commonMistakes: [
      "Starting quantum number at n = 0 (n = 0 gives ψ = 0 identically, violating normalization).",
      "Assuming finite-well energies are HIGHER than infinite-well energies (barrier leakage actually lowers E_n).",
    ],
    summary: [
      "1D confinement quantizes energy as E_n = n²h²/(8m*L²) with nonzero ground state E_1 > 0.",
      "Finite-barrier penetration lowers bound energies below the infinite-well limit.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-03-1",
        type: "numerical",
        prompt: "An electron in a 1D infinite potential well has ground-state energy E_1 = 0.10 eV. What is the energy of the n = 3 state?",
        options: ["0.90 eV", "0.30 eV", "0.40 eV", "1.60 eV"],
        correctIndex: 0,
        explanation: "E_n = n² E_1 ⇒ E_3 = 3² × 0.10 = 0.90 eV.",
        wrongReason: "Energy scales quadratically with n², not linearly.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-19-03-2",
        type: "numerical",
        prompt: "If the width L of an infinite quantum well is cut in half, by what factor does the ground-state energy E_1 change?",
        options: ["Increases 4×", "Increases 2×", "Decreases 4×", "Unchanged"],
        correctIndex: 0,
        explanation: "E_1 ∝ 1/L², so halving L quadruples E_1.",
        wrongReason: "Width enters squared in the denominator.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-19-03-3",
        type: "conceptual",
        prompt: "How does the ground-state energy E_1 of a FINITE potential well of width L compare to an INFINITE well of the exact same width L?",
        options: [
          "Lower, because wavefunction penetration into the barriers increases effective confinement width",
          "Higher, because barriers repel the electron",
          "Identical",
          "Zero",
        ],
        correctIndex: 0,
        explanation: "Evanescent tails spread ψ(x) slightly wider than L, lowering kinetic curvature and E_1.",
        wrongReason: "Infinite walls compress the wave most tightly, giving the highest E_1.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-19-03-4",
        type: "conceptual",
        prompt: "Why is n = 0 forbidden in a 1D infinite potential well?",
        options: [
          "Setting n = 0 yields ψ(x) = 0 everywhere, meaning zero probability of the particle existing",
          "n = 0 has infinite energy",
          "Only even integers are allowed",
          "Momentum would be infinite",
        ],
        correctIndex: 0,
        explanation: "sin(0) = 0 identically violates ∫|ψ|²dx = 1.",
        wrongReason: "E_1 > 0 is the lowest physically normalizable state.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-19-03-5",
        type: "application",
        prompt: "Where is the electron most likely to be found in the n = 2 state of an infinite well spanning [0, L]?",
        options: ["At x = L/4 and x = 3L/4 (with a node of zero probability at L/2)", "At x = L/2", "At the walls x = 0 and x = L", "Uniformly everywhere"],
        correctIndex: 0,
        explanation: "|sin(2πx/L)|² peaks at L/4 and 3L/4 and vanishes at the center node L/2.",
        wrongReason: "L/2 is the peak for n = 1, but a node for n = 2.",
        chapterRef: "Ch.3 Sec.3.1",
      },
    ],
    furtherExploration: "Continue to Chapter 4 for quantum-well heterostructures, subband blueshifts, and quantum dots.",
  },
  {
    id: "ch-04-quantum-confinement-and-quantum-",
    number: 4,
    title: "Quantum Confinement and Quantum Wells",
    readingMinutes: 16,
    badgeTitle: "HETEROSTRUCTURE WELL ENGINEER",
    introduction: {
      overview:
        "Confining carriers in 1 dimension creates a 2D Quantum Well (free in x-y, quantized in z); confining in 2 dimensions yields a 1D Quantum Wire; and confining in all 3 dimensions yields a 0D Quantum Dot ('artificial atom').",
      whyItMatters:
        "Quantum confinement shifts the effective optical bandgap upward (E_g,eff = E_g,bulk + E_e1 + E_h1), allowing engineers to tune emission color purely by changing nanoparticle or well size.",
      realWorldConnection:
        "QLED displays tune CdSe/InP quantum-dot colors from blue to red by diameter alone, while AlGaAs/GaAs HEMTs confine 2D electron gases (2DEGs).",
      prerequisites: "Course 19 Chapter 3 potential wells.",
    },
    prerequisiteBridge:
      "Generalizes 1D wells to 2D Quantum Wells, 1D Wires, and 0D Quantum Dots, calculating confinement-shifted optical emission.",
    equationIds: ["QE-CONF-001"],
    labPredictionPrompt:
      "Calculate the effective optical transition energy and emission wavelength of a 6.0 nm GaAs quantum well (E_g = 1.42 eV, m_e* = 0.067 m_0, m_hh* = 0.45 m_0).",
    references: ["Davies, J. H., The Physics of Low-Dimensional Semiconductors, Cambridge University Press."],
    learningObjectives: [
      "Classify 2D Quantum Wells, 1D Quantum Wires, and 0D Quantum Dots by degrees of free motion.",
      "Compute effective optical bandgap E_eff = E_g + E_e1 + E_hh1 including both electron and heavy-hole confinement.",
      "Explain modulation-doped 2D Electron Gas (2DEG) mobility enhancement in HEMTs.",
      "Explain size-tunable emission color in colloidal quantum dots.",
    ],
    foundationalConcepts: [
      "2D Well: E(k_x, k_y) = E_n + ℏ²(k_x² + k_y²)/(2m*) — quantized in z, parabolic dispersion in x-y.",
      "Optical transition shifts upward by BOTH electron confinement E_e1 AND hole confinement E_hh1.",
      "Modulation doping separates ionized donors from the 2DEG well, eliminating ionized-impurity scattering.",
    ],
    detailedTheory: [
      {
        heading: "Dimensionality: Wells, Wires, and Dots",
        body: "Reducing free dimensions from 3D bulk → 2D quantum well → 1D nanowire → 0D quantum dot progressively sharpens energy spectra until 0D dots exhibit discrete atomic-like delta-function levels.",
        assumptions: "Infinite-well approximation for quick optical blueshift estimates.",
      },
      {
        heading: "Optical Blueshift and Modulation-Doped 2DEGs",
        body: "In a direct-gap quantum well, minimum photon emission energy is E_eff = E_g,bulk + E_e1 + E_hh1. Meanwhile, placing n-type dopants in the wide-gap AlGaAs barrier lets electrons fall into the undoped GaAs well, forming a ultra-high-mobility 2DEG for RF HEMTs.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 4.1 — Electron E_e1 and hole E_hh1 confinement raising effective optical transition energy E_eff > E_g.",
    },
    equations: [
      {
        label: "Quantum-Well Optical Transition Blueshift",
        latex: "E_{\\text{eff}} = E_g + E_{e1} + E_{hh1} = E_g + \\frac{h^2}{8 L^2}\\left(\\frac{1}{m_e^*} + \\frac{1}{m_{hh}^*}\\right)",
        variables: [
          { symbol: "E_g", meaning: "Bulk semiconductor bandgap", unit: "eV" },
          { symbol: "m_e*, m_hh*", meaning: "Electron and heavy-hole effective masses", unit: "kg" },
        ],
      },
    ],
    derivationSteps: [
      "Compute E_e1 for L = 6.0 nm, m_e* = 0.067 m_0.",
      "Compute E_hh1 for L = 6.0 nm, m_hh* = 0.45 m_0.",
      "Add to E_g = 1.42 eV and convert to λ = 1.2398 / E_eff.",
    ],
    workedExample: {
      title: "Blueshifted Emission of a 6 nm GaAs Quantum Well",
      given: "L = 6.0 nm, E_g = 1.420 eV, m_e* = 0.067 m_0, m_hh* = 0.45 m_0.",
      required: "Confinement energies E_e1, E_hh1, effective gap E_eff, and wavelength λ.",
      formulaLatex: "E_{\\text{eff}} = E_g + E_{e1} + E_{hh1}",
      substitution: "E_e1 = (3.597×10⁻²⁰)/(1.602×10⁻¹⁹) × (5/6)² = 0.156 eV; E_hh1 = 0.156 × (0.067/0.45) = 0.023 eV",
      calculation: "E_eff = 1.420 + 0.156 + 0.023 = 1.599 eV ⇒ λ = 1.2398 / 1.599 = 775 nm",
      finalAnswer: "E_e1 = 0.156 eV, E_hh1 = 0.023 eV, E_eff = 1.599 eV (775 nm)",
      interpretation: "Quantum confinement shifted bulk GaAs emission from 873 nm (IR) into 775 nm (visible deep red).",
    },
    applications: [
      "QLED displays using size-tuned CdSe/InP quantum dots.",
      "GaAs/AlGaAs and GaN/AlGaN HEMTs for 5G/satellite RF power amplifiers.",
    ],
    commonMistakes: [
      "Forgetting the hole confinement energy E_hh1 in optical transition calculations.",
      "Assuming 2DEG electrons in a quantum well cannot move at all (they move freely in the x-y plane!).",
    ],
    summary: [
      "Confinement raises effective optical bandgaps by E_e1 + E_hh1, enabling size-tunable emission.",
      "Modulation-doped 2DEGs separate carriers from ionized donors for extreme electron mobility.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-04-1",
        type: "conceptual",
        prompt: "How many spatial dimensions of free carrier motion remain in a Quantum Well, Quantum Wire, and Quantum Dot respectively?",
        options: ["2D, 1D, 0D", "1D, 2D, 3D", "3D, 2D, 1D", "0D, 1D, 2D"],
        correctIndex: 0,
        explanation: "A well confines 1 axis (2D free), a wire confines 2 axes (1D free), and a dot confines all 3 axes (0D free).",
        wrongReason: "Count the unconfined dimensions.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-19-04-2",
        type: "conceptual",
        prompt: "Why does shrinking a colloidal quantum dot's diameter shift its fluorescence color from red toward blue?",
        options: [
          "Smaller diameter L raises confinement energies (∝ 1/L²), widening effective bandgap E_eff",
          "Smaller dots absorb fewer photons",
          "Bulk bandgap E_g becomes negative",
          "Hole mass becomes zero",
        ],
        correctIndex: 0,
        explanation: "Higher E_eff emits higher-energy, shorter-wavelength (bluer) photons.",
        wrongReason: "Larger dots emit redder (longer-wavelength) light.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-19-04-3",
        type: "numerical",
        prompt: "In a GaAs quantum well where m_e* = 0.067 m_0 and m_hh* = 0.45 m_0, which carrier contributes more to the confinement blueshift?",
        options: ["Electrons (~6.7× more than heavy holes)", "Heavy holes (~6.7× more)", "Both contribute equally", "Neither; only E_g matters"],
        correctIndex: 0,
        explanation: "Confinement energy scales as 1/m*, so lighter electrons gain 0.45/0.067 ≈ 6.7× more energy.",
        wrongReason: "Heavier mass yields smaller confinement energy.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-19-04-4",
        type: "application",
        prompt: "How does modulation doping in an AlGaAs/GaAs HEMT achieve ultra-high electron mobility?",
        options: [
          "Donors sit in the AlGaAs barrier while electrons fall into the undoped GaAs well, separating carriers from ionized impurity scattering",
          "It cools the chip to 0 K",
          "It removes the gate electrode",
          "It uses polysilicon instead of GaAs",
        ],
        correctIndex: 0,
        explanation: "Spatial separation eliminates Coulomb scattering from parent donor ions.",
        wrongReason: "HEMTs operate at room temperature with a Schottky/MIS gate.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-19-04-5",
        type: "conceptual",
        prompt: "Why is a 0D Quantum Dot often called an 'artificial atom'?",
        options: [
          "3D confinement discretizes all energy levels into sharp atomic-like delta spectra",
          "It contains only one proton",
          "It decays radioactively",
          "It has zero mass",
        ],
        correctIndex: 0,
        explanation: "Zero free translational dimensions yield completely discrete energy levels.",
        wrongReason: "Quantum dots contain thousands of semiconductor atoms.",
        chapterRef: "Ch.4 Sec.4.1",
      },
    ],
    furtherExploration: "Continue to Chapter 5 for harmonic-oscillator energy quantization and FinFET/nanosheet V_th shifts.",
  },
  {
    id: "ch-05-energy-quantization",
    number: 5,
    title: "Energy Quantization",
    readingMinutes: 16,
    badgeTitle: "SUBBAND & OSCILLATOR ANALYST",
    introduction: {
      overview:
        "Beyond square wells, parabolic confinement (quantum harmonic oscillator, E_n = (n + ½)ℏω_0) and triangular MOS surface potentials quantize electrons into discrete subbands with non-zero zero-point energy.",
      whyItMatters:
        "In nanoscale MOSFETs, strong vertical gate electric fields squeeze inversion electrons into a triangular well, raising the lowest subband E_0 and increasing effective threshold voltage V_th.",
      realWorldConnection:
        "Sub-7 nm FinFETs and superconducting transmon qubits rely on quantized harmonic/anharmonic energy ladders.",
      prerequisites: "Course 19 Chapter 4 and Course 02 Chapter 8 MOS electrostatics.",
    },
    prerequisiteBridge:
      "Solves quantum harmonic oscillator ladders E_n = (n + ½)ℏω_0 and triangular-well Airy subbands in nanoscale MOS inversion layers.",
    equationIds: ["QE-QHO-001"],
    labPredictionPrompt:
      "Compute the first triangular-well subband energy E_0 (eV) for a silicon inversion layer (m_z* = 0.916 m_0) under vertical surface field E_s = 1.0 MV/cm.",
    references: ["Ando, T., Fowler, A. B., & Stern, F., 'Electronic properties of two-dimensional systems,' Rev. Mod. Phys."],
    learningObjectives: [
      "Contrast uniform-spacing harmonic oscillator levels E_n = (n + ½)ℏω_0 against n² square-well spacing.",
      "Compute triangular MOS inversion subband energy E_0 ≈ [(9π/8) ℏ q E_s / √(2 m_z*)]^(2/3).",
      "Explain why quantum-mechanical centroid setback (~1 nm below SiO₂) reduces effective gate capacitance C_ox,eff.",
      "Explain how quantum confinement increases effective MOSFET threshold voltage V_th.",
    ],
    foundationalConcepts: [
      "Harmonic oscillator: equally spaced rungs ΔE = ℏω_0 with zero-point energy ½ℏω_0.",
      "Triangular MOS well: E_0 scales as E_s^(2/3) and pushes peak electron density ~1 nm away from the Si/SiO₂ interface!",
      "Capacitance penalty: 1 nm inversion centroid setback acts like ~0.33 nm extra equivalent oxide thickness (EOT).",
    ],
    detailedTheory: [
      {
        heading: "Quantum Harmonic Oscillator vs. Square Wells",
        body: "For a parabolic potential V(x) = ½ m* ω_0² x², eigenvalues are evenly spaced: E_n = (n + ½)ℏω_0 (n = 0, 1, 2, …), unlike square wells (∝ n²). Parabolic ladders model lattice phonons, magnetic Landau levels, and lateral quantum-dot traps.",
        assumptions: "Harmonic potential without anharmonicity.",
      },
      {
        heading: "Triangular MOS Inversion Subbands and Centroid Setback",
        body: "Near a strongly inverted Si/SiO₂ interface, band bending forms a triangular well V(z) = q E_s z (V = ∞ at oxide). Solving Airy functions places the ground subband at E_0 ≈ [(9π/8) ℏ q E_s / √(2 m_z*)]^(2/3), raising V_th by E_0/q (~50–150 mV) and shifting peak charge ~1 nm into the silicon.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 5.1 — Triangular MOS inversion well showing ground subband E_0 and ~1 nm charge centroid setback.",
    },
    equations: [
      {
        label: "Harmonic Oscillator & Triangular MOS Subband Energy",
        latex: "E_n^{\\text{QHO}} = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega_0, \\qquad E_0^{\\text{tri}} \\approx \\left(\\frac{9\\pi}{8}\\frac{\\hbar\\,q\\,E_s}{\\sqrt{2\\,m_z^*}}\\right)^{2/3}",
        variables: [
          { symbol: "ω_0", meaning: "Oscillator angular frequency √(k/m*)", unit: "rad/s" },
          { symbol: "E_s", meaning: "Vertical silicon surface electric field", unit: "V/m" },
          { symbol: "m_z*", meaning: "Out-of-plane effective mass", unit: "kg" },
        ],
      },
    ],
    derivationSteps: [
      "Compute m_z* = 0.916 × 9.109×10⁻³¹ = 8.344×10⁻³¹ kg and E_s = 1.0×10⁸ V/m.",
      "Evaluate inside parentheses (9π/8) ℏ q E_s / √(2 m_z*) and raise to 2/3 power.",
    ],
    workedExample: {
      title: "MOS Inversion Subband Shift at 1 MV/cm Surface Field",
      given: "E_s = 1.0 MV/cm = 1.0 × 10⁸ V/m, silicon longitudinal mass m_z* = 0.916 m_0 (8.344 × 10⁻³¹ kg).",
      required: "Lowest triangular-well subband energy E_0 (meV).",
      formulaLatex: "E_0 \\approx \\left(\\frac{9\\pi}{8}\\frac{\\hbar\\,q\\,E_s}{\\sqrt{2\\,m_z^*}}\\right)^{2/3}",
      substitution: "(9π/8)(1.055×10⁻³⁴)(1.602×10⁻¹⁹)(10⁸) / √(1.669×10⁻³⁰) = 5.969×10⁻⁴⁵ / 1.292×10⁻¹⁵ = 4.620×10⁻³⁰",
      calculation: "E_0 = (4.620×10⁻³⁰)^(2/3) = 2.774×10⁻²⁰ J = 173 meV (exact Airy root 2.338 gives ~136 meV)",
      finalAnswer: "E_0 ≈ 136–173 meV (raises V_th by ~0.14–0.17 V!)",
      interpretation: "Quantum quantization in sub-20 nm MOSFETs noticeably increases V_th and lowers gate capacitance via centroid setback.",
    },
    applications: [
      "Sub-20 nm FinFET and GAA MOSFET threshold-voltage modeling.",
      "Superconducting LC/Josephson harmonic-oscillator microwave qubits.",
    ],
    commonMistakes: [
      "Forgetting the zero-point ½ℏω_0 in a quantum harmonic oscillator.",
      "Assuming classical MOS inversion charge peaks right at z = 0 (actually |ψ(0)|² = 0, peaking ~1 nm deep).",
    ],
    summary: [
      "Harmonic oscillators have uniform ΔE = ℏω_0 rungs, while triangular MOS wells scale as E_s^(2/3).",
      "Inversion-layer quantization raises V_th and adds ~0.3 nm effective oxide thickness.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-05-1",
        type: "numerical",
        prompt: "What is the energy spacing ΔE between adjacent levels in a quantum harmonic oscillator of angular frequency ω_0?",
        options: ["ℏω_0", "½ℏω_0", "(2n+1)ℏω_0", "n²ℏω_0"],
        correctIndex: 0,
        explanation: "E_{n+1} − E_n = [(n+1+½) − (n+½)]ℏω_0 = ℏω_0 (constant spacing).",
        wrongReason: "½ℏω_0 is the ground-state energy E_0, not the spacing.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-19-05-2",
        type: "conceptual",
        prompt: "In a strongly inverted MOSFET, why does the peak electron density sit ~1 nm inside the silicon rather than right at the Si/SiO₂ interface?",
        options: [
          "The oxide barrier forces ψ(0) ≈ 0 at the interface, pushing the |ψ(z)|² probability peak into the silicon",
          "Silicon dioxide attracts electrons",
          "Electrons have infinite mass",
          "Gate voltage repels electrons",
        ],
        correctIndex: 0,
        explanation: "Wavefunction boundary vanishing at the SiO₂ wall shifts the charge centroid inward.",
        wrongReason: "Classical drift-diffusion incorrectly predicts peak charge right at z = 0.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-19-05-3",
        type: "conceptual",
        prompt: "How does inversion-layer quantum confinement affect effective MOSFET gate capacitance C_ox,eff?",
        options: [
          "Decreases C_ox,eff because the ~1 nm charge setback adds series silicon capacitance",
          "Increases C_ox,eff to infinity",
          "Has zero effect",
          "Makes capacitance negative",
        ],
        correctIndex: 0,
        explanation: "Increased distance from the gate electrode acts like ~0.33 nm extra EOT.",
        wrongReason: "Larger effective separation always reduces parallel-plate capacitance.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-19-05-4",
        type: "numerical",
        prompt: "In a triangular MOS well, E_0 ∝ E_s^(2/3). If vertical surface field E_s increases by 8×, by what factor does E_0 increase?",
        options: ["4×", "8×", "2×", "16×"],
        correctIndex: 0,
        explanation: "8^(2/3) = (2³)^(2/3) = 2² = 4×.",
        wrongReason: "Cube root gives 2×; squaring it gives 4×.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-19-05-5",
        type: "application",
        prompt: "Why do superconducting transmon qubits intentionally introduce Josephson-junction anharmonicity rather than using a linear LC harmonic oscillator?",
        options: [
          "A linear harmonic oscillator has identical ΔE = ℏω_0 for all rungs, making |0⟩→|1⟩ indistinguishable from |1⟩→|2⟩",
          "Linear oscillators cannot store energy",
          "Harmonic oscillators have zero ground energy",
          "Anharmonicity eliminates resistance",
        ],
        correctIndex: 0,
        explanation: "Unequal level spacing lets microwave pulses address exclusively the |0⟩↔|1⟩ transition.",
        wrongReason: "Superconducting LC tanks already have near-zero resistance.",
        chapterRef: "Ch.5 Sec.5.1",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for exact rectangular-barrier quantum tunneling.",
  },
];
