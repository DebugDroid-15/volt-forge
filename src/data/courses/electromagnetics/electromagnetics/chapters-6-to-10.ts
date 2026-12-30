import { ChapterContent } from "@/types/learning";

export const EM_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-magnetostatics-and-magnetic-fi",
    number: 6,
    title: "Magnetostatics and Magnetic Fields",
    readingMinutes: 16,
    badgeTitle: "MAGNETOSTATIC FIELD ENGINEER",
    introduction: {
      overview:
        "Steady electric currents generate circulating magnetic fields with zero isolated monopoles (∇·B = 0)—governed integrally by Biot-Savart and Ampere's Circuital Law ∮ H·dl = I_enc while exerting perpendicular Lorentz force q(v × B) on moving charges.",
      whyItMatters:
        "Designing toroidal power inductors, Hall-effect current sensors, and magnetic shields relies directly on Ampere's Law and magnetic core permeability μ_r.",
      realWorldConnection:
        "Every EV traction motor, switching buck inductor (LAB-13), and MRI superconducting magnet sculpts magnetic flux B cleanly using high-permeability iron/ferrite Ampere loops.",
      prerequisites: "Chapter 1 Curl/Stokes' theorem and steady DC current.",
    },
    prerequisiteBridge:
      "Applies Chapter 1's Stokes' Theorem cleanly to steady current circulation, establishing Biot-Savart, Ampere's Circuital Law, and magnetic energy density ½ B·H.",
    equationIds: ["EM-MAG-001"],
    labPredictionPrompt:
      "Compute magnetic field intensity H (A/m) and flux density B (mT) inside an air-core 200-turn toroid of mean radius 5.0 cm carrying 2.50 A DC.",
    learningObjectives: [
      "Compute magnetic forces on moving charges F = q(v × B) and current wires F = I (L × B), noting magnetic fields do ZERO work on free charges.",
      "Apply Biot-Savart's Law dB = [μ_0 I (dl × R̂)] / (4π R²) for general filament loops.",
      "Use Ampere's Circuital Law ∮ H · dl = I_enc (differential ∇×H = J) for infinite wires, coaxial cables, solenoids, and toroids.",
      "Calculate magnetic energy density u_m = ½ B · H = ½ μ H² and magnetic boundary conditions (B_n continuous, H_t jumps by surface current J_s).",
    ],
    foundationalConcepts: [
      "Ampere's Circuital Law (∮ H·dl = I_enc): line circulation of magnetic field intensity H around ANY closed Amperian path equals exact net DC current piercing the loop!",
      "Solenoid & Toroid Confinement: winding N tight turns on a long solenoid or closed toroidal donut traps flux neatly inside the core (B_outside ≈ 0 because external loop encloses +NI and −NI = 0!).",
      "Zero Magnetic Work: Lorentz force q(v × B) sits strictly perpendicular to velocity v—curving particle paths into cyclotron circles without ever changing speed/kinetic energy!",
    ],
    detailedTheory: [
      {
        heading: "Biot-Savart vs. Ampere's Circuital Law",
        body: "Biot-Savart integrates infinitesimal vector cross-products along any wire shape—yielding B = μ_0 I / (2π ρ) φ̂ for a long straight wire and B_center = μ_0 I / (2 a) at the center of a circular loop. Whenever high symmetry exists (straight wires, concentric coax, long solenoids B = μ n I, and closed toroids), Ampere's Law ∮ H · dl = I_enc skips integration altogether: around a toroidal circle of mean radius r enclosing N turns of current I, H(2π r) = N I → H = N I / (2π r) and B = μ_0 μ_r H.",
        assumptions: "Steady magnetostatic currents (∂D/∂t = 0) in linear isotropic magnetic medium μ = μ_0 μ_r.",
      },
      {
        heading: "Magnetic Boundary Conditions and Core Energy",
        body: "From ∇·B = 0 across a boundary pillbox, normal magnetic flux density is ALWAYS continuous: B_n1 = B_n2. Across a current-free interface (J_s = 0), tangential H is continuous: H_t1 = H_t2. Notice how high-μ_r ferrite cores (μ_r ~ 2,000) trap magnetic energy! Interestingly, inside a gapped inductor core (air gap μ_r = 1 in series with ferrite μ_r = 2,000), continuous B_n means H_air = 2,000 × H_core—so >99% of magnetic energy ½ B·H actually stores safely inside the AIR GAP rather than saturating the ferrite!",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 6.1 — Right-hand toroidal Amperian loop enclosing N turns of current I alongside perpendicular Lorentz deflection.",
    },
    equations: [
      {
        label: "Ampere's Law, Toroidal Field & Magnetic Energy Density",
        latex: "\\oint_C \\mathbf{H}\\cdot d\\mathbf{l} = I_{\\text{enc}}, \\qquad H_{\\text{toroid}} = \\frac{N I}{2\\pi r}, \\qquad B = \\mu_0\\mu_r H, \\qquad u_m = \\frac{1}{2}\\mu H^2",
        variables: [
          { symbol: "\\mathbf{H}", meaning: "Magnetic field intensity", unit: "A/m" },
          { symbol: "\\mathbf{B}", meaning: "Magnetic flux density (Tesla)", unit: "T (Wb/m²)" },
          { symbol: "\\mu_0", meaning: "Free-space permeability (4π × 10⁻⁷)", unit: "H/m" },
          { symbol: "u_m", meaning: "Magnetostatic volumetric energy density", unit: "J/m³" },
        ],
      },
    ],
    derivationSteps: [
      "Draw circular Amperian path along toroidal mean radius r = 0.050 m piercing all N = 200 turns.",
      "Set H_φ (2π r) = N I → H_φ = (200 × 2.50) / (2π × 0.050).",
      "Multiply H_φ by μ_0 = 4π × 10⁻⁷ H/m (air core μ_r = 1) to get flux density B in Tesla (mT).",
    ],
    workedExample: {
      title: "Air-Core Toroid Magnetic Intensity, Flux & Energy Density",
      given: "An air-core toroidal inductor (μ_r = 1.0) has N = 200 tightly wound turns at mean radius r = 5.00 cm (0.050 m) carrying steady DC current I = 2.50 A (μ_0 = 4π × 10⁻⁷ H/m).",
      required: "Magnetic field intensity H (A/m), flux density B (mT), and core magnetic energy density u_m (J/m³).",
      formulaLatex: "H = \\frac{200 \\times 2.50}{2\\pi (0.050)}, \\qquad B = \\mu_0 H, \\qquad u_m = \\frac{1}{2} B H",
      substitution: "N I = 500 A-turns;  2π r = 0.31416 m;  H = 500 / 0.31416",
      calculation: "H = 1,591.5 A/m;  B = 4π×10⁻⁷ × 1,591.5 = 2.000 × 10⁻³ T = 2.00 mT;  u_m = 0.5 × 2.00×10⁻³ × 1,591.5 = 1.592 J/m³",
      finalAnswer: "H = 1,592 A/m,  B = 2.00 mT,  u_m = 1.59 J/m³",
      interpretation:
        "Switching the air core to μ_r = 500 ferrite boosts B 500× up to 1.00 Tesla (nearly saturation!), multiplying stored energy per ampere 500-fold while keeping outside stray fields near zero.",
    },
    applications: [
      "Gapped Ferrite Inductors cut a tiny 0.5 mm air gap inside power-converter cores so high DC bias currents don't saturate ferrite while storing energy cleanly inside the gap.",
      "Coaxial outer braids carry equal-and-opposite return current −I, canceling magnetic fields outside the cable just as they canceled external E-fields!",
    ],
    commonMistakes: [
      "Confusing H (A/m, driven strictly by free current N·I) with B (Tesla, scaled by core permeability μ_0 μ_r).",
      "Applying infinite solenoid B = μ_0 n I outside the ends of a short pancake coil.",
    ],
    summary: [
      "Steady currents create closed divergence-free magnetic loops (∇·B = 0, ∇×H = J).",
      "Ampere's Law yields instant fields for symmetric wires, coax cables, solenoids, and toroids.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch6-q1",
        type: "numerical",
        prompt: "What is the magnetic flux density B at radial distance ρ = 10.0 cm from a long straight copper wire carrying 5.0 A DC in air (μ_0 = 4π × 10⁻⁷)?",
        options: ["10.0 µT", "1.0 µT", "20.0 µT"],
        correctIndex: 0,
        explanation: "B = μ_0 I / (2π ρ) = (4π×10⁻⁷ × 5.0) / (2π × 0.10) = (2×10⁻⁷ × 5.0) / 0.10 = 1.0 × 10⁻⁵ T = 10.0 µT.",
        wrongReason: "Cancel 4π / 2π cleanly to 2 × 10⁻⁷.",
        chapterRef: "ch-06-magnetostatics-and-magnetic-fi",
      },
      {
        id: "em-ch6-q2",
        type: "conceptual",
        prompt: "How much kinetic energy does a static magnetic field B add to an electron traveling perpendicularly across it at speed v?",
        options: [
          "Zero (0 J)—magnetic Lorentz force q(v × B) is always perpendicular to velocity v, changing direction only",
          "Increases kinetic energy quadratically with B²",
          "Stops the electron instantly",
        ],
        correctIndex: 0,
        explanation: "Work dW = F · dl = q(v × B) · v dt = 0 identically!",
        wrongReason: "Only ELECTRIC fields accelerate particles up or down in speed/energy.",
        chapterRef: "ch-06-magnetostatics-and-magnetic-fi",
      },
      {
        id: "em-ch6-q3",
        type: "mcq",
        prompt: "Why do high-current switch-mode power inductors carve a thin physical AIR GAP into high-permeability ferrite cores?",
        options: [
          "Because B_n is continuous across the gap, H_gap = μ_r H_core stores energy safely inside the non-saturating air gap instead of saturating the ferrite!",
          "Air has higher permeability than iron",
          "To lower inductance to zero",
        ],
        correctIndex: 0,
        explanation: "Air never magnetically saturates, letting gapped cores carry large DC bias currents without collapsing inductance.",
        wrongReason: "Same boundary physics as air voids in electrostatics (continuous B_n concentrates H inside low-μ gaps!).",
        chapterRef: "ch-06-magnetostatics-and-magnetic-fi",
      },
      {
        id: "em-ch6-q4",
        type: "conceptual",
        prompt: "What is the theoretical magnetic field OUTSIDE an ideal tightly wound closed toroid carrying steady DC current?",
        options: ["Zero (because any exterior Amperian loop encloses equal +NI and −NI = 0 net current)", "Equals N I / (2π r)", "Infinite"],
        correctIndex: 0,
        explanation: "Every turn enters the toroid center and exits the outer rim, giving zero net enclosed current outside.",
        wrongReason: "Self-containment makes toroidal cores naturally low-EMI.",
        chapterRef: "ch-06-magnetostatics-and-magnetic-fi",
      },
      {
        id: "em-ch6-q5",
        type: "application",
        prompt: "In a coaxial cable carrying +2.0 A down the center core and −2.0 A returning on the outer shield, what is magnetic field B outside the shield?",
        options: ["0 T", "Same as a single 2 A wire", "Doubled"],
        correctIndex: 0,
        explanation: "I_enc = +2.0 − 2.0 = 0 A forces H_φ = 0 outside the coax.",
        wrongReason: "Twin-lead or coax return paths cancel far-field magnetic pickup cleanly.",
        chapterRef: "ch-06-magnetostatics-and-magnetic-fi",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 7 to couple time-varying magnetic fields back into electric circulation via Faraday's Law of Induction.",
  },
  {
    id: "ch-07-faraday-s-law-and-electromagneti",
    number: 7,
    title: "Faraday's Law and Electromagnetic Induction",
    readingMinutes: 16,
    badgeTitle: "INDUCTION & EMF ARCHITECT",
    introduction: {
      overview:
        "Prior to 1831, electricity and magnetism appeared independent in static equilibrium. Michael Faraday proved that changing magnetic flux induces circulating non-conservative electric fields—linking generators, transformers, wireless chargers, and inductive PCB crosstalk together.",
      whyItMatters:
        "Every time a high-speed digital trace closes a wide return-path loop over a split ground plane, Faraday's Law converts nearby switching dI/dt into unwanted induced noise voltage!",
      realWorldConnection:
        "Qi wireless smartphone chargers, AC power grid transformers, and eddy-current induction cooktops rely directly on Faraday's −N(dΦ_B/dt) EMF law.",
      prerequisites: "Chapter 6 magnetic flux B and Chapter 1 Stokes' circulation.",
    },
    prerequisiteBridge:
      "Couples Chapter 6's magnetic flux density B dynamically in time to electric field curl ∇×E = −∂B/∂t, explaining transformers, Lenz's opposition, and ground-loop EMI.",
    equationIds: ["EM-FAR-001"],
    labPredictionPrompt:
      "Compute the peak induced AC voltage across a 50-turn 10 cm × 10 cm pickup coil sitting perpendicular to a 60 Hz sinusoidal magnetic field of 0.40 T peak.",
    learningObjectives: [
      "Compute magnetic flux Φ_B = ∫_S B · dS (Webers) across open surface loops.",
      "Apply Faraday's Law ℰ = −N (dΦ_B / dt) and Lenz's Law to predict both induced voltage magnitude and opposing current polarity.",
      "Distinguish Transformer EMF (stationary loop in time-varying B(t), giving ∇×E = −∂B/∂t) from Motional EMF (moving conductor bar in static B: ∮ (v × B) · dl).",
      "Compute self-inductance L = N Φ_B / I and mutual inductance M = k √(L_1 L_2).",
    ],
    foundationalConcepts: [
      "Lenz's Opposition Principle (Minus Sign): induced current ALWAYS generates a secondary magnetic field fighting the CHANGE in magnetic flux (opposing increase when B grows, supporting B when B shrinks).",
      "Non-Conservative Induced E-Field: unlike electrostatics where ∮ E·dl = 0, changing magnetic fields make closed-loop voltage nonzero (∇×E = −∂B/∂t), allowing two multimeters on opposite sides of a transformer core to read different voltages!",
      "Ground-Loop EMI Minimization: keeping PCB signal traces tightly directly above unbroken return ground planes shrinks loop area A toward zero, starving Faraday dΦ_B/dt pickup.",
    ],
    detailedTheory: [
      {
        heading: "Transformer EMF and Motional EMF",
        body: "Magnetic flux crossing a loop of N turns equals Φ_B = ∫ B · dS = B · A cos θ (for uniform B). Differentiating gives three ways to induce EMF: (1) vary B(t) in a stationary coil (transformers, wireless charging); (2) move/stretch loop area A(t) across steady B (sliding rail generators: ℰ = B l v); or (3) spin angle θ(t) = ω t (AC alternators: ℰ = N B A ω sin(ωt)). Converting integral ∮ E·dl = −∫ (∂B/∂t)·dS via Stokes' Theorem yields differential Maxwell-Faraday equation ∇×E = −∂B/∂t.",
        assumptions: "Quasi-static uniform magnetic flux density B across loop area A.",
      },
      {
        heading: "Self-Inductance, Mutual Coupling, and Eddy Currents",
        body: "When current I inside coil 1 creates flux Φ_12 linking coil 2, mutual inductance M = N_2 Φ_12 / I_1 couples voltage v_2 = M (dI_1/dt). Writing flux coupling fraction 0 ≤ k ≤ 1 gives M = k √(L_1 L_2). Inside solid conductive plates exposed to AC magnetic flux, circular induced 'eddy currents' dissipate I²R heat—suppressed in 60 Hz power transformers via thin insulated laminated silicon-steel sheets and at MHz via non-conductive ceramic ferrites.",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 7.1 — Time-varying magnetic flux Φ_B(t) piercing an N-turn loop to drive opposing Lenz current and transformer EMF.",
    },
    equations: [
      {
        label: "Faraday's Law of Induction & Maxwell-Faraday Curl",
        latex: "\\Phi_B = \\int_S \\mathbf{B}\\cdot d\\mathbf{S}, \\qquad \\mathcal{E} = -N\\frac{d\\Phi_B}{dt}, \\qquad \\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}",
        variables: [
          { symbol: "\\Phi_B", meaning: "Magnetic flux linking one loop turn", unit: "Wb (T·m²)" },
          { symbol: "\\mathcal{E}", meaning: "Induced electromotive force (loop voltage)", unit: "V" },
          { symbol: "N", meaning: "Number of series coil turns", unit: "turns" },
        ],
      },
    ],
    derivationSteps: [
      "Compute peak flux linking one square turn: Φ_max = B_0 · A = 0.40 T × (0.10 m)² = 4.00 mWb.",
      "Differentiate Φ(t) = Φ_max sin(2π f t) → dΦ/dt = 2π f Φ_max cos(2π f t).",
      "Multiply peak rate ω Φ_max by N = 50 turns to obtain peak induced EMF.",
    ],
    workedExample: {
      title: "60 Hz Sinusoidal Flux Pickup Coil Induced Voltage",
      given: "A 50-turn square pickup coil (10.0 cm × 10.0 cm, A = 0.0100 m²) sits perpendicular to a uniform 60.0 Hz AC magnetic field B(t) = 0.400 sin(2π · 60 t) Tesla.",
      required: "Peak magnetic flux Φ_max (mWb), peak induced voltage |ℰ_max| (V), and RMS induced voltage.",
      formulaLatex: "\\Phi_{\\max} = B_0 A, \\qquad |\\mathcal{E}_{\\max}| = N (2\\pi f) \\Phi_{\\max}",
      substitution: "Φ_max = 0.400 × 0.0100 = 4.00 × 10⁻³ Wb;  ω = 2π(60.0) = 376.99 rad/s",
      calculation: "|ℰ_max| = 50 × 376.99 × 4.00×10⁻³ = 75.40 V_peak;  ℰ_rms = 75.40 / √2 = 53.31 V_rms",
      finalAnswer: "Φ_max = 4.00 mWb,  Peak EMF = 75.4 V (53.3 V_rms)",
      interpretation:
        "Even at slow 60 Hz, a 0.4 T field across a modest 10 cm coil generates 53 V_rms—demonstrating why high-frequency MHz switching coils need far fewer turns and tiny areas!",
    },
    applications: [
      "Laminated Iron Cores in 50/60 Hz transformers slice solid iron perpendicular to eddy current loops with thin varnish layers, slashing eddy heating losses by >95%.",
      "Rogowski Coils measure mega-ampere AC current pulses non-invasively without saturating via air-core Faraday dI/dt pickup + op-amp integrator.",
    ],
    commonMistakes: [
      "Thinking a huge STATIC constant magnetic field (10 Tesla!) induces continuous voltage inside a stationary coil (dΦ_B/dt = 0 → zero induced EMF!).",
      "Forgetting to convert cm² to m² (100 cm² = 0.01 m², not 0.1 m²!) when computing flux Φ = B · A.",
    ],
    summary: [
      "Time-varying magnetic flux generates non-conservative electric circulation ∇×E = −∂B/∂t opposing the flux change (Lenz's Law).",
      "Induced voltage scales linearly with turns N, loop area A, flux amplitude, and frequency ω.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch7-q1",
        type: "numerical",
        prompt: "A single 1-turn coil of area 0.05 m² sits in a perpendicular B-field ramping steadily upward at +4.0 T/s. What magnitude EMF is induced?",
        options: ["0.20 V", "80.0 V", "4.00 V"],
        correctIndex: 0,
        explanation: "|ℰ| = N · A · (dB/dt) = 1 × 0.05 × 4.0 = 0.20 V.",
        wrongReason: "Multiply turns × area × time derivative dB/dt.",
        chapterRef: "ch-07-faraday-s-law-and-electromagneti",
      },
      {
        id: "em-ch7-q2",
        type: "conceptual",
        prompt: "A copper ring falls straight downward toward the North pole of a stationary strong permanent magnet on a table. Which way does induced current circulate (viewed from above) via Lenz's Law?",
        options: [
          "Counter-clockwise (creating an upward-pointing North pole repelling/slowing the falling ring!)",
          "Clockwise (pulling it faster)",
          "Zero current flows",
        ],
        correctIndex: 0,
        explanation: "Induced current always opposes the approaching flux increase—creating magnetic braking drag!",
        wrongReason: "Lenz's minus sign always resists motion/flux change.",
        chapterRef: "ch-07-faraday-s-law-and-electromagneti",
      },
      {
        id: "em-ch7-q3",
        type: "mcq",
        prompt: "Why do 60 Hz power transformers stack thin insulated iron sheets ('laminations') instead of machining one solid iron block?",
        options: [
          "Breaks up large circular eddy-current paths inside the conductive core, slashing I²R eddy heating losses drastically",
          "Increases magnetic saturation flux density",
          "Reduces copper wire turns",
        ],
        correctIndex: 0,
        explanation: "Insulating sheets restrict eddy currents to tiny narrow loops, cutting power loss proportional to lamination thickness squared!",
        wrongReason: "Solid iron cores overheat rapidly from circulating Faraday eddy currents.",
        chapterRef: "ch-07-faraday-s-law-and-electromagneti",
      },
      {
        id: "em-ch7-q4",
        type: "conceptual",
        prompt: "If a 5.0 Tesla MRI superconducting magnet holds steady DC field with zero movement, what EMF does a stationary metal loop inside experience?",
        options: ["0 V", "5.0 V", "31.4 V"],
        correctIndex: 0,
        explanation: "Since dΦ_B/dt = 0 in static DC equilibrium, induced EMF equals strictly zero.",
        wrongReason: "Faraday induction requires TIME CHANGE (or motion) of magnetic flux.",
        chapterRef: "ch-07-faraday-s-law-and-electromagneti",
      },
      {
        id: "em-ch7-q5",
        type: "application",
        prompt: "How does routing a high-speed PCB clock trace directly over a solid unbroken ground return plane minimize Faraday inductive crosstalk?",
        options: [
          "Minimizes enclosed signal-to-return loop area A, starving external dB/dt flux pickup cleanly",
          "Eliminates capacitance",
          "Doubles trace inductance",
        ],
        correctIndex: 0,
        explanation: "Smaller loop area A shrinks Φ_B = B·A proportionally.",
        wrongReason: "Never route fast clocks across split ground-plane gaps that force huge wide return detours!",
        chapterRef: "ch-07-faraday-s-law-and-electromagneti",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 8 to discover Maxwell's missing Displacement Current term unifying electricity and magnetism into four complete equations.",
  },
  {
    id: "ch-08-maxwell-s-equations",
    number: 8,
    title: "Maxwell's Equations",
    readingMinutes: 16,
    badgeTitle: "MAXWELL UNIFICATION SCHOLAR",
    introduction: {
      overview:
        "Before James Clerk Maxwell, Ampere's static law ∇×H = J contradicted charge conservation whenever currents charged a capacitor—until Maxwell added Displacement Current ∂D/∂t, completing the symmetric four-equation framework that predicted radio waves mathematically!",
      whyItMatters:
        "Without ∂D/∂t, electric fields could never launch magnetic fields in empty vacuum, and electromagnetic waves (light, Wi-Fi, 5G) could not exist mathematically.",
      realWorldConnection:
        "Every RF antenna, optical fiber, and high-speed capacitor bypass path relies on displacement current bridging insulating gaps cleanly at AC frequencies.",
      prerequisites: "Chapter 4 Gauss's Law, Chapter 6 Ampere's Law, and Chapter 7 Faraday's Law.",
    },
    prerequisiteBridge:
      "Unifies Chapters 4, 6, and 7 into the complete time-varying Maxwell system by resolving the capacitor continuity paradox via Displacement Current ∂D/∂t.",
    equationIds: ["EM-MAX-001"],
    labPredictionPrompt:
      "Calculate the exact Maxwell Displacement Current I_d flowing across the insulating gap of a 50 pF capacitor when voltage ramps at 2.0 × 10⁸ V/s.",
    learningObjectives: [
      "Explain the charge-conservation contradiction in static Ampere's Law (∇·(∇×H) = 0 ≠ ∇·J = −∂ρ_v/∂t) across a charging capacitor.",
      "Derive Maxwell's Displacement Current density J_d = ∂D/∂t = ε (∂E/∂t) restoring exact continuity across insulating gaps.",
      "Write all four Maxwell's Equations in BOTH Differential (point) and Integral forms cleanly.",
      "Classify conductors vs. dielectrics at frequency ω using the Conduction-to-Displacement ratio σ / (ω ε).",
    ],
    foundationalConcepts: [
      "Displacement Current (J_d = ∂D/∂t): time-varying electric flux creates magnetic field curl identically to physical moving electrons—allowing AC current to 'cross' vacuum capacitors effortlessly!",
      "Symmetry of Dynamic Fields: changing B induces curling E (Faraday: −∂B/∂t), while changing D induces curling H (Maxwell-Ampere: +∂D/∂t), forming a self-sustaining leapfrog engine in empty space!",
      "Loss Tangent / Conduction Ratio (σ / (ω ε)): compares physical conduction J_c = σ E against displacement J_d = jωε E; copper has σ/(ωε) ≫ 1 even at GHz, whereas dry quartz has σ/(ωε) ≪ 1.",
    ],
    detailedTheory: [
      {
        heading: "The Capacitor Paradox and Displacement Current",
        body: "Consider a charging capacitor carrying current I(t) in its wire leads. Taking an Amperian loop around the wire enclosing a flat disk cuts wire current I_enc = I; stretching that exact same balloon surface to bulge cleanly BETWEEN the capacitor plates encloses ZERO physical conduction electrons (I_enc = 0)! Taking divergence of static ∇×H = J gives 0 = ∇·J, violating charge conservation ∇·J = −∂ρ_v/∂t! Substituting Gauss's Law ρ_v = ∇·D immediately fixes continuity: ∇·(J + ∂D/∂t) = 0, identifying missing Displacement Current density J_d = ∂D/∂t. Integrating over plate area A confirms I_d = A ε (dE/dt) = (ε A/d)(dV/dt) = C(dV/dt) = I_wire!",
        assumptions: "Macroscopic linear medium with D = ε E and B = μ H.",
      },
      {
        heading: "The Complete Four Maxwell's Equations",
        body: "1. Gauss (Electric): ∇·D = ρ_v  (∮ D·dS = Q_enc).  2. Gauss (Magnetic): ∇·B = 0  (∮ B·dS = 0).  3. Faraday: ∇×E = −∂B/∂t  (∮ E·dl = −dΦ_B/dt).  4. Ampere-Maxwell: ∇×H = J + ∂D/∂t  (∮ H·dl = I_c + ∫(∂D/∂t)·dS). Together with constitutive relations (D = εE, B = μH, J = σE) and Lorentz force, these four compact laws govern ALL classical electricity, optics, RF, and photonics!",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 8.1 — Charging parallel-plate capacitor showing conduction current I_c continuing cleanly as displacement current I_d = ∫(∂D/∂t)·dS.",
    },
    equations: [
      {
        label: "Ampere-Maxwell Curl Equation & Capacitor Displacement Current",
        latex: "\\nabla\\times\\mathbf{H} = \\mathbf{J} + \\frac{\\partial\\mathbf{D}}{\\partial t}, \\qquad I_d = \\int_S \\frac{\\partial\\mathbf{D}}{\\partial t}\\cdot d\\mathbf{S} = C\\frac{dV}{dt}",
        variables: [
          { symbol: "\\mathbf{J}", meaning: "Free conduction current density (σ E)", unit: "A/m²" },
          { symbol: "\\partial\\mathbf{D}/\\partial t", meaning: "Maxwell displacement current density", unit: "A/m²" },
          { symbol: "I_d", meaning: "Total displacement current across capacitor gap", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Express electric displacement inside parallel plate gap D = ε V / d.",
      "Differentiate with respect to time: ∂D/∂t = (ε / d) (dV/dt).",
      "Integrate over plate area A: I_d = (ε A / d) (dV/dt) = C (dV/dt).",
    ],
    workedExample: {
      title: "Capacitor Displacement Current & Conduction vs. Displacement Ratio",
      given: "(A) A C = 50.0 pF ceramic capacitor experiences a voltage ramp dV/dt = 2.00 × 10⁸ V/s. (B) Seawater (σ = 4.0 S/m, ε_r = 81) at f = 1.00 MHz (ε_0 = 8.854 × 10⁻¹² F/m).",
      required: "Gap displacement current I_d (mA) and seawater conduction-to-displacement ratio σ / (ω ε).",
      formulaLatex: "I_d = C\\frac{dV}{dt}, \\qquad \\frac{|J_c|}{|J_d|} = \\frac{\\sigma}{2\\pi f \\varepsilon_0\\varepsilon_r}",
      substitution: "I_d = (50.0 × 10⁻¹² F) × (2.00 × 10⁸ V/s);  ω ε = 2π(10⁶) × 8.854×10⁻¹² × 81 = 4.506 × 10⁻³ S/m",
      calculation: "I_d = 0.0100 A = 10.0 mA;  Ratio = 4.0 / (4.506 × 10⁻³) = 887.7 (strong conductor at 1 MHz!)",
      finalAnswer: "I_d = 10.0 mA,  Seawater σ / (ω ε) = 888 (explaining why MHz radio dies in oceans!)",
      interpretation:
        "Across the capacitor gap, 10 mA of displacement current sustains exact magnetic field continuity with the leads—while in seawater at 1 MHz, conduction currents dominate 888:1 over displacement currents, forcing submarines to use ultra-low VLF waves!",
    },
    applications: [
      "Time-harmonic phasor form turns ∂/∂t cleanly into jω: ∇×E = −jωμ H and ∇×H = (σ + jωε) E.",
      "Loss tangent tan δ = σ / (ω ε) (plus polarization damping) quantifies dielectric heating inside microwave substrates.",
    ],
    commonMistakes: [
      "Thinking physical electrons jump across the vacuum inside an ideal capacitor to create displacement current (no free charges cross the insulator—time-varying electric field ∂E/∂t IS the displacement current!).",
      "Using steady static ∮ H·dl = I_c blindly at GHz frequencies without accounting for ∂D/∂t.",
    ],
    summary: [
      "Maxwell's Displacement Current ∂D/∂t reconciles Ampere's Law with charge conservation across capacitors and empty space.",
      "The coupled curl equations (∇×E = −∂B/∂t and ∇×H = J + ∂D/∂t) form the engine of all electromagnetic radiation.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch8-q1",
        type: "numerical",
        prompt: "If a 100 pF capacitor conducts 25 mA of AC current down its copper leads at a given instant, what is total displacement current I_d flowing through the dielectric gap between its plates?",
        options: ["25 mA", "0 mA", "50 mA"],
        correctIndex: 0,
        explanation: "Continuity of total current J + ∂D/∂t forces I_d inside the gap to equal I_c in the leads identically.",
        wrongReason: "Displacement current bridges the gap seamlessly without dropping current.",
        chapterRef: "ch-08-maxwell-s-equations",
      },
      {
        id: "em-ch8-q2",
        type: "conceptual",
        prompt: "Why could electromagnetic waves NOT propagate through empty vacuum if ∂D/∂t were missing from Maxwell's equations?",
        options: [
          "Without ∂D/∂t, a changing electric field in vacuum (where J = 0) could never generate a magnetic field to sustain the wave cycle",
          "Vacuum has zero permittivity ε_0",
          "Faraday's law requires copper wires",
        ],
        correctIndex: 0,
        explanation: "Mutual regeneration between −∂B/∂t and +∂D/∂t sustains self-propagating waves in empty space.",
        wrongReason: "Check Maxwell's vacuum curl equations when ρ_v = 0 and J = 0.",
        chapterRef: "ch-08-maxwell-s-equations",
      },
      {
        id: "em-ch8-q3",
        type: "mcq",
        prompt: "Which of Maxwell's equations mathematically encodes 'magnetic monopoles do not exist'?",
        options: ["∇ · B = 0", "∇ · D = ρ_v", "∇ × E = −∂B/∂t"],
        correctIndex: 0,
        explanation: "Zero divergence of B forbids isolated magnetic north/south monopole sources.",
        wrongReason: "Gauss's electric law allows isolated electric monopoles ρ_v, whereas Gauss's magnetic law sets divergence to zero.",
        chapterRef: "ch-08-maxwell-s-equations",
      },
      {
        id: "em-ch8-q4",
        type: "numerical",
        prompt: "For a material with σ = 0.01 S/m and ε = 10⁻¹⁰ F/m, at what angular frequency ω does displacement current equal conduction current (σ / (ω ε) = 1)?",
        options: ["10⁸ rad/s (~15.9 MHz)", "10¹² rad/s", "10⁴ rad/s"],
        correctIndex: 0,
        explanation: "ω = σ / ε = 0.01 / 10⁻¹⁰ = 10⁸ rad/s (f = 15.9 MHz).",
        wrongReason: "Notice the same material behaves like a conductor well below 15.9 MHz and like a dielectric well above 15.9 MHz!",
        chapterRef: "ch-08-maxwell-s-equations",
      },
      {
        id: "em-ch8-q5",
        type: "application",
        prompt: "What physical assumption turns differential Maxwell's Equations cleanly into phasor algebraic equations?",
        options: [
          "Sinusoidal steady-state time dependence e^(+jωt), replacing ∂/∂t with jω",
          "Zero permittivity",
          "DC steady state",
        ],
        correctIndex: 0,
        explanation: "Time-harmonic phasor representation transforms partial time derivatives into complex jω multipliers.",
        wrongReason: "Applies directly to all RF/microwave sinusoidal wave problems.",
        chapterRef: "ch-08-maxwell-s-equations",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Griffiths, D. J. Introduction to Electrodynamics.",
    ],
    furtherExploration: "Proceed to Chapter 9 to combine Maxwell's two curl equations into the Electromagnetic Wave Equation and Fresnel boundary reflections.",
  },
  {
    id: "ch-09-electromagnetic-wave-propagation",
    number: 9,
    title: "Electromagnetic Wave Propagation",
    readingMinutes: 16,
    badgeTitle: "WAVE EQUATION & FRESNEL ENGINEER",
    introduction: {
      overview:
        "Taking the curl of Faraday's Law and substituting Ampere-Maxwell decouples E and H into the 3D Helmholtz Wave Equation—predicting wave speed c = 1/√(μ_0 ε_0) directly from laboratory electrical/magnetic constants and governing normal-incidence Fresnel reflections across media boundaries.",
      whyItMatters:
        "Seeing c = 1/√(μ_0 ε_0) emerge straight out of table-top permittivity and permeability measurements was one of the greatest triumphs of 19th-century physics—proving light itself is an electromagnetic wave.",
      realWorldConnection:
        "Anti-reflective camera lens coatings, stealth radar-absorbing materials, and optical fiber Fresnel loss budgets all manipulate boundary wave impedance η = √(μ/ε) cleanly.",
      prerequisites: "Chapter 8 Maxwell's curl equations.",
    },
    prerequisiteBridge:
      "Derives the wave equation directly from Chapter 8's coupled curl laws, proving c = 1/√(μ_0 ε_0) and Fresnel normal reflection (paralleling Course 09 transmission-line Γ!).",
    equationIds: ["EM-WAVE-001"],
    labPredictionPrompt:
      "Calculate the Fresnel reflection coefficient Γ and percentage of incident wave power reflected when an air wave (η_1 = 377 Ω) hits a glass wall (ε_r = 4.0) head-on.",
    learningObjectives: [
      "Derive the source-free Helmholtz Wave Equation ∇²E + k² E = 0 from Maxwell's phasor curl equations.",
      "Show that free-space wave speed c = 1 / √(μ_0 ε_0) ≈ 2.998 × 10⁸ m/s and medium speed v = c / √(μ_r ε_r).",
      "Solve normal-incidence Fresnel reflection Γ = (η_2 − η_1)/(η_2 + η_1) and transmission τ = 2 η_2 / (η_2 + η_1) across dielectric/conductor interfaces.",
      "Identify Brewster's Angle θ_B = arctan(n_2 / n_1) where parallel-polarized waves transmit with ZERO reflection!",
    ],
    foundationalConcepts: [
      "Helmholtz Wavenumber k = ω √(μ ε): lossless wave propagation constant; inside lossy conductors, complex γ = α + jβ introduces exponential attenuation α.",
      "Fresnel Normal Reflection (Γ = (η_2 − η_1)/(η_2 + η_1)): mathematically identical to Course 09 transmission-line reflection with characteristic impedance Z_0 replaced by intrinsic medium impedance η = √(μ/ε)!",
      "Brewster's Zero-Reflection Window: at oblique incidence tan θ_B = n_2 / n_1, p-polarized (TM) light passes straight through dielectric glass with 0% bounce!",
    ],
    detailedTheory: [
      {
        heading: "Deriving the Wave Equation from Maxwell's Equations",
        body: "In a source-free lossless dielectric (ρ_v = 0, J = 0), Maxwell gives ∇×E = −jωμ H and ∇×H = jωε E. Taking curl of the first: ∇×(∇×E) = −jωμ (∇×H) = −jωμ (jωε E) = ω² μ ε E. Using vector identity ∇×(∇×E) = ∇(∇·E) − ∇²E and ∇·E = 0 yields the crisp Helmholtz Wave Equation: ∇²E + k² E = 0 with wavenumber k = ω √(μ ε)! For a 1D plane wave along +z, E_x(z) = E₀⁺ e^(−j k z) travels at phase velocity v_p = ω / k = 1 / √(μ ε)!",
        assumptions: "Linear homogeneous isotropic lossless dielectric (σ = 0).",
      },
      {
        heading: "Fresnel Interface Reflection and Transmission",
        body: "When an incident plane wave in Medium 1 (η_1) strikes a flat boundary with Medium 2 (η_2) normally at z = 0, tangential E and H continuity demand E_i + E_r = E_t and (E_i − E_r)/η_1 = E_t / η_2. Solving yields reflection Γ = E_r / E_i = (η_2 − η_1)/(η_2 + η_1) and transmission τ = 1 + Γ = 2 η_2 / (η_2 + η_1). Note incident power splits cleanly via R = |Γ|² and T = 1 − |Γ|² (note: T equals (η_1/η_2)|τ|², NOT |τ|² alone!).",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 9.1 — Plane wave striking dielectric interface (η_1 → η_2) splitting into Fresnel reflected Γ and transmitted τ waves.",
    },
    equations: [
      {
        label: "Helmholtz Wave Equation, Speed of Light & Fresnel Reflection",
        latex: "\\nabla^2 \\mathbf{E} + \\omega^2\\mu\\varepsilon\\,\\mathbf{E} = 0, \\qquad c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\qquad \\Gamma = \\frac{\\eta_2 - \\eta_1}{\\eta_2 + \\eta_1}, \\qquad R = |\\Gamma|^2",
        variables: [
          { symbol: "\\eta_1, \\eta_2", meaning: "Intrinsic wave impedances √(μ/ε) of Media 1 and 2", unit: "Ω" },
          { symbol: "\\Gamma", meaning: "Fresnel electric-field reflection coefficient", unit: "dimensionless" },
          { symbol: "R", meaning: "Power reflectance fraction", unit: "fraction" },
        ],
      },
    ],
    derivationSteps: [
      "Compute Medium 2 intrinsic impedance η_2 = η_0 / √ε_r = 377.0 / √4.0 = 188.5 Ω.",
      "Substitute η_1 = 377.0 Ω and η_2 = 188.5 Ω into Fresnel Γ = (η_2 − η_1)/(η_2 + η_1).",
      "Square |Γ| for reflected power fraction R and subtract from 1.00 for transmitted power fraction T = 1 − R.",
    ],
    workedExample: {
      title: "Normal-Incidence Fresnel Reflection Off a Glass Radome",
      given: "A 100 W/m² plane electromagnetic wave traveling in air (η_1 = 377.0 Ω) strikes a thick lossless dielectric glass wall (ε_r = 4.00, μ_r = 1.0) at normal incidence.",
      required: "Glass impedance η_2 (Ω), Fresnel reflection coefficient Γ, reflected power density, and transmitted power density into glass.",
      formulaLatex: "\\eta_2 = \\frac{377.0}{\\sqrt{4.00}}, \\qquad \\Gamma = \\frac{\\eta_2 - 377.0}{\\eta_2 + 377.0}, \\qquad S_{\\text{refl}} = |\\Gamma|^2 S_{\\text{inc}}",
      substitution: "η_2 = 377.0 / 2.00 = 188.5 Ω;  Γ = (188.5 − 377.0) / (188.5 + 377.0) = −188.5 / 565.5",
      calculation: "Γ = −0.3333 (−1/3);  R = |Γ|² = 1/9 = 11.11% → S_refl = 11.11 W/m²;  S_trans = 100 − 11.11 = 88.89 W/m²",
      finalAnswer: "η_2 = 188.5 Ω,  Γ = −1/3,  11.1% Reflected (11.1 W/m²),  88.9% Transmitted (88.9 W/m²)",
      interpretation:
        "Even clear glass reflects ~11% per air-dielectric face at ε_r = 4—which is why radomes and camera lenses apply quarter-wave λ_g/4 anti-reflection layers of √(η_1 η_2)!",
    },
    applications: [
      "Anti-reflective coatings on solar cells and glasses apply a λ_g/4 layer with refractive index n_c = √(n_1 n_2)—exact optical analog of Course 09's quarter-wave transformer!",
      "Brewster-angle laser windows tilt glass panes at arctan(1.5) = 56.3° so intra-cavity polarized beams pass with zero bounce loss.",
    ],
    commonMistakes: [
      "Computing transmitted power fraction as |τ|² instead of 1 − |Γ|² (forgetting η_1 / η_2 impedance scaling inside Poynting flux S = |E|² / (2 η)!).",
      "Forgetting the negative sign of Γ when bouncing off a denser (lower-η) medium—meaning electric field E flips 180° upon reflecting off glass or metal!",
    ],
    summary: [
      "Maxwell's curl equations unite into the Helmholtz Wave Equation propagating at 1/√(μ ε).",
      "Dielectric boundaries reflect |Γ|² power identically to transmission-line impedance steps.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch9-q1",
        type: "numerical",
        prompt: "Using μ_0 = 4π × 10⁻⁷ H/m and ε_0 = 8.854 × 10⁻¹² F/m, what fundamental physical constant equals 1 / √(μ_0 ε_0)?",
        options: ["Speed of light in vacuum c ≈ 2.998 × 10⁸ m/s", "Free-space impedance 377 Ω", "Planck's constant"],
        correctIndex: 0,
        explanation: "1 / √(4π×10⁻⁷ × 8.854×10⁻¹²) = 2.9979 × 10⁸ m/s.",
        wrongReason: "√(μ_0 / ε_0) equals 377 Ω, whereas 1/√(μ_0 ε_0) equals speed c.",
        chapterRef: "ch-09-electromagnetic-wave-propagation",
      },
      {
        id: "em-ch9-q2",
        type: "numerical",
        prompt: "Light in air (refractive index n_1 = 1.0) hits typical window glass (n_2 = 1.5, so η_2 = η_0 / 1.5) normally. What percentage of power reflects off ONE face?",
        options: ["4.0%", "20.0%", "50.0%"],
        correctIndex: 0,
        explanation: "Γ = (1/1.5 − 1)/(1/1.5 + 1) = (1 − 1.5)/(1 + 1.5) = −0.5 / 2.5 = −0.20 → R = (−0.20)² = 0.040 = 4.0%!",
        wrongReason: "Square the Fresnel reflection coefficient (n_1 − n_2)/(n_1 + n_2).",
        chapterRef: "ch-09-electromagnetic-wave-propagation",
      },
      {
        id: "em-ch9-q3",
        type: "conceptual",
        prompt: "When a plane wave in air reflects normally off a perfect copper mirror (η_2 → 0), what is the reflection coefficient Γ and standing-wave field right AT the metal surface?",
        options: [
          "Γ = −1, so reflected E cancels incident E cleanly to zero tangential field at the metal",
          "Γ = +1, doubling tangential E at the metal",
          "Γ = 0",
        ],
        correctIndex: 0,
        explanation: "Boundary condition E_tan = 0 on perfect conductors forces 180° phase inversion Γ = −1.",
        wrongReason: "Note magnetic field H doubles at the short-circuit mirror while E drops to 0!",
        chapterRef: "ch-09-electromagnetic-wave-propagation",
      },
      {
        id: "em-ch9-q4",
        type: "mcq",
        prompt: "At Brewster's Angle θ_B = arctan(n_2 / n_1), which polarization reflects ZERO power off a flat glass boundary?",
        options: [
          "Parallel / TM polarization (E-vector lies in the plane of incidence)",
          "Perpendicular / TE polarization",
          "Both polarizations reflect 100%",
        ],
        correctIndex: 0,
        explanation: "At Brewster's angle, refracted dipole oscillation aligns straight along the reflected ray axis—radiating zero wave back!",
        wrongReason: "Polarized sunglasses block horizontal TE road glare cleanly near Brewster's angle (~53° for water).",
        chapterRef: "ch-09-electromagnetic-wave-propagation",
      },
      {
        id: "em-ch9-q5",
        type: "application",
        prompt: "What happens to a radar wave's wavelength λ inside a fiberglass radome of ε_r = 4.0 at fixed 10 GHz frequency?",
        options: ["Halves (λ / 2)", "Doubles (2 λ)", "Stays unchanged"],
        correctIndex: 0,
        explanation: "λ_diel = λ_0 / √ε_r = λ_0 / √4 = λ_0 / 2.",
        wrongReason: "Frequency stays fixed across boundaries while speed and wavelength shrink by √ε_r.",
        chapterRef: "ch-09-electromagnetic-wave-propagation",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 10 to complete Electromagnetics with TEM polarization, Poynting energy flux S = E × H, and electromagnetic power conservation.",
  },
  {
    id: "ch-10-plane-waves-poynting-vector-and-t",
    number: 10,
    title: "Plane Waves, Poynting Vector and TEM Waves",
    readingMinutes: 15,
    badgeTitle: "POYNTING ENERGY ARCHITECT",
    introduction: {
      overview:
        "Uniform plane waves in unbounded space are Transverse Electromagnetic (TEM): Electric field E, Magnetic field H, and travel vector k̂ form a mutually perpendicular right-handed triad locking E/H = η while transporting directional electromagnetic power quantified by Poynting's Vector S = E × H.",
      whyItMatters:
        "Every solar irradiance rating, laser safety standard, wireless EIRP exposure limit (W/m²), and microwave oven heating rate relies directly on time-averaged Poynting flux S_avg.",
      realWorldConnection:
        "RF safety engineers calculate minimum safe standoff distances around cellular towers by integrating S_avg = |E_0|² / (2 η_0) against FCC maximum permissible exposure limits (10 W/m²).",
      prerequisites: "Chapter 9 Helmholtz waves and intrinsic impedance η.",
    },
    prerequisiteBridge:
      "Concludes Course 12 by deriving energy flow S = E × H across Chapter 9's TEM waves—bridging directly into Course 09/10 microwave links and Course 16 Photonics.",
    equationIds: ["EM-POYNT-001"],
    labPredictionPrompt:
      "Calculate magnetic field amplitude H_0 (µA/m) and time-averaged power density S_avg (µW/m²) of a free-space TEM radio wave measuring E_0 = 0.20 V/m peak.",
    learningObjectives: [
      "Verify right-hand TEM triad alignment: Ê × Ĥ = k̂ and H = (1/η) (k̂ × E).",
      "Derive Poynting's Energy Conservation Theorem from Maxwell's curl equations.",
      "Compute instantaneous S(t) = E(t) × H(t) and time-averaged power flux S_avg = ½ Re(E × H*) = |E_0|² / (2 η) = ½ η |H_0|² (W/m²).",
      "Relate electromagnetic radiation pressure p_rad = S_avg / c (absorption) or 2 S_avg / c (reflection) to solar sails and laser tweezers.",
    ],
    foundationalConcepts: [
      "Right-Hand TEM Triad (Ê × Ĥ = k̂): knowing propagation k̂ and electric polarization Ê uniquely fixes magnetic field direction Ĥ and magnitude |H| = |E|/η instantly!",
      "Poynting Power Density S = E × H (W/m²): points strictly along energy flow; integrating ∮ S · dS over a volume tracks net power leaving or entering.",
      "Time-Averaged Phasor Flux S_avg = ½ Re(E × H*): in lossless media, E and H oscillate in exact phase, giving peak flux twice the average flux and mean density |E_0|² / (2 η).",
    ],
    detailedTheory: [
      {
        heading: "TEM Field Orthogonality and Phasor Relations",
        body: "For a uniform plane wave traveling along +ẑ with E(z,t) = E_0 cos(ω t − k z) x̂, plugging directly into ∇×E = −∂B/∂t forces H(z,t) = (E_0 / η) cos(ω t − k z) ŷ! Notice three immutable TEM signatures: (1) E ⊥ H ⊥ ẑ; (2) Ê × Ĥ = +ẑ; (3) E and H peak together in phase in lossless media with ratio E/H = η (in lossy media, complex η makes H lag E slightly in phase!).",
        assumptions: "Uniform monochromatic TEM plane wave in lossless isotropic space.",
      },
      {
        heading: "Poynting's Theorem and Average Power Flux",
        body: "Dotting E with Ampere-Maxwell and subtracting H dotted with Faraday gives ∇·(E × H) = −E·J − ∂/∂t (½ ε E² + ½ μ H²)—proving that inward flux of Poynting Vector S = E × H either heats resistive currents (E·J) or increases stored electric/magnetic energy! For sinusoidal waves, instantaneous S(t) = (|E_0|² / η) cos²(ωt − kz) ẑ averages cleanly over one period via ⟨cos²⟩ = ½ to S_avg = ½ Re(E × H*) = |E_0|² / (2 η_0) ẑ.",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 10.1 — Orthogonal TEM E(x̂), H(ŷ), and Poynting energy flux S = E × H (ẑ) propagating in phase.",
    },
    equations: [
      {
        label: "TEM Field Ratio & Time-Averaged Poynting Vector",
        latex: "\\mathbf{H} = \\frac{1}{\\eta}(\\hat{k}\\times\\mathbf{E}), \\qquad \\mathbf{S}_{\\text{avg}} = \\frac{1}{2}\\operatorname{Re}(\\mathbf{E}\\times\\mathbf{H}^*) = \\frac{|E_0|^2}{2\\eta}\\hat{k}",
        variables: [
          { symbol: "\\hat{k}", meaning: "Unit propagation direction vector", unit: "dimensionless" },
          { symbol: "E_0", meaning: "Peak electric field amplitude", unit: "V/m" },
          { symbol: "\\mathbf{S}_{\\text{avg}}", meaning: "Time-averaged electromagnetic power density", unit: "W/m²" },
        ],
      },
    ],
    derivationSteps: [
      "Divide peak electric field E_0 = 0.20 V/m by free-space impedance η_0 = 376.7 Ω to get peak magnetic field H_0.",
      "Apply right-hand rule Ê × Ĥ = k̂ to verify directional orientation.",
      "Evaluate S_avg = E_0² / (2 η_0) in W/m² (converting to µW/m²).",
    ],
    workedExample: {
      title: "Far-Field Radio TEM Wave H-Field & Poynting Power Density",
      given: "A 100 MHz FM broadcast TEM plane wave propagates along +ẑ in free space (η_0 = 376.7 Ω) with linearly polarized electric field E = 0.200 cos(ωt − kz) x̂ V/m.",
      required: "Magnetic field vector H(z, t) (µA/m) and time-averaged Poynting power flux S_avg (µW/m²).",
      formulaLatex: "H_0 = \\frac{0.200}{376.7}, \\qquad S_{\\text{avg}} = \\frac{(0.200)^2}{2 \\times 376.7}",
      substitution: "x̂ × ŷ = +ẑ → H points along +ŷ;  E_0² = 0.0400",
      calculation: "H_0 = 5.309 × 10⁻⁴ A/m = 531 µA/m;  S_avg = 0.0400 / 753.4 = 5.309 × 10⁻⁵ W/m² = 53.1 µW/m²",
      finalAnswer: "H = 531 cos(ωt − kz) ŷ µA/m,  S_avg = 53.1 µW/m² (+ẑ)",
      interpretation:
        "Even a fairly strong 200 mV/m FM broadcast wave carries just 53 microwatts per square meter—highlighting how sensitive microvolt radio receivers must be!",
    },
    applications: [
      "Sunlight at Earth's orbit delivers S_avg ≈ 1,361 W/m², corresponding to peak sunlight electric field E_0 = √(2 × 377 × 1361) ≈ 1,013 V/m!",
      "Laser safety and RF SAR compliance evaluate S_avg directly against thermal tissue absorption thresholds.",
    ],
    commonMistakes: [
      "Forgetting the factor of 1/2 in |E_0|² / (2 η) when using PEAK amplitude E_0 (if given RMS field E_rms, drop the 1/2 → E_rms² / η!).",
      "Forgetting to conjugate H* inside phasor Poynting formula ½ Re(E × H*), which cancels spatial propagation phase e^(−jkz) · e^(+jkz) = 1 cleanly.",
    ],
    summary: [
      "In lossless TEM waves, E, H, and propagation k̂ form an orthogonal right-handed triad locked by E/H = η.",
      "Poynting's vector S_avg = |E_0|² / (2 η) quantifies electromagnetic power flow per unit area in W/m².",
    ],
    knowledgeCheck: [
      {
        id: "em-ch10-q1",
        type: "numerical",
        prompt: "If sunlight hits a solar panel at intensity S_avg = 1,000 W/m² in air (η_0 = 377 Ω), what is the approximate PEAK electric field E_0 of the sunlight wave?",
        options: ["~868 V/m", "~377 V/m", "~614 V/m"],
        correctIndex: 0,
        explanation: "E_0 = √(2 η_0 S_avg) = √(2 × 377 × 1000) = √754,000 = 868.3 V/m.",
        wrongReason: "Remember factor 2 in S_avg = E_0² / (2 η_0) for peak amplitude.",
        chapterRef: "ch-10-plane-waves-poynting-vector-and-t",
      },
      {
        id: "em-ch10-q2",
        type: "conceptual",
        prompt: "A plane wave propagates along +ŷ with electric field pointing +ẑ. Which direction MUST its magnetic field H point?",
        options: ["+x̂ (since ẑ × x̂ = +ŷ)", "−x̂", "+ŷ"],
        correctIndex: 0,
        explanation: "Right-hand cross product Ê × Ĥ = k̂ → ẑ × (+x̂) = +ŷ.",
        wrongReason: "Verify cyclic Cartesian triad: x̂ × ŷ = ẑ, ŷ × ẑ = x̂, ẑ × x̂ = ŷ.",
        chapterRef: "ch-10-plane-waves-poynting-vector-and-t",
      },
      {
        id: "em-ch10-q3",
        type: "mcq",
        prompt: "In a lossless TEM plane wave, how does the average energy stored in the electric field (½ ε E²) compare to the average energy stored in the magnetic field (½ μ H²)?",
        options: [
          "Strictly equal (50% electric, 50% magnetic)",
          "100% electric",
          "Magnetic holds 377× more energy",
        ],
        correctIndex: 0,
        explanation: "Substituting H = E / √(μ/ε) into ½ μ H² yields ½ μ (E² ε/μ) = ½ ε E² identically!",
        wrongReason: "Energy equipartition holds identically between E and H in every free TEM wave.",
        chapterRef: "ch-10-plane-waves-poynting-vector-and-t",
      },
      {
        id: "em-ch10-q4",
        type: "conceptual",
        prompt: "Why does the phasor Poynting formula S_avg = ½ Re(E × H*) use the complex conjugate H*?",
        options: [
          "To cancel opposite spatial/temporal phase terms e^(−jkz) · e^(+jkz) = 1 when computing time-averaged real power",
          "To double reactive power",
          "Because H is always imaginary",
        ],
        correctIndex: 0,
        explanation: "Conjugating H ensures real power averages ⟨cos(ωt + α) cos(ωt + β)⟩ = ½ cos(α − β) cleanly.",
        wrongReason: "Standard AC power P = ½ Re(V I*) uses the exact same conjugation rule!",
        chapterRef: "ch-10-plane-waves-poynting-vector-and-t",
      },
      {
        id: "em-ch10-q5",
        type: "application",
        prompt: "Even if a DC battery connects to a resistive load through copper wires, where does Poynting's Theorem say electrical energy ACTUALLY flows from battery to resistor?",
        options: [
          "Through the surrounding electromagnetic E × H fields outside/around the wires entering radially into the resistor",
          "Strictly inside the copper center core",
          "Backwards from resistor to battery",
        ],
        correctIndex: 0,
        explanation: "Around a wire carrying DC current (azimuthal H) at voltage V (radial E toward return wire), S = E × H points straight down the space OUTSIDE the wire!",
        wrongReason: "Poynting flux enters radially inward along the wire surface where E·J heats the resistor.",
        chapterRef: "ch-10-plane-waves-poynting-vector-and-t",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Griffiths, D. J. Introduction to Electrodynamics.",
    ],
    furtherExploration:
      "Continue to LAB-12 Electromagnetics to visualize 3D Coulomb vectors, Faraday flux loops, and propagating E/H TEM waves.",
  },
];
