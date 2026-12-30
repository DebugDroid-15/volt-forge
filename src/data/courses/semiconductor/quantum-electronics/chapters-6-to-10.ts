import { ChapterContent } from "@/types/learning";

export const QUANTUM_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-quantum-tunnelling",
    number: 6,
    title: "Quantum Tunnelling",
    readingMinutes: 16,
    badgeTitle: "BARRIER TUNNELING PHYSICIST",
    introduction: {
      overview:
        "A classical particle with energy E < V_0 bounces back with 100% certainty. A quantum electron wave penetrates the barrier exponentially as e^(−κx) and—if barrier width b is thin enough—emerges on the far side with nonzero transmission probability T(E).",
      whyItMatters:
        "Tunneling is both a plague (direct gate-oxide leakage below 2 nm SiO₂) and a foundation (NAND flash programming, tunnel diodes, and Scanning Tunneling Microscopes).",
      realWorldConnection:
        "High-k HfO₂ gate dielectrics were introduced at 45 nm specifically to thicken physical barrier width b and suppress exponential gate tunneling.",
      prerequisites: "Course 19 Chapter 2 evanescent wavefunctions.",
    },
    prerequisiteBridge:
      "Solves exact rectangular-barrier transmission T(E) and demonstrates exponential sensitivity to barrier thickness b and effective mass m*.",
    equationIds: ["QE-TUN-001"],
    labPredictionPrompt:
      "Calculate the thick-barrier transmission probability T(E) for a 1.0 eV electron (V_0 − E = 2.0 eV, m* = 0.50 m_0) tunneling through b = 1.0 nm vs. b = 2.0 nm.",
    references: ["Griffiths, D. J., Introduction to Quantum Mechanics, Cambridge University Press."],
    learningObjectives: [
      "Explain quantum tunneling physically via continuity of evanescent tails across a finite barrier.",
      "Apply the rectangular barrier transmission formula T(E) ≈ [16 E (V_0 − E)/V_0²] exp(−2κb) for κb >> 1.",
      "Quantify how doubling barrier thickness b squares the exponential attenuation (orders-of-magnitude current drop).",
      "Explain resonant transmission peaks (T = 1) when E > V_0 matches half-wavelengths inside the barrier.",
    ],
    foundationalConcepts: [
      "T(E) + R(E) = 1 (flux conservation across the barrier).",
      "Thick-barrier scaling: T(E) ∝ exp(−2 b √(2m*(V_0 − E))/ℏ) — adding just 0.5 nm thickness cuts tunneling ~10–100×!",
      "At E > V_0, Ramsauer-Townsend interference gives T = 1 when k_2 b = nπ.",
    ],
    detailedTheory: [
      {
        heading: "Rectangular Potential Barrier Transmission",
        body: "Matching ψ and ψ' at x = 0 and x = b for E < V_0 yields exact transmission T = [1 + V_0² sinh²(κb) / (4E(V_0 − E))]⁻¹. When κb >> 1, sinh(κb) ≈ ½e^(κb), simplifying to T ≈ [16E(V_0 − E)/V_0²] e^(−2κb).",
        assumptions: "Flat rectangular barrier of height V_0 and width b; constant m*.",
      },
      {
        heading: "Exponential Sensitivity and High-k Gate Dielectrics",
        body: "Because b sits inside the negative exponential, shrinking SiO₂ gate oxide from 2.0 nm to 1.0 nm explodes gate leakage by >10⁴×! Switching to high-k HfO₂ (k ≈ 20 vs. SiO₂ 3.9) allows a physically thicker barrier for the same capacitance.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 6.1 — Incident, evanescently decaying, and transmitted electron wave across barrier width b.",
    },
    equations: [
      {
        label: "Rectangular Barrier Tunneling Transmission (κb >> 1)",
        latex: "T(E) \\approx \\frac{16 E(V_0 - E)}{V_0^2}\\,e^{-2\\kappa b}, \\qquad \\kappa = \\frac{\\sqrt{2 m^*(V_0 - E)}}{\\hbar}",
        variables: [
          { symbol: "b", meaning: "Barrier thickness", unit: "m" },
          { symbol: "V_0 − E", meaning: "Barrier height above electron energy", unit: "J or eV" },
          { symbol: "T(E)", meaning: "Transmission probability", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute κ = √(2 × 0.50 m_0 × 2.0 eV) / ℏ = 5.123 nm⁻¹.",
      "Compute prefactor 16(1.0)(2.0)/3.0² = 32/9 = 3.556.",
      "Evaluate exp(−2κb) for b = 1.0 nm and b = 2.0 nm.",
    ],
    workedExample: {
      title: "Gate-Oxide Tunneling Sensitivity: 1 nm vs. 2 nm Barrier",
      given: "E = 1.0 eV, V_0 = 3.0 eV (V_0 − E = 2.0 eV), m* = 0.50 m_0.",
      required: "Transmission probability T(E) at b = 1.0 nm and b = 2.0 nm.",
      formulaLatex: "T(E) \\approx \\frac{16 E(V_0 - E)}{V_0^2}\\,e^{-2\\kappa b}",
      substitution: "κ = √[2(0.5×9.109×10⁻³¹)(2×1.602×10⁻¹⁹)] / (1.055×10⁻³⁴) = 5.123 nm⁻¹; prefactor = 3.556",
      calculation: "b = 1.0 nm: 3.556 × e^(−10.25) = 1.26 × 10⁻⁴; b = 2.0 nm: 3.556 × e^(−20.49) = 4.49 × 10⁻⁹",
      finalAnswer: "T(1.0 nm) = 1.26 × 10⁻⁴; T(2.0 nm) = 4.49 × 10⁻⁹ (28,000× drop!)",
      interpretation: "Doubling oxide thickness from 1 nm to 2 nm slashes tunneling leakage by four orders of magnitude.",
    },
    applications: [
      "High-k HfO₂ gate stacks curbing CMOS static gate leakage.",
      "Scanning Tunneling Microscopy (STM) achieving picometre vertical resolution.",
    ],
    commonMistakes: [
      "Forgetting the factor of 2 in exp(−2κb) (|ψ|² squares the amplitude decay e^(−κb)).",
      "Applying the thick-barrier approximation when κb < 1.",
    ],
    summary: [
      "Quantum tunneling transmits carriers through thin barriers with probability T ∝ exp(−2κb).",
      "Exponential thickness sensitivity explains both STM atomic imaging and high-k MOSFET gate stacks.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-06-1",
        type: "numerical",
        prompt: "If a thick barrier has exp(−2κb) = 10⁻³, what does the exponential factor become when barrier width b is doubled?",
        options: ["10⁻⁶", "5 × 10⁻⁴", "10⁻⁹", "2 × 10⁻³"],
        correctIndex: 0,
        explanation: "exp(−2κ(2b)) = [exp(−2κb)]² = (10⁻³)² = 10⁻⁶.",
        wrongReason: "Doubling thickness squares the transmission attenuation.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-19-06-2",
        type: "conceptual",
        prompt: "Why did CMOS foundries replace pure SiO₂ with high-k HfO₂ gate dielectrics at the 45 nm node?",
        options: [
          "HfO₂ allows a physically thicker barrier b for the same gate capacitance, exponentially suppressing tunneling leakage",
          "HfO₂ has zero dielectric constant",
          "HfO₂ eliminates channel length",
          "HfO₂ makes silicon superconducting",
        ],
        correctIndex: 0,
        explanation: "Higher ε_r maintains C_ox = εA/t_phys at larger physical thickness t_phys.",
        wrongReason: "HfO₂ has higher ε_r (~20), not zero.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-19-06-3",
        type: "conceptual",
        prompt: "Why is there a factor of 2 in the exponent of T(E) ∝ exp(−2κb)?",
        options: [
          "Wavefunction amplitude decays as exp(−κb), and transmission probability equals |ψ_trans|²",
          "Electrons cross the barrier twice",
          "Two electrons tunnel together",
          "Effective mass is doubled",
        ],
        correctIndex: 0,
        explanation: "Squaring the amplitude decay e^(−κb) yields e^(−2κb).",
        wrongReason: "Single-electron probability is |ψ|².",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-19-06-4",
        type: "conceptual",
        prompt: "In a Scanning Tunneling Microscope (STM), why does pulling the tip back by just 0.1 nm drop tunneling current by ~10×?",
        options: [
          "Vacuum tunneling current decays exponentially with tip-sample gap b",
          "Air resistance increases",
          "Tip voltage drops to zero",
          "Work function doubles",
        ],
        correctIndex: 0,
        explanation: "For a ~4 eV work function, 2κ ≈ 20 nm⁻¹, so Δb = 0.1 nm cuts current by e⁻² to e⁻².³ ≈ 10×.",
        wrongReason: "STM operates in vacuum/air via exponential wavefunction overlap.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-19-06-5",
        type: "application",
        prompt: "If T(E) = 0.02 for an electron striking a barrier, what is the reflection probability R(E)?",
        options: ["0.98", "0.02", "0.50", "1.00"],
        correctIndex: 0,
        explanation: "Probability conservation requires T + R = 1 ⇒ R = 0.98.",
        wrongReason: "Particles cannot vanish inside a lossless barrier.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for the WKB approximation on triangular Fowler-Nordheim barriers.",
  },
  {
    id: "ch-07-wkb-approximation",
    number: 7,
    title: "WKB Approximation",
    readingMinutes: 16,
    badgeTitle: "WKB & FLASH TUNNEL ANALYST",
    introduction: {
      overview:
        "Real semiconductor barriers—such as a biased MOS gate oxide or reverse-biased Zener junction—are sloped triangles or parabolas rather than flat rectangles. The Wentzel-Kramers-Brillouin (WKB) approximation integrates local decay κ(x) across any slowly varying barrier.",
      whyItMatters:
        "Applying WKB to a triangular barrier derives the famous Fowler-Nordheim tunneling law J_FN ∝ E_ox² exp(−B/E_ox) that governs NAND flash memory programming and erasing.",
      realWorldConnection:
        "Every SSD and smartphone NAND flash cell injects electrons onto its floating gate via WKB Fowler-Nordheim tunneling.",
      prerequisites: "Course 19 Chapter 6 rectangular tunneling.",
    },
    prerequisiteBridge:
      "Generalizes constant-κ rectangular tunneling to ∫κ(x)dx over arbitrary sloped barriers, deriving triangular Fowler-Nordheim tunneling.",
    equationIds: ["QE-WKB-001"],
    labPredictionPrompt:
      "Compute the WKB triangular tunneling exponent and transmission T_WKB for Φ_B = 3.1 eV, oxide field E_ox = 8.0 MV/cm, and m* = 0.50 m_0.",
    references: ["Sze, S. M., & Ng, K. K., Physics of Semiconductor Devices, Wiley."],
    learningObjectives: [
      "State the WKB tunneling integral T_WKB ≈ exp(−2 ∫_{x1}^{x2} √[2m*(V(x) − E)]/ℏ dx).",
      "Identify classical turning points x_1, x_2 where V(x) = E.",
      "Derive the triangular-barrier Fowler-Nordheim exponent −4√(2m*) Φ_B^(3/2) / (3 ℏ q E_ox).",
      "Contrast Direct Tunneling (trapezoidal barrier at low V_ox) with Fowler-Nordheim Tunneling (triangular barrier at high V_ox).",
    ],
    foundationalConcepts: [
      "WKB integrates local κ(x) between classical turning points where V(x) = E.",
      "Triangular barrier width shrinks inversely with electric field: b_eff = Φ_B / (q E_ox).",
      "Fowler-Nordheim scaling: ln(J / E_ox²) vs. 1/E_ox forms a straight line!",
    ],
    detailedTheory: [
      {
        heading: "WKB Integral Across Arbitrary Barriers",
        body: "When potential V(x) varies smoothly compared to local wavelength, WKB approximates T(E) ≈ exp(−2 ∫_{x1}^{x2} κ(x) dx) between turning points V(x_1) = V(x_2) = E.",
        assumptions: "Slowly varying potential; thick barrier (T << 1).",
      },
      {
        heading: "Fowler-Nordheim Triangular Tunneling",
        body: "Under strong oxide field E_ox (q V_ox > Φ_B), the barrier becomes a triangle V(x) − E = Φ_B − q E_ox x from x = 0 to x_2 = Φ_B/(q E_ox). Integrating (Φ_B − q E_ox x)^(1/2) gives factor 2/3, yielding T_FN = exp[−4√(2m*) Φ_B^(3/2) / (3 ℏ q E_ox)].",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 7.1 — Direct trapezoidal tunneling vs. high-field triangular Fowler-Nordheim tunneling in MOS oxides.",
    },
    equations: [
      {
        label: "WKB Tunneling Integral & Fowler-Nordheim Exponent",
        latex: "T_{\\text{WKB}} \\approx \\exp\\!\\left(-2\\int_{x_1}^{x_2}\\frac{\\sqrt{2m^*(V(x)-E)}}{\\hbar}\\,dx\\right), \\qquad T_{\\text{FN}} = \\exp\\!\\left(-\\frac{4\\sqrt{2m^*}\\,\\Phi_B^{3/2}}{3\\,\\hbar\\,q\\,E_{\\text{ox}}}\\right)",
        variables: [
          { symbol: "Φ_B", meaning: "Barrier height at injection interface", unit: "J (or eV)" },
          { symbol: "E_ox", meaning: "Oxide electric field", unit: "V/m" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate Φ_B = 3.1 eV = 4.967 × 10⁻¹⁹ J and E_ox = 8.0 × 10⁸ V/m.",
      "Compute B = 4√(2m*) Φ_B^(3/2) / (3 ℏ q) and divide by E_ox.",
    ],
    workedExample: {
      title: "WKB Fowler-Nordheim Tunneling in a NAND Flash Oxide",
      given: "Si/SiO₂ barrier Φ_B = 3.1 eV (4.967 × 10⁻¹⁹ J), m* = 0.50 m_0 (4.555 × 10⁻³¹ kg), E_ox = 8.0 MV/cm (8.0 × 10⁸ V/m).",
      required: "Effective triangular barrier width x_2 and WKB transmission T_FN.",
      formulaLatex: "x_2 = \\frac{\\Phi_B}{q\\,E_{\\text{ox}}}, \\qquad T_{\\text{FN}} = \\exp\\!\\left(-\\frac{4\\sqrt{2m^*}\\,\\Phi_B^{3/2}}{3\\,\\hbar\\,q\\,E_{\\text{ox}}}\\right)",
      substitution: "x_2 = 3.1 V / (8.0×10⁸ V/m) = 3.88 nm; numerator = 4×(9.544×10⁻¹⁶)×(3.501×10⁻²⁸) = 1.336×10⁻⁴²",
      calculation: "Denominator = 3×(1.055×10⁻³⁴)×(1.602×10⁻¹⁹)×(8.0×10⁸) = 4.056×10⁻⁴⁴ ⇒ exponent = −32.95 ⇒ T_FN = 4.90 × 10⁻¹⁵",
      finalAnswer: "x_2 = 3.88 nm, T_FN ≈ 4.9 × 10⁻¹⁵",
      interpretation: "Raising E_ox slightly to 10 MV/cm drops the exponent from −33 to −26.4, boosting flash write current by ~700×!",
    },
    applications: [
      "3D NAND Flash floating-gate / charge-trap programming and erasing.",
      "Field-emission cold cathodes and Zener band-to-band tunneling.",
    ],
    commonMistakes: [
      "Forgetting the 2/3 geometric factor from integrating √(1 − x/x_2) over a triangle (using rectangular thickness x_2 overestimates attenuation!).",
      "Confusing Direct Tunneling (whole oxide thickness b) with Fowler-Nordheim (voltage-reduced triangular width x_2 < b).",
    ],
    summary: [
      "WKB integrates local decay κ(x) between turning points for sloped barriers.",
      "Fowler-Nordheim tunneling scales as exp(−B/E_ox), enabling electric-field switching in NAND flash.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-07-1",
        type: "conceptual",
        prompt: "When does MOS gate-oxide leakage transition from Direct Tunneling to Fowler-Nordheim Tunneling?",
        options: [
          "When applied oxide voltage q·V_ox exceeds the barrier height Φ_B, turning the trapezoidal barrier into a triangle",
          "When V_ox = 0 V",
          "When oxide thickness exceeds 100 nm",
          "When temperature drops to 4 K",
        ],
        correctIndex: 0,
        explanation: "Above q·V_ox > Φ_B, electrons emerge into the oxide conduction band before reaching the gate.",
        wrongReason: "Below Φ_B, electrons must tunnel all the way across the full physical oxide thickness.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-19-07-2",
        type: "numerical",
        prompt: "A Si/SiO₂ barrier has Φ_B = 3.2 eV under an electric field E_ox = 8.0 MV/cm (0.80 V/nm). What is the effective triangular tunneling distance x_2?",
        options: ["4.0 nm", "2.56 nm", "8.0 nm", "1.6 nm"],
        correctIndex: 0,
        explanation: "x_2 = 3.2 V / (0.80 V/nm) = 4.0 nm.",
        wrongReason: "Multiplying instead of dividing gives 2.56 nm.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-19-07-3",
        type: "conceptual",
        prompt: "What are the integration limits x_1 and x_2 in the WKB tunneling integral?",
        options: [
          "The classical turning points where potential energy V(x) equals particle energy E",
          "Always −∞ to +∞",
          "Always 0 to 1",
          "The locations where ψ(x) is infinite",
        ],
        correctIndex: 0,
        explanation: "The classically forbidden region lies strictly between the points where V(x) = E.",
        wrongReason: "Outside [x_1, x_2], E > V(x) and the wave oscillates without decay.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-19-07-4",
        type: "conceptual",
        prompt: "On a Fowler-Nordheim plot of ln(J / E_ox²) versus 1/E_ox, what shape should experimental data follow?",
        options: ["A straight line with negative slope −B", "A parabola", "A horizontal line", "A sine wave"],
        correctIndex: 0,
        explanation: "Since J_FN ∝ E_ox² exp(−B/E_ox), ln(J/E_ox²) is linear in 1/E_ox.",
        wrongReason: "Linearity on a 1/E_ox plot is the classic signature of Fowler-Nordheim tunneling.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-19-07-5",
        type: "application",
        prompt: "Why does NAND flash memory gradually wear out after ~10⁴–10⁵ program/erase cycles?",
        options: [
          "High-field (~10 MV/cm) Fowler-Nordheim tunneling electrons create oxide traps that shift V_th and cause leakage",
          "Silicon melts during every write",
          "The metal wordlines evaporate",
          "Planck's constant changes",
        ],
        correctIndex: 0,
        explanation: "Energetic tunneling carriers break Si-O bonds and generate interface/bulk oxide traps.",
        wrongReason: "Write pulses use low-microamp tunneling currents without melting silicon.",
        chapterRef: "Ch.7 Sec.7.2",
      },
    ],
    furtherExploration: "Continue to Chapter 8 for Density of States (DOS) across 3D, 2D, 1D, and 0D systems.",
  },
  {
    id: "ch-08-density-of-states-in-different-d",
    number: 8,
    title: "Density of States in Different Dimensions",
    readingMinutes: 16,
    badgeTitle: "LOW-DIMENSIONAL DOS ANALYST",
    introduction: {
      overview:
        "The Density of States g(E) counts how many quantum states per unit energy (and volume/area/length) exist at energy E—and its mathematical shape transforms dramatically as dimensionality drops from 3D to 2D, 1D, and 0D.",
      whyItMatters:
        "Quantum-well lasers outperform bulk lasers specifically because 2D confinement turns √E into a flat staircase that concentrates optical gain right at the band edge.",
      realWorldConnection:
        "Quantum-well lasers (2D step DOS), carbon-nanotube FETs (1D 1/√E van Hove singularities), and quantum-dot emitters (0D delta spikes) all exploit dimensional DOS shaping.",
      prerequisites: "Course 19 Chapter 4 quantum confinement.",
    },
    prerequisiteBridge:
      "Derives k-space counting across 3D (√E), 2D (constant staircase), 1D (1/√E), and 0D (Dirac delta) systems.",
    equationIds: ["QE-DOS-001"],
    labPredictionPrompt:
      "Calculate the constant 2D areal Density of States g_2D (cm⁻²·eV⁻¹) per subband in a GaAs quantum well (m* = 0.067 m_0).",
    references: ["Davies, J. H., The Physics of Low-Dimensional Semiconductors, Cambridge University Press."],
    learningObjectives: [
      "Derive k-space state counting and spin degeneracy (factor of 2) across 3D, 2D, and 1D.",
      "Compare energy scaling: g_3D ∝ √(E−E_c), g_2D = m*/(πℏ²) (constant step), g_1D ∝ 1/√(E−E_n), g_0D = Σ δ(E−E_n).",
      "Compute numerical 2D subband DOS g_2D = m*/(πℏ²) in cm⁻²·eV⁻¹.",
      "Explain why 1D van Hove singularities (1/√E) and 2D step edges enhance optical absorption and laser gain.",
    ],
    foundationalConcepts: [
      "3D Bulk: g_3D(E) ∝ √(E − E_c) vanishes right at the band edge!",
      "2D Quantum Well: g_2D = m*/(πℏ²) per subband is constant with energy, creating a sharp staircase.",
      "1D Nanowire: g_1D(E) ∝ 1/√(E − E_n) diverges at each subband edge (van Hove singularity).",
    ],
    detailedTheory: [
      {
        heading: "k-Space State Counting Across Dimensions",
        body: "With spin degeneracy g_s = 2, each k-space volume (2π)^d/L^d holds 2 states. Integrating over spherical (3D), circular (2D), or linear (1D) shells with E = ℏ²k²/(2m*) gives g_3D ∝ E^(1/2), g_2D = m*/(πℏ²) (energy-independent!), g_1D ∝ E^(−1/2), and g_0D = 2 δ(E − E_n).",
        assumptions: "Single isotropic parabolic band, spin degeneracy 2 (valley degeneracy g_v = 1).",
      },
      {
        heading: "Physical Impact on Lasers and Nanodevices",
        body: "Because g_3D(E_c) = 0, bulk semiconductors have few states right at the band edge. A 2D quantum well immediately provides full density m*/(πℏ²) at E = E_1, sharpening optical absorption and slashing laser threshold current.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 8.1 — Density of states g(E) progression from 3D (√E) → 2D (step) → 1D (1/√E) → 0D (delta peaks).",
    },
    equations: [
      {
        label: "2D Subband Density of States (including spin)",
        latex: "g_{2D}(E) = \\frac{m^*}{\\pi\\hbar^2}\\sum_{n} u(E - E_n)",
        variables: [
          { symbol: "g_2D", meaning: "Areal density of states per unit energy", unit: "m⁻²·J⁻¹ (or cm⁻²·eV⁻¹)" },
          { symbol: "u(E − E_n)", meaning: "Unit step turning on at each subband E_n", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute g_2D = m*/(πℏ²) in SI units (m⁻²·J⁻¹) for m* = 0.067 m_0.",
      "Multiply by 1.602×10⁻¹⁹ J/eV and 10⁻⁴ m²/cm² to convert to cm⁻²·eV⁻¹.",
    ],
    workedExample: {
      title: "2D Areal Density of States in a GaAs Quantum Well",
      given: "m* = 0.067 m_0 (6.103 × 10⁻³² kg), ℏ = 1.055 × 10⁻³⁴ J·s.",
      required: "Single-subband 2D density of states g_2D in cm⁻²·eV⁻¹.",
      formulaLatex: "g_{2D} = \\frac{m^*}{\\pi\\hbar^2}",
      substitution: "πℏ² = π × (1.055×10⁻³⁴)² = 3.497 × 10⁻⁶⁸ J²·s²",
      calculation: "g_2D = 6.103×10⁻³² / 3.497×10⁻⁶⁸ = 1.745×10³⁶ m⁻²·J⁻¹ × (1.602×10⁻¹⁹ × 10⁻⁴) = 2.796 × 10¹³ cm⁻²·eV⁻¹",
      finalAnswer: "g_2D = 2.80 × 10¹³ states/(cm²·eV) per subband",
      interpretation: "Even a modest 0.05 eV Fermi window fills ~1.4 × 10¹² cm⁻² sheet carriers in a single GaAs 2DEG subband!",
    },
    applications: [
      "Quantum-well laser diode gain optimization.",
      "Carbon-nanotube and nanowire 1D optical sensors.",
    ],
    commonMistakes: [
      "Forgetting valley degeneracy g_v in silicon (g_v = 2 for the lowest (100) Δ₂ subband, doubling g_2D).",
      "Assuming 2D DOS grows with energy inside a single subband (it is strictly flat until the next subband E_2 turns on).",
    ],
    summary: [
      "Dimensionality reshapes g(E): 3D (√E), 2D (staircase), 1D (1/√E spikes), and 0D (delta peaks).",
      "2D step-like DOS concentrates states at the subband edge, boosting optoelectronic gain.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-08-1",
        type: "conceptual",
        prompt: "Which dimensionality produces a flat, energy-independent staircase Density of States g(E)?",
        options: ["2D Quantum Well", "3D Bulk Crystal", "1D Quantum Wire", "0D Quantum Dot"],
        correctIndex: 0,
        explanation: "Each 2D subband contributes a constant g_2D = m*/(πℏ²) above its threshold E_n.",
        wrongReason: "3D scales as √E, 1D as 1/√E, and 0D as delta spikes.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-19-08-2",
        type: "conceptual",
        prompt: "In a 1D quantum wire, what happens to the Density of States g_1D(E) right as E approaches a subband edge E_n from above?",
        options: [
          "It exhibits a 1/√(E − E_n) van Hove singularity spike",
          "It drops linearly to zero",
          "It stays constant",
          "It becomes negative",
        ],
        correctIndex: 0,
        explanation: "Because dE/dk → 0 at the 1D subband minimum, g_1D ∝ 1/√(E − E_n) diverges sharply.",
        wrongReason: "Only 3D DOS goes to zero at the band edge.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-19-08-3",
        type: "numerical",
        prompt: "If effective mass m* doubles, how does the 2D single-subband density of states g_2D = m*/(πℏ²) change?",
        options: ["Doubles (2×)", "Halves (0.5×)", "Increases by √2×", "Unchanged"],
        correctIndex: 0,
        explanation: "g_2D is directly proportional to m*.",
        wrongReason: "3D DOS scales as (m*)^(3/2), whereas 2D DOS scales linearly with m*.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-19-08-4",
        type: "conceptual",
        prompt: "Why does g_3D(E) = 0 right at the conduction band edge E = E_c in bulk semiconductors?",
        options: [
          "The spherical k-shell surface area 4πk² shrinks to zero as k → 0",
          "Electrons are forbidden at E_c",
          "Spin degeneracy disappears",
          "Effective mass is zero",
        ],
        correctIndex: 0,
        explanation: "In 3D, states near k = 0 occupy vanishing k-space volume.",
        wrongReason: "2D and 1D do not vanish at the band edge.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-19-08-5",
        type: "application",
        prompt: "Why does a 2D quantum-well laser reach population inversion at much lower current than a bulk laser?",
        options: [
          "Finite step-like g_2D puts maximum states right at the lowest subband edge instead of wasting carriers across √E",
          "2D wells have zero bandgap",
          "2D wells eliminate cavity mirrors",
          "2D wells operate without forward bias",
        ],
        correctIndex: 0,
        explanation: "Concentrating states at the band edge reduces transparency carrier count.",
        wrongReason: "2D quantum-well lasers still require mirrors and forward injection.",
        chapterRef: "Ch.8 Sec.8.2",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for Landauer ballistic conductance G_0 = 2e²/h and nanoscale transport.",
  },
  {
    id: "ch-09-quantum-transport-and-nanoscale-",
    number: 9,
    title: "Quantum Transport and Nanoscale Devices",
    readingMinutes: 17,
    badgeTitle: "LANDAUER TRANSPORT ENGINEER",
    introduction: {
      overview:
        "In a ballistic 1D nanowire shorter than the scattering mean free path, Ohm's law R = ρL/A fails completely: conductance no longer shrinks with length, instead quantizing in integer steps of the universal conductance quantum G_0 = 2e²/h.",
      whyItMatters:
        "The Landauer formula G = (2e²/h) Σ T_i(E) reveals that even a zero-resistance ballistic wire still has a finite contact resistance of 12.9 kΩ per mode!",
      realWorldConnection:
        "Quantum point contacts (QPCs), carbon nanotube transistors, and 2 nm GAA nanosheets are all analyzed via Landauer ballistic transmission.",
      prerequisites: "Course 19 Chapters 6 and 8.",
    },
    prerequisiteBridge:
      "Derives the Landauer conductance formula G = (2e²/h) Σ T_i from 1D DOS × group velocity cancellation, yielding G_0 = 77.48 μS.",
    equationIds: ["QE-LAND-001"],
    labPredictionPrompt:
      "Compute the conductance (μS) and equivalent contact resistance (kΩ) of a ballistic nanowire supporting M = 3 spin-degenerate modes with average transmission T = 0.80.",
    references: ["Datta, S., Electronic Transport in Mesoscopic Systems, Cambridge University Press."],
    learningObjectives: [
      "Derive Landauer's cancellation: 1D DOS (∝ 1/v) × group velocity v = 2/h per mode.",
      "Compute the universal conductance quantum G_0 = 2e²/h = 77.48 μS (R_0 = 12.91 kΩ).",
      "Evaluate multi-mode ballistic conductance G = (2e²/h) Σ_{i=1}^M T_i.",
      "Explain why contact resistance 1/(M·G_0) sets a hard floor even in scatter-free ballistic channels.",
    ],
    foundationalConcepts: [
      "Conductance quantum G_0 = 2q²/h = 77.48 μS (resistance quantum R_0 = h/(2q²) = 12.906 kΩ).",
      "1D velocity-DOS cancellation makes each open ballistic channel carry identical current per volt!",
      "Ballistic resistance comes entirely from mode-mismatch reflections at source/drain contacts.",
    ],
    detailedTheory: [
      {
        heading: "1D Velocity-DOS Cancellation and Landauer Formula",
        body: "In a 1D ballistic wire between reservoirs at μ_S and μ_D = μ_S − qV, current per mode equals q ∫ g_1D(E) v(E) T(E) [f_S(E) − f_D(E)] dE. Because g_1D = 2/(h·v(E)) (including spin), velocity v(E) cancels identically! At low bias, each perfectly transmitting mode (T_i = 1) contributes exactly G_0 = 2q²/h = 77.48 μS.",
        assumptions: "Phase-coherent elastic transport between reflectionless thermal reservoirs.",
      },
      {
        heading: "Quantized Conductance Plateaus and Contact Resistance",
        body: "Widening a Quantum Point Contact (QPC) gate voltage opens discrete transverse subbands one by one, producing staircase conductance steps of 2e²/h. Even with zero channel scattering (T = 1), a single-mode wire has resistance h/(2e²) = 12.9 kΩ—requiring many parallel modes M for milliamp drive current.",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 9.1 — Landauer ballistic channel between μ_S and μ_D showing staircase conductance plateaus in multiples of G_0.",
    },
    equations: [
      {
        label: "Landauer Ballistic Conductance Formula",
        latex: "G = \\frac{2 q^2}{h}\\sum_{i=1}^{M} T_i = G_0 \\sum_{i=1}^{M} T_i, \\qquad G_0 = \\frac{2q^2}{h} \\approx 77.48\\;\\mu\\text{S}\\;\\left(R_0 \\approx 12.91\\;\\text{k}\\Omega\\right)",
        variables: [
          { symbol: "G_0", meaning: "Spin-degenerate conductance quantum", unit: "S (77.48 μS)" },
          { symbol: "M", meaning: "Number of occupied subband modes", unit: "count" },
          { symbol: "T_i", meaning: "Transmission probability of mode i", unit: "dimensionless (0 to 1)" },
        ],
      },
    ],
    derivationSteps: [
      "Multiply M = 3 modes × T = 0.80 = 2.40 effective transmitting modes.",
      "Compute G = 2.40 × 77.48 μS = 186.0 μS and R = 1 / G.",
    ],
    workedExample: {
      title: "Ballistic Conductance and Resistance of a 3-Mode Nanowire",
      given: "M = 3 spin-degenerate modes, average transmission T = 0.80, G_0 = 77.48 μS.",
      required: "Total conductance G (μS) and resistance R (kΩ).",
      formulaLatex: "G = G_0 \\cdot M \\cdot T, \\qquad R = \\frac{1}{G}",
      substitution: "G = 77.48 μS × 3 × 0.80",
      calculation: "G = 185.95 μS; R = 1 / (185.95×10⁻⁶) = 5.38 kΩ",
      finalAnswer: "G = 186.0 μS; R = 5.38 kΩ",
      interpretation: "A 3-mode ballistic nanowire carries ~186 μA per volt, bounded by quantum contact resistance.",
    },
    applications: [
      "Quantum Point Contacts (QPCs) exhibiting quantized 2e²/h conductance steps.",
      "Ballistic upper-bound benchmarking of 2 nm GAA nanosheet FETs.",
    ],
    commonMistakes: [
      "Expecting zero resistance (R = 0 Ω) in a scatter-free ballistic wire (quantum contact resistance R_0/M always remains!).",
      "Forgetting the spin factor of 2 in G_0 = 2e²/h (use e²/h only for spin-polarized/Hall edge states).",
    ],
    summary: [
      "Landauer conductance quantizes in steps of G_0 = 2e²/h = 77.48 μS per open ballistic mode.",
      "Even scatter-free channels face fundamental quantum contact resistance 12.91 kΩ / M.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-09-1",
        type: "numerical",
        prompt: "What is the approximate resistance of a single spin-degenerate, 100%-transmitting (T = 1) ballistic 1D channel?",
        options: ["12.9 kΩ", "0 Ω", "50 Ω", "1.0 MΩ"],
        correctIndex: 0,
        explanation: "R_0 = h / (2e²) = 1 / 77.48 μS ≈ 12.91 kΩ.",
        wrongReason: "Quantum contact resistance prevents R = 0 Ω even without scattering.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-19-09-2",
        type: "conceptual",
        prompt: "Why does the electron group velocity v(E) cancel out of the Landauer 1D ballistic current integral?",
        options: [
          "1D Density of States scales as 1/v(E), canceling the v(E) factor in current flux",
          "Velocity is always zero",
          "Electrons travel at the speed of light",
          "Effective mass is infinite",
        ],
        correctIndex: 0,
        explanation: "g_1D(E) · v(E) = [2/(h·v)] · v = 2/h identically for every 1D subband.",
        wrongReason: "Velocity varies with energy, but its product with 1D DOS is universal.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-19-09-3",
        type: "numerical",
        prompt: "A Quantum Point Contact has 2 open spin-degenerate modes with T_1 = 1.0 and T_2 = 0.5. What is its conductance in units of G_0?",
        options: ["1.5 G_0", "2.0 G_0", "0.5 G_0", "3.0 G_0"],
        correctIndex: 0,
        explanation: "G = G_0 (1.0 + 0.5) = 1.5 G_0.",
        wrongReason: "Summing transmissions gives 1.5, not 2.0.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-19-09-4",
        type: "conceptual",
        prompt: "Where is electrical power dissipated (Joule heating) when current flows through a purely elastic, scatter-free ballistic wire?",
        options: [
          "Inside the macroscopic source and drain contact reservoirs where carriers thermalize, not inside the wire",
          "Uniformly along the wire center",
          "Only at the gate dielectric",
          "Nowhere; power is zero",
        ],
        correctIndex: 0,
        explanation: "Without inelastic scattering in the wire, hot electrons dump excess energy into the drain reservoir.",
        wrongReason: "I²R power is still nonzero because R_contact = 12.9 kΩ/M.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-19-09-5",
        type: "application",
        prompt: "How do nanoscale FETs deliver milliamp drive currents if a single 1D mode is capped at 77.48 μS?",
        options: [
          "By packing dozens of parallel transverse modes (wide channel or stacked nanosheets) in parallel",
          "By doubling Planck's constant",
          "By removing the drain contact",
          "By cooling to 0 K",
        ],
        correctIndex: 0,
        explanation: "Parallel modes M add directly: G = M · G_0.",
        wrongReason: "Cooling does not increase G_0.",
        chapterRef: "Ch.9 Sec.9.2",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for Resonant Tunneling Diodes (RTDs), Tunnel FETs, and Single-Electron Transistors.",
  },
  {
    id: "ch-10-quantum-electronic-device-applic",
    number: 10,
    title: "Quantum Electronic Device Applications",
    readingMinutes: 17,
    badgeTitle: "QUANTUM DEVICE ARCHITECT",
    introduction: {
      overview:
        "Engineering quantum interference, band-to-band tunneling, and single-electron Coulomb blockade creates devices impossible in classical physics—achieving terahertz oscillation, sub-60 mV/dec steep switching, and single-charge counting.",
      whyItMatters:
        "Conventional MOSFETs hit a fundamental 60 mV/decade Boltzmann thermal subthreshold ceiling at 300 K; Tunnel FETs (TFETs) bypass it via quantum bandpass filtering.",
      realWorldConnection:
        "Resonant Tunneling Diodes (RTDs) oscillate past 1 THz, Tunnel FETs target ultra-low-V_dd IoT logic, and Coulomb-blockade dots serve as spin qubits.",
      prerequisites: "Course 19 Chapters 6 and 9.",
    },
    prerequisiteBridge:
      "Applies barrier tunneling and quantized well levels to Resonant Tunneling Diodes (NDR), Steep-Slope TFETs, and Coulomb Blockade e²/(2C_Σ).",
    equationIds: ["QE-DEV-001"],
    labPredictionPrompt:
      "Compute the Coulomb blockade charging energy E_C = e²/(2 C_Σ) (in meV) and maximum operating temperature (E_C > 10 k_B T) for a nanoscale island with total capacitance C_Σ = 0.80 aF.",
    references: ["Sze, S. M., & Ng, K. K., Physics of Semiconductor Devices, Wiley."],
    learningObjectives: [
      "Explain Negative Differential Resistance (NDR) in a double-barrier Resonant Tunneling Diode (RTD).",
      "Explain how band-to-band Tunnel FETs (TFETs) achieve subthreshold swing SS < 60 mV/dec by filtering the Boltzmann tail.",
      "Calculate Single-Electron Transistor (SET) Coulomb charging energy E_C = e² / (2 C_Σ).",
      "Determine temperature limits for Coulomb blockade (E_C >> k_B T).",
    ],
    foundationalConcepts: [
      "RTD: double barrier creates a resonant well state E_1; when emitter Fermi sea aligns with E_1, T → 1, then drops sharply above resonance (NDR!).",
      "TFET: gated p-i-n band-to-band tunneling cuts off the high-energy thermal tail, breaking the 60 mV/dec limit.",
      "Coulomb blockade: adding 1 electron to an island of capacitance C_Σ costs E_C = q²/(2C_Σ), requiring attofarad dots for room-temp operation.",
    ],
    detailedTheory: [
      {
        heading: "Resonant Tunneling Diodes (RTDs) and Steep-Slope TFETs",
        body: "Sandwiching a quantum well between two thin barriers forms a Fabry-Pérot electron resonator. Biasing emitter states into alignment with E_1 spikes current; pushing E_1 below the emitter band edge cuts transmission off, producing Negative Differential Resistance (NDR) for >1 THz oscillators. Similarly, TFETs use a gate to align source valence and channel conduction bands, filtering out high-energy thermal electrons to achieve SS < 60 mV/dec.",
        assumptions: "Coherent double-barrier resonance; negligible thermal smearing for ideal NDR.",
      },
      {
        heading: "Single-Electron Transistors and Coulomb Blockade",
        body: "For a tiny metallic/semiconductor island of total capacitance C_Σ, adding a single electron raises electrostatic energy by E_C = q²/(2C_Σ). Unless gate voltage compensates or thermal energy k_B T exceeds E_C, current is blocked ('Coulomb blockade'). Observing blockade at 300 K (k_B T = 25.9 meV) requires E_C > 250 meV ⇒ C_Σ < 0.3 aF (~1 nm dot!).",
      },
    ],
    diagram: {
      kind: "quantum-well",
      caption: "Figure 10.1 — Double-barrier Resonant Tunneling Diode (RTD) band alignment and NDR I-V peak-to-valley curve.",
    },
    equations: [
      {
        label: "Single-Electron Coulomb Charging Energy",
        latex: "E_C = \\frac{q^2}{2\\,C_\\Sigma}, \\qquad E_C \\gg k_B T\\;\\text{(for clear Coulomb blockade)}",
        variables: [
          { symbol: "q", meaning: "Elementary charge (1.602 × 10⁻¹⁹)", unit: "C" },
          { symbol: "C_Σ", meaning: "Total island capacitance (C_S + C_D + C_G)", unit: "F" },
          { symbol: "E_C", meaning: "Single-electron charging energy", unit: "J or eV" },
        ],
      },
    ],
    derivationSteps: [
      "Compute E_C = (1.602×10⁻¹⁹)² / (2 × 0.80×10⁻¹⁸ F) in Joules, then divide by q for eV.",
      "Require E_C ≥ 10 k_B T to solve maximum operating temperature T_max.",
    ],
    workedExample: {
      title: "Coulomb Blockade Charging Energy of a 0.8 aF Quantum Dot",
      given: "Total island capacitance C_Σ = 0.80 aF = 0.80 × 10⁻¹⁸ F, k_B = 8.617 × 10⁻⁵ eV/K.",
      required: "Charging energy E_C (meV) and maximum operating temperature T_max (for E_C ≥ 10 k_B T).",
      formulaLatex: "E_C(\\text{eV}) = \\frac{q}{2\\,C_\\Sigma}",
      substitution: "E_C = 1.602×10⁻¹⁹ / (2 × 0.80×10⁻¹⁸) = 0.1001 eV = 100.1 meV",
      calculation: "T_max = E_C / (10 k_B) = 0.1001 / (10 × 8.617×10⁻⁵) = 116.2 K",
      finalAnswer: "E_C = 100.1 meV; T_max ≈ 116 K (requires cryogenic operation)",
      interpretation: "Even a tiny 0.8 aF island melts out of Coulomb blockade above ~116 K; room-temperature SETs demand sub-0.3 aF molecular/atomic dots.",
    },
    applications: [
      "Terahertz RTD wireless transmitters (6G sub-THz research).",
      "Spin-qubit quantum dot readout via Single-Electron Transistors.",
    ],
    commonMistakes: [
      "Using q²/C_Σ without the factor of 2 in E_C = q²/(2C_Σ) (though ΔV_gap = q/C_Σ).",
      "Expecting micrometre-scale MOSFETs to show Coulomb blockade at 300 K.",
    ],
    summary: [
      "Double-barrier RTDs exploit resonant alignment for THz Negative Differential Resistance.",
      "TFETs beat the 60 mV/dec Boltzmann limit, while SETs require attofarad capacitances for Coulomb blockade.",
    ],
    knowledgeCheck: [
      {
        id: "q-19-10-1",
        type: "conceptual",
        prompt: "What causes the Negative Differential Resistance (NDR) drop in a Resonant Tunneling Diode's I-V curve?",
        options: [
          "Increasing bias pushes the quantum-well resonant level E_1 below the emitter conduction band edge, turning off resonant transmission",
          "The diode overheats and melts",
          "Gate oxide breaks down",
          "Electron effective mass becomes negative",
        ],
        correctIndex: 0,
        explanation: "Once E_1 drops below the occupied emitter band, electrons no longer have a resonant state to tunnel through.",
        wrongReason: "NDR is a purely quantum-interference alignment effect.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-19-10-2",
        type: "conceptual",
        prompt: "How can a Tunnel FET (TFET) achieve subthreshold swing steeper than the 60 mV/dec room-temperature MOSFET limit?",
        options: [
          "Band-to-band tunneling acts as a quantum energy bandpass filter that cuts off the high-energy Boltzmann thermal tail",
          "TFETs operate at 1000 K",
          "TFETs have zero gate capacitance",
          "TFETs use superconducting aluminum",
        ],
        correctIndex: 0,
        explanation: "Thermionic injection over a barrier is capped at 60 mV/dec, whereas tunneling through a bandgap filters out thermal tails.",
        wrongReason: "Lower V_dd switching comes from band-edge tunneling, not superconductivity.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-19-10-3",
        type: "numerical",
        prompt: "A Single-Electron Transistor island has total capacitance C_Σ = 1.60 aF (1.60 × 10⁻¹⁸ F). What is its charging energy E_C = q/(2 C_Σ) in meV?",
        options: ["50.1 meV", "100.1 meV", "25.0 meV", "5.0 meV"],
        correctIndex: 0,
        explanation: "E_C = 1.602×10⁻¹⁹ / (2 × 1.60×10⁻¹⁸) = 0.0501 eV = 50.1 meV.",
        wrongReason: "Omitting the factor of 2 gives 100.1 meV.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-19-10-4",
        type: "conceptual",
        prompt: "Why must Single-Electron Transistors operate at cryogenic temperatures unless the island is ~1 nm in size?",
        options: [
          "If thermal energy k_B T approaches or exceeds E_C = q²/(2C_Σ), thermal fluctuations wash out Coulomb blockade",
          "Aluminum melts at room temperature",
          "Tunneling stops at 300 K",
          "Capacitance becomes infinite at 300 K",
        ],
        correctIndex: 0,
        explanation: "Clear single-electron blockade requires E_C >> k_B T (~25.9 meV at 300 K).",
        wrongReason: "Tunneling still happens at 300 K, but discrete charge steps blur out thermally.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-19-10-5",
        type: "application",
        prompt: "Which property makes Resonant Tunneling Diodes attractive for sub-terahertz (0.3–1.5 THz) oscillators?",
        options: [
          "Picosecond-scale coherent tunneling transit times combined with Negative Differential Resistance",
          "High 100 V breakdown voltage",
          "Large 100 μF junction capacitance",
          "Zero DC bias requirement",
        ],
        correctIndex: 0,
        explanation: "Ultra-fast tunneling and NDR enable compact solid-state THz oscillation.",
        wrongReason: "RTDs operate at low ~1 V bias with femtofarad capacitance.",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-19: Quantum Electronics to explore potential wells, WKB barrier tunneling, and density of states.",
  },
];
