import { ChapterContent } from "@/types/learning";

export const MEMS_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-mems-and-microsy",
    number: 1,
    title: "Introduction to MEMS and Microsystems",
    readingMinutes: 15,
    badgeTitle: "MICROSYSTEMS SCALING ANALYST",
    introduction: {
      overview:
        "Micro-Electro-Mechanical Systems (MEMS) integrate micrometre-scale movable silicon beams, membranes, and proof masses with CMOS readout ASICs.",
      whyItMatters:
        "Shrinking dimensions by 1000× inverts physical force hierarchies: gravity (∝ L³) becomes negligible while electrostatic, capillary, and surface forces (∝ L¹–L²) dominate.",
      realWorldConnection:
        "Smartphone 6-axis IMUs, digital micromirror projectors, and automotive airbag crash sensors all depend on microscale scaling laws.",
      prerequisites: "Course 01 semiconductor manufacturing overview.",
    },
    prerequisiteBridge:
      "Extends Course 01 planar IC fabrication into 3D mechanical micro-transducers, establishing L^n isometric scaling laws across domains.",
    equationIds: ["MEMS-SCAL-001"],
    labPredictionPrompt:
      "Compare mass, electrostatic force (constant E-field), and force-to-weight acceleration ratio when scaling a parallel-plate actuator down by 100×.",
    references: [
      "Senturia, S. D., Microsystem Design, Springer.",
      "Liu, C., Foundations of MEMS, Pearson.",
    ],
    learningObjectives: [
      "Classify MEMS transducers across mechanical, electrostatic, thermal, optical, and fluidic energy domains.",
      "Apply isometric scaling laws (L^n) to compare inertial, electrostatic, and thermal-diffusion behavior.",
      "Explain why surface tension and electrostatics overpower gravity below 1 mm.",
      "Contrast monolithic CMOS-MEMS integration against two-chip System-in-Package (SiP) assembly.",
    ],
    foundationalConcepts: [
      "Surface-to-volume ratio A/V ∝ L⁻¹: 10 μm silicon has 1000× higher surface-to-volume ratio than a 10 mm part.",
      "Thermal time constant τ_th ∝ L²: micro-heaters heat and cool in microseconds.",
      "Parasitic capacitance control: femtofarad MEMS signals require co-packaging beside low-noise CMOS ASICs.",
    ],
    detailedTheory: [
      {
        heading: "Isometric Scaling Laws in Microsystems",
        body: "Under uniform scale factor s < 1, volume and weight scale as s³, surface area scales as s², and electrostatic force at constant electric field E = V/g scales as s². Hence electrostatic force-to-weight ratio rises by s⁻¹ (100× stronger per 100× shrink), whereas electromagnetic coil force scales poorly (∝ s⁴ at fixed current density).",
        assumptions: "Isometric scaling with constant material properties and constant electric field.",
      },
      {
        heading: "Multi-Domain Transduction and ASIC Co-Packaging",
        body: "MEMS sensors convert acceleration, pressure, or angular rate into femtofarad ΔC or milliohm ΔR shifts. Because bond-pad parasitics (~1 pF) dwarf sense capacitors (~20 fF), placing the CMOS ASIC immediately adjacent (SiP) or monolithically above CMOS preserves SNR.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 1.1 — Microscale transducer scaling and MEMS-to-CMOS capacitive readout interface.",
    },
    equations: [
      {
        label: "Surface-to-Volume & Thermal Time-Constant Scaling",
        latex: "\\frac{A}{V} \\propto L^{-1}, \\qquad \\tau_{\\text{th}} \\approx \\frac{\\rho c_p L^2}{k_{\\text{th}}} \\propto L^2",
        variables: [
          { symbol: "L", meaning: "Characteristic geometric length scale", unit: "m" },
          { symbol: "τ_th", meaning: "Thermal diffusion time constant", unit: "s" },
          { symbol: "ρ, c_p, k_th", meaning: "Density, specific heat, thermal conductivity", unit: "kg/m³, J/(kg·K), W/(m·K)" },
        ],
      },
    ],
    derivationSteps: [
      "Scale mass and weight by s³ = (10⁻²)³ = 10⁻⁶.",
      "Scale electrostatic force F_e = ½ε_0 A E² at constant E by area ratio s² = 10⁻⁴.",
      "Divide F_e / (mg) ratio to find s² / s³ = s⁻¹ = 100×.",
    ],
    workedExample: {
      title: "Inertial vs. Electrostatic Force Under 100× Miniaturization",
      given: "Isometric scale factor s = 10⁻² (10 mm → 100 μm) at constant electric field E.",
      required: "Scaling ratios for weight, electrostatic force, and force-to-weight ratio.",
      formulaLatex: "\\frac{F_e}{mg} \\propto \\frac{s^2}{s^3} = s^{-1}",
      substitution: "m_1/m_0 = (10⁻²)³ = 10⁻⁶; F_{e,1}/F_{e,0} = (10⁻²)² = 10⁻⁴",
      calculation: "(F_e/mg)_1 / (F_e/mg)_0 = 10⁻⁴ / 10⁻⁶ = 100×",
      finalAnswer: "Weight 10⁻⁶×, electrostatic force 10⁻⁴×, force-to-weight ratio +100×",
      interpretation: "Electrostatic actuation easily generates tens to hundreds of g's at microscales despite being weak at macroscales.",
    },
    applications: [
      "Smartphone 6-axis Inertial Measurement Units (IMUs).",
      "Digital Micromirror Devices (DMD) with millions of tilted aluminum mirrors.",
    ],
    commonMistakes: [
      "Assuming Paschen air breakdown scales linearly down to sub-5 μm gaps (mean-free-path effects actually raise breakdown field).",
      "Expecting micro-coils to match macroscale electromagnetic motor torque density.",
    ],
    summary: [
      "Isometric scaling flips force hierarchies so surface, viscous, and electrostatic forces dominate gravity.",
      "Co-packaged CMOS ASICs prevent picofarad pad parasitics from swamping femtofarad MEMS signals.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-01-1",
        type: "numerical",
        prompt: "If a MEMS micro-heater's characteristic dimension L is reduced by 5×, by what factor does its thermal time constant τ_th decrease?",
        options: ["25× faster", "5× faster", "125× faster", "Unchanged"],
        correctIndex: 0,
        explanation: "τ_th ∝ L², so reducing L by 5× cuts τ_th by 5² = 25×.",
        wrongReason: "Thermal diffusion scales quadratically, not linearly, with length.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-15-01-2",
        type: "conceptual",
        prompt: "Why do stiction forces pose a severe failure risk during wet release of MEMS microstructures?",
        options: [
          "Capillary and van der Waals forces scale as L¹–L² and overpower elastic restoring forces at micrometre gaps",
          "Gravity pulls the beam permanently to the substrate",
          "Silicon becomes liquid after HF etching",
          "Magnetic attraction welds polysilicon to oxide",
        ],
        correctIndex: 0,
        explanation: "Surface-area and perimeter forces dominate over bulk elastic stiffness when beams dry from liquid.",
        wrongReason: "Gravity (∝ L³) is negligible at micrometre scales.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-15-01-3",
        type: "conceptual",
        prompt: "Under isometric scaling by s < 1 at constant electric field E, how does electrostatic force F_e = ½ε_0 A E² scale?",
        options: ["s²", "s³", "s¹", "s⁴"],
        correctIndex: 0,
        explanation: "Area A scales as s² while E is held constant.",
        wrongReason: "s³ applies to volume/mass, not area.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-15-01-4",
        type: "conceptual",
        prompt: "Why is a MEMS capacitive sensor placed immediately next to (or monolithically above) its CMOS readout ASIC?",
        options: [
          "To prevent millimeter-long bond-wire parasitic capacitance from swamping femtofarad sense signals",
          "To increase the proof mass weight",
          "To allow high-voltage 220 V operation",
          "To eliminate silicon crystal orientation effects",
        ],
        correctIndex: 0,
        explanation: "Long traces add picofarads of stray capacitance that attenuate capacitive voltage division.",
        wrongReason: "Co-packaging minimizes parasitics rather than adding mass or voltage.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-15-01-5",
        type: "application",
        prompt: "Which actuation principle is generally LEAST efficient when scaled down to 10 μm dimensions?",
        options: ["Electromagnetic coil actuation", "Electrostatic comb drive", "Piezoelectric thin-film actuation", "Electrothermal bimorph actuation"],
        correctIndex: 0,
        explanation: "Magnetic force from micro-coils scales unfavorably (∝ L⁴ at fixed current density) compared to electrostatics.",
        wrongReason: "Electrostatic, piezo, and thermal actuators all thrive at microscales.",
        chapterRef: "Ch.1 Sec.1.1",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for Bosch DRIE etching, residual film stress, and stiction-free release.",
  },
  {
    id: "ch-02-microfabrication-technologies",
    number: 2,
    title: "Microfabrication Technologies",
    readingMinutes: 16,
    badgeTitle: "DRIE & RELEASE ENGINEER",
    introduction: {
      overview:
        "MEMS extends CMOS fabrication with thick structural films, high-aspect-ratio Deep Reactive Ion Etching (Bosch DRIE), residual stress annealing, and meniscus-free sacrificial release.",
      whyItMatters:
        "Compressive film stress buckles released bridges, while liquid meniscus capillary forces weld compliant beams to the substrate unless vapor-HF or supercritical CO₂ drying is used.",
      realWorldConnection:
        "SOI gyroscopes rely on 50 μm vertical Bosch trenches, while microfluidic molds use thick UV-patterned SU-8 epoxy.",
      prerequisites: "Course 01 Chapters 5 and 7 (deposition and etching).",
    },
    prerequisiteBridge:
      "Builds on Course 01 plasma etching and CVD to introduce cyclic SF₆/C₄F₈ Bosch DRIE, Euler buckling limits, and supercritical release.",
    equationIds: ["MEMS-FAB-001"],
    labPredictionPrompt:
      "Calculate the maximum unbuckled length L_max of a 2.0 μm-thick LPCVD polysilicon microbridge (E = 160 GPa) under 40 MPa compressive residual stress.",
    references: ["Madou, M. J., Fundamentals of Microfabrication and Nanotechnology, CRC Press."],
    learningObjectives: [
      "Explain the cyclic Bosch DRIE process (SF₆ etch + C₄F₈ passivation) and sidewall scalloping.",
      "Contrast thick SU-8 epoxy resists with thin positive CMOS photoresists.",
      "Calculate Euler critical buckling length from compressive residual stress σ_res.",
      "Explain why vapor-HF and supercritical CO₂ drying eliminate capillary release stiction.",
    ],
    foundationalConcepts: [
      "Bosch DRIE: alternates isotropic SF₆ etch with C₄F₈ fluoropolymer sidewall passivation for >30:1 aspect ratio.",
      "Residual stress: uniform compression causes Euler buckling above σ_crit = π²Et²/(3L²); vertical gradients curl cantilevers.",
      "Stiction-free release: supercritical CO₂ bypasses the liquid-vapor meniscus phase boundary.",
    ],
    detailedTheory: [
      {
        heading: "Bosch Deep Reactive Ion Etching (DRIE)",
        body: "Time-multiplexed DRIE alternates a few seconds of SF₆ silicon etching with C₄F₈ polymer deposition. Directional ions clear polymer only from the horizontal trench bottom, protecting sidewalls and achieving vertical 50–500 μm trenches with sub-100 nm scallops.",
        assumptions: "Controlled wafer temperature and platen bias.",
      },
      {
        heading: "Residual Stress Control and Sacrificial Release",
        body: "High-temperature N₂ annealing (~1000 °C) relaxes compressive polysilicon stress. During sacrificial oxide removal, vapor-phase HF or supercritical CO₂ drying avoids liquid water menisci that otherwise pull compliant beams into permanent stiction.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 2.1 — Cyclic Bosch DRIE trench profile and supercritical release eliminating capillary pull-down.",
    },
    equations: [
      {
        label: "Euler Critical Buckling Stress (Clamped-Clamped Beam)",
        latex: "\\sigma_{\\text{crit}} = \\frac{\\pi^2 E t^2}{3 L^2}",
        variables: [
          { symbol: "E", meaning: "Young's modulus", unit: "Pa" },
          { symbol: "t, L", meaning: "Beam thickness and length", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Set σ_crit = σ_res to isolate L_max = t·√[π²E/(3σ_res)].",
      "Substitute E = 160 GPa, t = 2.0 μm, σ_res = 40 MPa.",
      "Evaluate √13,159 = 114.71 and multiply by 2.0 μm.",
    ],
    workedExample: {
      title: "Maximum Unbuckled Length of a Polysilicon Microbridge",
      given: "t = 2.0 μm, E = 160 GPa, compressive residual stress σ_res = 40 MPa.",
      required: "Critical length L_max above which the doubly clamped bridge buckles.",
      formulaLatex: "L_{\\max} = t\\sqrt{\\frac{\\pi^2 E}{3\\,\\sigma_{\\text{res}}}}",
      substitution: "π²(160×10⁹) / (3×40×10⁶) = 1.579×10¹² / 1.2×10⁸ = 13,159",
      calculation: "L_max = 2.0 μm × √13,159 = 2.0 × 114.71 = 229.4 μm",
      finalAnswer: "L_max = 229.4 μm",
      interpretation: "Longer bridges buckle out-of-plane unless stress is annealed tensile/zero or folded flexures are used.",
    },
    applications: [
      "Bosch-etched 50 μm SOI inertial gyroscopes.",
      "Thick SU-8 epoxy molds for PDMS microfluidic lab-on-chip devices.",
    ],
    commonMistakes: [
      "Confusing tensile stress (stretches beams taut) with compressive stress (causes buckling).",
      "Over-lengthening SF₆ pulses, which deepens sidewall scallops.",
    ],
    summary: [
      "Bosch DRIE achieves vertical high-aspect-ratio silicon sidewalls via alternating SF₆/C₄F₈ cycles.",
      "Residual stress annealing and meniscus-free drying prevent buckling and release stiction.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-02-1",
        type: "conceptual",
        prompt: "In the Bosch DRIE process, what is the specific role of the C₄F₈ plasma step?",
        options: [
          "To deposit a fluoropolymer passivation layer that protects trench sidewalls during the next SF₆ etch",
          "To isotropically etch silicon dioxide",
          "To anneal residual stress in polysilicon",
          "To dope the silicon sidewalls p-type",
        ],
        correctIndex: 0,
        explanation: "Alternating C₄F₈ passivation and directional SF₆ etching creates vertical high-aspect-ratio trenches.",
        wrongReason: "C₄F₈ deposits protective polymer rather than etching oxide or doping.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-15-02-2",
        type: "numerical",
        prompt: "If a doubly clamped beam's thickness t is doubled while E and compressive stress σ_res stay constant, how does L_max change?",
        options: ["Doubles (2×)", "Quadruples (4×)", "Halves (0.5×)", "Unchanged"],
        correctIndex: 0,
        explanation: "L_max ∝ t, so doubling t doubles L_max.",
        wrongReason: "Buckling stress scales as (t/L)², so L_max is linear in t.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-15-02-3",
        type: "conceptual",
        prompt: "Why does supercritical CO₂ drying eliminate release stiction?",
        options: [
          "It transitions past the critical point without forming a liquid-vapor meniscus",
          "It freezes water into ice before sublimation",
          "It coats the silicon with hydrophobic gold",
          "It increases beam stiffness by 100×",
        ],
        correctIndex: 0,
        explanation: "Zero meniscus means zero capillary pull-down force.",
        wrongReason: "Freeze-drying is sublimation, whereas supercritical CO₂ avoids the phase boundary altogether.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-15-02-4",
        type: "conceptual",
        prompt: "Which type of uniform residual stress causes a doubly clamped microbridge to buckle?",
        options: ["Compressive stress", "Tensile stress", "Zero stress", "Hydrostatic pressure alone"],
        correctIndex: 0,
        explanation: "Compressive stress tries to expand the constrained beam, forcing Euler buckling.",
        wrongReason: "Tensile stress pulls the bridge taut.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-15-02-5",
        type: "application",
        prompt: "What geometric symptom indicates a vertical stress gradient (compressive bottom, tensile top) across a released cantilever?",
        options: [
          "The free tip curls upward out of the wafer plane",
          "The anchor detaches from the substrate",
          "The sidewalls develop Bosch scallops",
          "The cantilever shrinks laterally only",
        ],
        correctIndex: 0,
        explanation: "Through-thickness stress gradients create an internal bending moment that curls free cantilevers.",
        wrongReason: "Bosch scallops come from DRIE cycles, not film stress gradients.",
        chapterRef: "Ch.2 Sec.2.2",
      },
    ],
    furtherExploration: "Continue to Chapter 3 to compare KOH bulk micromachining, surface polysilicon, and SOI-MEMS.",
  },
  {
    id: "ch-03-bulk-and-surface-micromachinin",
    number: 3,
    title: "Bulk and Surface Micromachining",
    readingMinutes: 16,
    badgeTitle: "MICROMACHINING ARCHITECT",
    introduction: {
      overview:
        "MEMS structures are built by bulk micromachining (carving into single-crystal wafers), surface micromachining (stacking thin structural/sacrificial films), or SOI-MEMS (combining single-crystal quality with buried-oxide release).",
      whyItMatters:
        "Crystal-plane selectivity in KOH/TMAH creates exact 54.74° {111} sidewalls on (100) wafers, consuming substantial backside area compared to vertical DRIE.",
      realWorldConnection:
        "Automotive manifold pressure sensors use bulk-etched (100) diaphragms, while commercial gyroscopes favor 20–50 μm SOI device layers.",
      prerequisites: "Course 01 Chapter 2 crystal planes and Course 15 Chapter 2.",
    },
    prerequisiteBridge:
      "Applies Course 01 Miller indices ({100} vs. {111}) to derive anisotropic KOH etch cavity geometry and contrasts surface vs. SOI-MEMS.",
    equationIds: ["MEMS-MIC-001"],
    labPredictionPrompt:
      "Size the backside KOH mask opening W_m for a 400 μm square, 20 μm-thick pressure diaphragm on a 525 μm (100) silicon wafer.",
    references: ["Senturia, S. D., Microsystem Design, Springer."],
    learningObjectives: [
      "Calculate the 54.74° sidewall angle and bottom cavity width W_b = W_m − √2·h in (100) silicon KOH etching.",
      "Compare bulk, surface, and SOI micromachining across mass, stress, and CMOS compatibility.",
      "Explain why {111} planes act as natural etch stops in alkaline etchants.",
      "Explain why etch-release holes are perforated across wide surface-micromachined plates.",
    ],
    foundationalConcepts: [
      "Anisotropic KOH/TMAH: etches {100} 50–400× faster than {111}, forming 54.74° sidewalls.",
      "Surface micromachining: 1–3 μm LPCVD polysilicon over sacrificial oxide with ~25 μm-spaced release holes.",
      "SOI-MEMS: 10–100 μm single-crystal silicon over buried oxide (BOX) yields zero-stress thick proof masses.",
    ],
    detailedTheory: [
      {
        heading: "Crystal-Plane Anisotropic Bulk Etching",
        body: "Aligning a rectangular mask to the <110> flat on a (100) wafer exposes slow-etching {111} sidewalls inclined at arccos(1/√3) = 54.74°. Etching to depth h shrinks mask width W_m to floor width W_b = W_m − 2h/tan(54.74°) ≈ W_m − 1.414 h.",
        assumptions: "Infinite {100}/{111} selectivity on a (100) wafer.",
      },
      {
        heading: "Surface Micromachining vs. SOI-MEMS",
        body: "Surface MEMS stacks thin polysilicon layers over sacrificial PSG/SiO₂ but suffers grain stress and small mass. SOI wafers bond thick single-crystal device layers over a BOX layer, combining DRIE vertical walls with clean vapor-HF release.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 3.1 — (100) silicon 54.74° KOH cavity cross-section vs. SOI buried-oxide release.",
    },
    equations: [
      {
        label: "Anisotropic (100) Silicon KOH Cavity Geometry",
        latex: "\\theta_{\\{111\\}/(100)} = 54.74^\\circ, \\qquad W_b = W_m - \\frac{2h}{\\tan(54.74^\\circ)} \\approx W_m - 1.414\\,h",
        variables: [
          { symbol: "W_m, W_b", meaning: "Mask opening and bottom floor width", unit: "m" },
          { symbol: "h", meaning: "Etch depth", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Compute required etch depth h = H_wafer − t_diaphragm.",
      "Use tan(54.74°) = √2 so lateral undercut per side is h/√2.",
      "Add √2·h to W_b to size backside mask W_m.",
    ],
    workedExample: {
      title: "Backside Mask Sizing for a Bulk-Micromachined Diaphragm",
      given: "525 μm (100) wafer, target 20 μm diaphragm thickness, bottom width W_b = 400 μm.",
      required: "Etch depth h and backside mask opening W_m.",
      formulaLatex: "W_m = W_b + \\sqrt{2}\\,h",
      substitution: "h = 525 − 20 = 505 μm; √2 = 1.4142",
      calculation: "W_m = 400 + 1.4142 × 505 = 400 + 714.2 = 1114.2 μm",
      finalAnswer: "h = 505 μm; backside mask W_m = 1114.2 μm (1.114 mm)",
      interpretation: "Sloped {111} walls consume >714 μm of lateral die width, explaining why DRIE gives smaller pressure dies.",
    },
    applications: [
      "Automotive manifold absolute pressure (MAP) sensors.",
      "High-Q single-crystal SOI inertial resonators.",
    ],
    commonMistakes: [
      "Using KOH after aluminum metallization without protection (KOH attacks Al and leaves K⁺ ions).",
      "Omitting convex-corner compensation patterns in KOH mesa etches.",
    ],
    summary: [
      "KOH/TMAH carves 54.74° {111} sidewalls in (100) silicon, requiring W_m = W_b + √2·h.",
      "SOI-MEMS merges thick single-crystal mechanics with clean buried-oxide release.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-03-1",
        type: "numerical",
        prompt: "What is the angle between the (100) wafer surface and slow-etching {111} sidewalls in KOH?",
        options: ["54.74°", "45.0°", "90.0°", "35.26°"],
        correctIndex: 0,
        explanation: "cos⁻¹(1/√3) = 54.74°.",
        wrongReason: "45° and 90° do not match the {111}/{100} crystal plane angle.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-15-03-2",
        type: "numerical",
        prompt: "A (100) wafer is etched with a 282.8 μm mask opening in KOH until a sharp V-groove forms (W_b = 0). How deep is the V-groove?",
        options: ["200 μm", "282.8 μm", "400 μm", "141.4 μm"],
        correctIndex: 0,
        explanation: "W_m = √2·h ⇒ h = 282.8 / 1.414 = 200 μm.",
        wrongReason: "Dividing by 2 instead of √2 gives 141.4 μm.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-15-03-3",
        type: "conceptual",
        prompt: "Why is TMAH often preferred over KOH when etching MEMS wafers containing exposed CMOS regions?",
        options: [
          "TMAH contains no alkali metal ions (K⁺) that contaminate gate oxides",
          "TMAH etches {111} planes faster than {100} planes",
          "TMAH produces 90° vertical walls on (100) silicon",
          "TMAH does not etch silicon",
        ],
        correctIndex: 0,
        explanation: "Alkali ions (K⁺, Na⁺) cause mobile-ion threshold-voltage drift in MOSFETs.",
        wrongReason: "TMAH still follows {111} crystal selectivity.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-15-03-4",
        type: "conceptual",
        prompt: "What is the primary mechanical advantage of SOI-MEMS over LPCVD polysilicon surface micromachining?",
        options: [
          "Single-crystal silicon device layers have negligible residual stress and thicker mass",
          "SOI requires no photolithography",
          "SOI eliminates the buried oxide layer",
          "Polysilicon cannot conduct electricity",
        ],
        correctIndex: 0,
        explanation: "Single-crystal SOI avoids grain-boundary stress gradients and scales easily to 10–100 μm.",
        wrongReason: "SOI still relies on lithography and the buried oxide sacrificial layer.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-15-03-5",
        type: "application",
        prompt: "Why are small etch-release holes perforated across a wide surface-micromachined plate?",
        options: [
          "To allow HF etchant to reach and remove the underlying sacrificial oxide in a short time",
          "To increase the plate's gravitational mass",
          "To eliminate the need for anchor pads",
          "To convert polysilicon into single-crystal silicon",
        ],
        correctIndex: 0,
        explanation: "Lateral oxide etching is slow (~1 μm/min), so ~25 μm hole spacing keeps release fast.",
        wrongReason: "Holes reduce mass rather than increasing it.",
        chapterRef: "Ch.3 Sec.3.2",
      },
    ],
    furtherExploration: "Continue to Chapter 4 to examine silicon's crystal-anisotropic elasticity and giant piezoresistivity.",
  },
  {
    id: "ch-04-mechanical-properties-at-microsc",
    number: 4,
    title: "Mechanical Properties at Microscale",
    readingMinutes: 16,
    badgeTitle: "SILICON MECHANICS SPECIALIST",
    introduction: {
      overview:
        "Single-crystal silicon is a brittle, crystal-anisotropic elastic solid whose Young's modulus varies by over 40% across wafer directions and whose resistivity shifts strongly under strain.",
      whyItMatters:
        "Using the wrong crystal-axis Young's modulus introduces >20% error in spring stiffness, while p-type <110> piezoresistors deliver gauge factors ~50× higher than metal foils.",
      realWorldConnection:
        "Medical blood-pressure transducers and piezoresistive AFM probes rely on full Wheatstone bridges diffused along <110> silicon axes.",
      prerequisites: "Course 15 Chapter 3 micromachining.",
    },
    prerequisiteBridge:
      "Connects cubic silicon stiffness anisotropy (<100> vs. <110> vs. <111>) and Weibull micro-fracture strength to piezoresistive Wheatstone readout.",
    equationIds: ["MEMS-MECH-001"],
    labPredictionPrompt:
      "Compute ΔR/R and full-bridge differential output V_out (at V_in = 5.0 V) for a p-type <110> silicon piezoresistor under σ_l = 80 MPa.",
    references: ["Liu, C., Foundations of MEMS, Pearson."],
    learningObjectives: [
      "Contrast silicon's Young's modulus along <100> (130 GPa), <110> (169 GPa), and <111> (188 GPa).",
      "Explain why microscale silicon beams survive gigapascal stresses before brittle cleavage (Weibull flaw statistics).",
      "Compute ΔR/R = π_l σ_l + π_t σ_t for silicon piezoresistors.",
      "Explain how a 4-resistor Wheatstone bridge doubles sensitivity and cancels common-mode thermal drift.",
    ],
    foundationalConcepts: [
      "Anisotropic silicon: E_<100> = 130 GPa, E_<110> = 169 GPa, E_<111> = 188 GPa.",
      "Brittle cleavage: no plastic yield at room temperature; tiny flaw probability raises microscale strength to 2–4 GPa.",
      "Piezoresistivity: p-type <110> has π_l = +71.8 × 10⁻¹¹ Pa⁻¹, π_t = −66.3 × 10⁻¹¹ Pa⁻¹.",
    ],
    detailedTheory: [
      {
        heading: "Crystal Anisotropy and Weibull Fracture Strength",
        body: "Cubic symmetry reduces silicon's elasticity tensor to C₁₁, C₁₂, C₄₄, making stiffness strongly directional in the (100) plane. With negligible surface defects on polished microbeams, fracture strength rises far above bulk wafer handling limits.",
        assumptions: "Room-temperature linear elastic regime below cleavage.",
      },
      {
        heading: "Piezoresistivity and Wheatstone Bridge Readout",
        body: "Mechanical stress warps energy bands and shifts carrier mobility, giving ΔR/R = π_l σ_l + π_t σ_t. Arranging two longitudinal and two transverse p-type <110> resistors in a Wheatstone bridge yields V_out = V_in·(ΔR/R) while rejecting uniform temperature shifts.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 4.1 — Directional Young's modulus in (100) silicon and full-bridge piezoresistive strain readout.",
    },
    equations: [
      {
        label: "Piezoresistive Fractional Resistance Change",
        latex: "\\frac{\\Delta R}{R} = \\pi_l \\sigma_l + \\pi_t \\sigma_t",
        variables: [
          { symbol: "π_l, π_t", meaning: "Longitudinal and transverse piezoresistive coefficients", unit: "Pa⁻¹" },
          { symbol: "σ_l, σ_t", meaning: "Longitudinal and transverse stresses", unit: "Pa" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ΔR/R = π_l · σ_l with σ_t = 0.",
      "Apply full differential Wheatstone bridge relation V_out = V_in · (ΔR/R).",
    ],
    workedExample: {
      title: "Piezoresistive Wheatstone Bridge Output Under Diaphragm Stress",
      given: "p-type <110> silicon (π_l = +71.8 × 10⁻¹¹ Pa⁻¹), σ_l = 80 MPa, σ_t = 0, V_in = 5.0 V.",
      required: "ΔR/R and full-bridge differential V_out.",
      formulaLatex: "\\frac{\\Delta R}{R} = \\pi_l\\sigma_l, \\qquad V_{\\text{out}} = V_{\\text{in}}\\frac{\\Delta R}{R}",
      substitution: "ΔR/R = (71.8 × 10⁻¹¹) × (80 × 10⁶) = 0.05744",
      calculation: "V_out = 5.0 × 0.05744 = 0.2872 V (287.2 mV)",
      finalAnswer: "ΔR/R = 5.74%, full-bridge V_out = 287.2 mV",
      interpretation: "Silicon piezoresistors generate hundreds of millivolts from 80 MPa stress—~50× stronger than metal gauges.",
    },
    applications: [
      "Disposable medical blood-pressure transducers.",
      "Self-sensing piezoresistive AFM cantilevers.",
    ],
    commonMistakes: [
      "Using 169 GPa for a <100>-aligned beam (actually 130 GPa).",
      "Leaving piezoresistors uncompensated against temperature drift.",
    ],
    summary: [
      "Silicon stiffness depends on crystal axis (130–188 GPa) and exhibits GPa fracture strength at microscales.",
      "Piezoresistive Wheatstone bridges convert diaphragm stress into large differential voltages while rejecting thermal drift.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-04-1",
        type: "numerical",
        prompt: "What is the Young's modulus of single-crystal silicon along the <110> direction?",
        options: ["169 GPa", "130 GPa", "70 GPa", "400 GPa"],
        correctIndex: 0,
        explanation: "Along <110>, E = 169 GPa (vs. 130 GPa along <100> and 188 GPa along <111>).",
        wrongReason: "130 GPa is along <100>.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-15-04-2",
        type: "conceptual",
        prompt: "Why does a micromachined silicon beam survive much higher bending stress before fracturing than a bulk wafer?",
        options: [
          "Its tiny surface area contains far fewer critical Griffith micro-cracks",
          "Silicon becomes ductile below 100 μm",
          "Young's modulus drops near zero at the microscale",
          "Native oxide prevents crack propagation completely",
        ],
        correctIndex: 0,
        explanation: "Smaller stressed volume lowers the probability of encountering a critical surface flaw (Weibull statistics).",
        wrongReason: "Silicon remains brittle at room temperature.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-15-04-3",
        type: "numerical",
        prompt: "A p-type <110> silicon resistor (π_l = 71.8 × 10⁻¹¹ Pa⁻¹) experiences σ_l = 50 MPa (σ_t = 0). What is ΔR/R?",
        options: ["3.59%", "0.36%", "7.18%", "1.44%"],
        correctIndex: 0,
        explanation: "71.8 × 10⁻¹¹ × 50 × 10⁶ = 0.0359 = 3.59%.",
        wrongReason: "Decimal-place shifts yield 0.36%.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-15-04-4",
        type: "conceptual",
        prompt: "Why are four piezoresistors arranged in a Wheatstone bridge rather than measuring a single resistor?",
        options: [
          "Differential readout cancels common-mode thermal resistance drift and boosts sensitivity",
          "It eliminates the need for a power supply",
          "It converts piezoresistivity into capacitance",
          "It halves the output voltage for safety",
        ],
        correctIndex: 0,
        explanation: "Uniform temperature shifts cancel across opposing bridge arms.",
        wrongReason: "Bridges still require excitation V_in.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-15-04-5",
        type: "application",
        prompt: "What happens if an aluminum film deposited at 350 °C cools to 25 °C on a silicon cantilever?",
        options: [
          "Thermal expansion mismatch puts the aluminum in tension and curls the cantilever",
          "Both layers expand equally with zero stress",
          "The silicon melts",
          "The beam's Young's modulus doubles",
        ],
        correctIndex: 0,
        explanation: "Aluminum's CTE (~23 ppm/°C) far exceeds silicon's (~2.6 ppm/°C), causing bimorph curling.",
        wrongReason: "CTE mismatch always generates thermal stress upon cooling.",
        chapterRef: "Ch.4 Sec.4.1",
      },
    ],
    furtherExploration: "Continue to Chapter 5 for Euler-Bernoulli microcantilever spring constants and folded-flexure suspensions.",
  },
  {
    id: "ch-05-microcantilever-mechanics",
    number: 5,
    title: "Microcantilever Mechanics",
    readingMinutes: 17,
    badgeTitle: "FLEXURE & BEAM DESIGNER",
    introduction: {
      overview:
        "Microcantilevers and guided-end flexures set mechanical spring stiffness k, govern maximum shock deflection, and isolate cross-axis motion in MEMS sensors.",
      whyItMatters:
        "Because stiffness scales with the cube of thickness/length (k ∝ Ewt³/L³), small etch variations strongly shift resonant frequencies and pull-in voltages.",
      realWorldConnection:
        "AFM probes and folded-flexure comb-drive resonators rely on Euler-Bernoulli beam formulas for exact stiffness ratios.",
      prerequisites: "Course 15 Chapter 4 silicon elasticity.",
    },
    prerequisiteBridge:
      "Derives Euler-Bernoulli cantilever and guided-end stiffnesses, root bending stress, and axial-stress-relieving folded flexures.",
    equationIds: ["MEMS-BEAM-001", "MEMS-BEAM-002"],
    labPredictionPrompt:
      "Compute vertical spring constant k_cant and root stress σ_max (at δ_max = 10 μm) for a <110> silicon AFM cantilever (L = 200 μm, w = 30 μm, t = 2.0 μm, E = 169 GPa).",
    references: ["Bao, M., Analysis and Design Principles of MEMS Devices, Elsevier."],
    learningObjectives: [
      "Compute second moment of area I = wt³/12 (out-of-plane) vs. I = tw³/12 (in-plane).",
      "Derive tip stiffness k_cant = Ewt³/(4L³) and guided-end stiffness k_guided = Etw³/L³.",
      "Calculate maximum root bending stress σ_max = 3Etδ_max / (2L²).",
      "Explain how folded-flexure suspensions eliminate axial residual stress stiffening.",
    ],
    foundationalConcepts: [
      "Always cube the beam dimension parallel to the bending motion!",
      "Guided-end beams (zero slope at both ends) are 4× stiffer than clamped-free cantilevers.",
      "Maximum bending stress occurs at the clamped anchor root (x = 0), ideal for piezoresistors.",
    ],
    detailedTheory: [
      {
        heading: "Euler-Bernoulli Cantilevers and Root Bending Stress",
        body: "For slender beams (L > 10t), EI(d²δ/dx²) = M(x) gives tip stiffness k_cant = 3EI/L³ = Ewt³/(4L³) for out-of-plane bending. Root stress at x = 0 equals σ_max = 6FL/(wt²) = 3Etδ_max/(2L²).",
        assumptions: "Slender rectangular beam, small linear deflection (δ < t).",
      },
      {
        heading: "Guided-End Beams and Folded-Flexure Suspensions",
        body: "Parallel-translating proof masses force flexures into S-shaped guided bending (k_guided = 12EI/L³). Folding the flexure back via a free outer truss relieves axial residual stress and prevents nonlinear spring hardening over large comb-drive strokes.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 5.1 — Clamped-free cantilever root bending stress vs. guided-end folded-flexure suspension.",
    },
    equations: [
      {
        label: "Cantilever & Guided-Beam Stiffness and Root Stress",
        latex: "k_{\\text{cant}} = \\frac{E w t^3}{4 L^3}, \\qquad k_{\\text{guided, in-plane}} = \\frac{E t w^3}{L^3}, \\qquad \\sigma_{\\max} = \\frac{3 E t \\delta_{\\max}}{2 L^2}",
        variables: [
          { symbol: "E", meaning: "Young's modulus", unit: "Pa" },
          { symbol: "w, t, L", meaning: "Beam width, thickness, length", unit: "m" },
          { symbol: "δ_max", meaning: "Tip deflection", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate k_cant = Ewt³/(4L³) with E = 169 GPa, w = 30 μm, t = 2 μm, L = 200 μm.",
      "Evaluate σ_max = 3Etδ_max/(2L²) at δ_max = 10 μm.",
    ],
    workedExample: {
      title: "Spring Constant and Root Stress of a Silicon AFM Microcantilever",
      given: "L = 200 μm, w = 30 μm, t = 2.0 μm, E = 169 GPa, tip deflection δ_max = 10 μm.",
      required: "Vertical spring constant k_cant and maximum root stress σ_max.",
      formulaLatex: "k_{\\text{cant}} = \\frac{E w t^3}{4 L^3}, \\qquad \\sigma_{\\max} = \\frac{3 E t \\delta_{\\max}}{2 L^2}",
      substitution: "k_cant = (169×10⁹ × 30×10⁻⁶ × 8×10⁻¹⁸) / (4 × 8×10⁻¹²)",
      calculation: "k_cant = 4.056×10⁻¹⁷ / 3.2×10⁻¹¹ = 1.268 N/m; σ_max = (3×169×10⁹×2×10⁻⁶×10×10⁻⁶)/(2×4×10⁻⁸) = 126.8 MPa",
      finalAnswer: "k_cant = 1.27 N/m; σ_max = 126.8 MPa",
      interpretation: "A ~1.3 N/m cantilever deflects easily under nanonewton AFM forces with >15× safety margin below ~2 GPa fracture.",
    },
    applications: [
      "Atomic Force Microscopy (AFM) microcantilever probes.",
      "Folded-flexure suspensions for 10–50 μm lateral comb actuators.",
    ],
    commonMistakes: [
      "Swapping w and t in I = wt³/12 instead of cubing the dimension parallel to motion.",
      "Placing piezoresistors at the free tip where bending moment is zero.",
    ],
    summary: [
      "Euler-Bernoulli stiffness scales cubically with thickness/width in the bending plane and inversely with L³.",
      "Folded flexures eliminate axial residual-stress stiffening in translating proof masses.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-05-1",
        type: "numerical",
        prompt: "If a cantilever's length L is doubled while E, w, and t remain fixed, by what factor does k_cant change?",
        options: ["1/8", "1/4", "1/2", "8"],
        correctIndex: 0,
        explanation: "k_cant ∝ 1/L³, so doubling L drops stiffness by 2³ = 8×.",
        wrongReason: "1/4 forgets the cubic power.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-15-05-2",
        type: "conceptual",
        prompt: "Where along a tip-loaded cantilever should a piezoresistor be placed for maximum strain sensitivity?",
        options: ["At the clamped anchor root (x = 0)", "At the free tip (x = L)", "At the midpoint (x = L/2)", "On the neutral axis"],
        correctIndex: 0,
        explanation: "Bending moment M(x) = F(L − x) peaks at x = 0.",
        wrongReason: "Stress is zero at the free tip and on the neutral axis.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-15-05-3",
        type: "conceptual",
        prompt: "Compared to a clamped-free cantilever of identical dimensions, how much stiffer is a guided-end beam?",
        options: ["4× stiffer", "2× stiffer", "8× stiffer", "Same stiffness"],
        correctIndex: 0,
        explanation: "k_guided = 12EI/L³ vs. k_cant = 3EI/L³ (factor of 4).",
        wrongReason: "End-slope constraint multiplies stiffness by 4, not 2.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-15-05-4",
        type: "numerical",
        prompt: "For an in-plane lateral comb-drive flexure of width w = 2 μm and height t = 20 μm, which dimension is cubed in the in-plane spring constant?",
        options: ["Width w (2 μm)", "Height t (20 μm)", "Both w and t", "Neither"],
        correctIndex: 0,
        explanation: "Always cube the dimension parallel to the bending motion—width w for in-plane motion.",
        wrongReason: "Cubing t gives out-of-plane stiffness, not in-plane stiffness.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-15-05-5",
        type: "application",
        prompt: "Why do comb-drive actuators prefer folded-flexure suspensions over straight doubly clamped bridges?",
        options: [
          "Folded flexures allow the outer truss to expand/contract freely, relieving axial residual stress",
          "Folded flexures eliminate Young's modulus anisotropy",
          "Straight bridges cannot be etched by DRIE",
          "Folded flexures have zero mass",
        ],
        correctIndex: 0,
        explanation: "Free trusses relax axial tension/compression so stiffness stays linear over large strokes.",
        wrongReason: "Crystal anisotropy still applies to folded silicon beams.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for MEMS resonant frequency, Rayleigh effective mass, and squeeze-film Q damping.",
  },
];
