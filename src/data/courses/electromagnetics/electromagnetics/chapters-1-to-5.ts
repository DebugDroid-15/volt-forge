import { ChapterContent } from "@/types/learning";

export const EM_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-vector-analysis-for-electromagnet",
    number: 1,
    title: "Vector Analysis for Electromagnetics",
    readingMinutes: 16,
    badgeTitle: "VECTOR CALCULUS SPECIALIST",
    introduction: {
      overview:
        "Electric and magnetic phenomena are 3D vector fields distributed across space rather than scalar voltages on circuit wires. Gradient, Divergence, and Curl operators—paired with Cylindrical and Spherical coordinates—form the exact language of Maxwell's Equations.",
      whyItMatters:
        "Every wave equation, coaxial boundary condition, and antenna radiation integral relies on picking the right coordinate symmetry and converting volume integrals into surface/line integrals via Divergence and Stokes' theorems.",
      realWorldConnection:
        "Finite-element electromagnetic solvers (HFSS, CST) discretize ∇·D and ∇×E directly over tetrahedral 3D meshes to predict PCB crosstalk and radar scattering.",
      prerequisites: "Multivariable calculus (partial derivatives and dot/cross products).",
    },
    prerequisiteBridge:
      "Establishes the 3D vector calculus foundation for School E (Electromagnetics & Automation), supporting Chapters 2–10 field laws.",
    equationIds: ["EM-VEC-001"],
    labPredictionPrompt:
      "Compute the electrostatic field vector E = −∇V at point (2, 1) m from potential function V(x, y) = 3x²y − 4y.",
    learningObjectives: [
      "Perform vector dot/cross products and unit-vector projections cleanly across Cartesian, Cylindrical (ρ, φ, z), and Spherical (r, θ, φ) systems.",
      "Interpret Gradient ∇V physically (direction and steepness of fastest scalar climb; E = −∇V points downhill).",
      "Interpret Divergence ∇·F (net outward flux per unit volume = source density) and Curl ∇×F (local rotational circulation).",
      "Apply the Divergence Theorem (∮ F·dS = ∫ (∇·F) dv) and Stokes' Theorem (∮ F·dl = ∫ (∇×F)·dS).",
    ],
    foundationalConcepts: [
      "Gradient (∇V): maps a scalar potential field V(x,y,z) into a vector pointing toward maximum rate of increase; negative gradient (−∇V) drives charges downhill.",
      "Divergence (∇·F): scalar measure of source/sink strength; zero divergence (∇·B = 0) proves magnetic field lines ALWAYS form closed loops without isolated magnetic monopoles.",
      "Curl (∇×F): vector circulation axis; zero curl (∇×E = 0 in electrostatics) makes line integrals path-independent conservative potentials.",
    ],
    detailedTheory: [
      {
        heading: "Del Operator: Gradient, Divergence, and Curl",
        body: "In Cartesian coordinates, ∇ = x̂(∂/∂x) + ŷ(∂/∂y) + ẑ(∂/∂z). Operating on scalar V gives vector ∇V. Dotting ∇·F = ∂F_x/∂x + ∂F_y/∂y + ∂F_z/∂z measures outward flux per infinitesimal cube volume. Crossing ∇×F yields local swirl around each axis. Two universal vector identities hold identically for every smooth field: ∇·(∇×F) = 0 (divergence of a curl vanishes) and ∇×(∇V) = 0 (curl of a gradient vanishes).",
        assumptions: "Smooth differentiable scalar and vector fields in Euclidean 3D space.",
      },
      {
        heading: "Integral Theorems and Coordinate Symmetry",
        body: "Choosing Cylindrical coordinates (ρ, φ, z) aligns effortlessly with coaxial cables and infinite wires, while Spherical coordinates (r, θ, φ) align with point charges and far-field antennas. Remember unit vectors ρ̂, φ̂, r̂, θ̂ rotate with position (unlike constant x̂, ŷ, ẑ), introducing metric factors inside Cylindrical/Spherical divergence and curl! Divergence Theorem bridges Gauss's flux integrals to differential charge density; Stokes' Theorem bridges Faraday/Ampere line loops to differential curl.",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 1.1 — Cartesian gradient downhill vector E = −∇V alongside Divergence flux cube and Stokes circulation loop.",
    },
    equations: [
      {
        label: "Cartesian Gradient, Divergence & Curl",
        latex: "\\nabla V = \\frac{\\partial V}{\\partial x}\\hat{x} + \\frac{\\partial V}{\\partial y}\\hat{y} + \\frac{\\partial V}{\\partial z}\\hat{z}, \\qquad \\nabla\\cdot\\mathbf{F} = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}",
        variables: [
          { symbol: "V", meaning: "Scalar potential field", unit: "V" },
          { symbol: "\\mathbf{F}", meaning: "3D vector field", unit: "field units" },
          { symbol: "\\nabla V", meaning: "Spatial gradient vector", unit: "V/m" },
        ],
      },
    ],
    derivationSteps: [
      "Take partial derivatives of scalar potential V(x,y) = 3x²y − 4y: ∂V/∂x = 6xy and ∂V/∂y = 3x² − 4.",
      "Apply E = −∇V = −(6xy x̂ + (3x² − 4) ŷ).",
      "Evaluate at (x, y) = (2, 1) m and compute vector magnitude √(E_x² + E_y²).",
    ],
    workedExample: {
      title: "Electric Field Extraction from 2D Electrostatic Potential",
      given: "An electrostatic scalar potential in a region is V(x, y) = 3x²y − 4y (volts, x and y in meters).",
      required: "Electric field vector E = −∇V and field magnitude |E| at point P(2.0 m, 1.0 m).",
      formulaLatex: "\\mathbf{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{x} + \\frac{\\partial V}{\\partial y}\\hat{y}\\right)",
      substitution: "∂V/∂x = 6(2)(1) = 12 V/m;  ∂V/∂y = 3(2)² − 4 = 12 − 4 = 8 V/m",
      calculation: "E = −12 x̂ − 8 ŷ V/m;  |E| = √((−12)² + (−8)²) = √(144 + 64) = √208 = 14.42 V/m",
      finalAnswer: "E = −12 x̂ − 8 ŷ V/m,  |E| = 14.42 V/m",
      interpretation:
        "Even though scalar potential is positive (V(2,1) = 8 V), positive test charges accelerate strictly downhill along −12 x̂ − 8 ŷ toward lower potential.",
    },
    applications: [
      "Poisson's solver ∇²V = −ρ/ε inside TCAD semiconductor simulators (LAB-02) computes internal electric fields cleanly from scalar potential V.",
      "Checking ∇·B = 0 and ∇×E = 0 catches non-physical field approximations immediately.",
    ],
    commonMistakes: [
      "Omitting the minus sign in E = −∇V (electric field points from HIGH potential toward LOW potential!).",
      "Taking simple partial derivatives ∂F_ρ/∂ρ directly in Cylindrical/Spherical divergence without including metric scale factors (1/ρ)(∂(ρ F_ρ)/∂ρ).",
    ],
    summary: [
      "Gradient maps scalar potentials to vector slopes; Divergence measures local flux sources; Curl measures local circulation.",
      "Divergence and Stokes' theorems translate seamlessly between differential point laws and macroscopic integral boundary laws.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch1-q1",
        type: "numerical",
        prompt: "Given scalar potential V(x, y, z) = 5 x − 3 y + 2 z (V), what is electric field vector E = −∇V everywhere?",
        options: ["−5 x̂ + 3 ŷ − 2 ẑ V/m", "5 x̂ − 3 ŷ + 2 ẑ V/m", "4 V/m scalar"],
        correctIndex: 0,
        explanation: "∇V = 5 x̂ − 3 ŷ + 2 ẑ; negating gives E = −5 x̂ + 3 ŷ − 2 ẑ V/m.",
        wrongReason: "Remember BOTH that gradient outputs a vector AND E = −∇V negates every component.",
        chapterRef: "ch-01-vector-analysis-for-electromagnet",
      },
      {
        id: "em-ch1-q2",
        type: "conceptual",
        prompt: "What does ∇·B = 0 imply physically about magnetic field lines everywhere in the universe?",
        options: [
          "Isolated magnetic monopoles do not exist; magnetic flux lines always form closed continuous loops",
          "Magnetic fields cannot exert force",
          "Magnetic fields point strictly radially outward from charges",
        ],
        correctIndex: 0,
        explanation: "Zero divergence everywhere means net magnetic flux out of any closed volume is always identically zero.",
        wrongReason: "Only electric fields diverge outward from isolated point charges (∇·D = ρ_v).",
        chapterRef: "ch-01-vector-analysis-for-electromagnet",
      },
      {
        id: "em-ch1-q3",
        type: "mcq",
        prompt: "Which theorem converts a closed surface flux integral ∮_S F · dS directly into a volume integral ∫_v (∇·F) dv?",
        options: ["Divergence Theorem (Gauss-Ostrogradsky)", "Stokes' Theorem", "Lorentz Force Law"],
        correctIndex: 0,
        explanation: "Divergence Theorem links closed surface flux to enclosed volume divergence.",
        wrongReason: "Stokes' Theorem links closed LINE loop integrals to open SURFACE curl integrals.",
        chapterRef: "ch-01-vector-analysis-for-electromagnet",
      },
      {
        id: "em-ch1-q4",
        type: "conceptual",
        prompt: "Why is ∇×(∇V) ALWAYS identically equal to zero for any smooth scalar potential V?",
        options: [
          "Cross-partials commute (∂²V/∂x∂y = ∂²V/∂y∂x), making electrostatic work around any closed loop identically zero",
          "Because V is constant everywhere",
          "Because curl only acts on scalars",
        ],
        correctIndex: 0,
        explanation: "Conservative gradient fields have zero circulation (irrotational).",
        wrongReason: "That exact identity underpins Kirchhoff's Voltage Law around closed static loops!",
        chapterRef: "ch-01-vector-analysis-for-electromagnet",
      },
      {
        id: "em-ch1-q5",
        type: "application",
        prompt: "Which coordinate system matches the symmetry of a long straight coaxial cable cleanly?",
        options: ["Cylindrical (ρ, φ, z)", "Spherical (r, θ, φ)", "Cartesian (x, y, z)"],
        correctIndex: 0,
        explanation: "Inner/outer cylinder boundaries sit at constant radial coordinate ρ = a and ρ = b.",
        wrongReason: "Spherical coordinates suit point charges and spherical antennas.",
        chapterRef: "ch-01-vector-analysis-for-electromagnet",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 2 to apply vector superposition to stationary point, line, and surface charges via Coulomb's Law.",
  },
  {
    id: "ch-02-electrostatics-and-coulomb-s-law",
    number: 2,
    title: "Electrostatics and Coulomb's Law",
    readingMinutes: 15,
    badgeTitle: "COULOMB SUPERPOSITION ANALYST",
    introduction: {
      overview:
        "Stationary electric charges exert inverse-square central forces across space—governed experimentally by Coulomb's Law and combined linearly by Vector Superposition across discrete charges, line filaments, and planar sheets.",
      whyItMatters:
        "Understanding how vector components cancel or reinforce across symmetric charge distributions explains why infinite sheets create constant distance-independent fields while dipoles fall off steeply as 1/r³.",
      realWorldConnection:
        "Inkjet droplet deflection plates, MEMS electrostatic actuators, and semiconductor ion-beam optics steer charged particles deterministically using Coulomb force F = q E.",
      prerequisites: "Chapter 1 3D unit vectors and coordinate superposition.",
    },
    prerequisiteBridge:
      "Applies Chapter 1 vector addition to Coulomb's inverse-square force and continuous charge-density integration.",
    equationIds: ["EM-COUL-001"],
    labPredictionPrompt:
      "Determine the net electric field vector at the midpoint (0, 0) between equal and opposite +4.0 nC and −4.0 nC charges placed 20 cm apart.",
    learningObjectives: [
      "State Coulomb's Law in vector form: F_12 = [Q_1 Q_2 / (4π ε_0 R²)] R̂_12.",
      "Define Electric Field Intensity E = F / q_test (V/m = N/C) independent of test-charge magnitude.",
      "Apply linear vector superposition across multiple discrete point charges without mixing scalar magnitudes.",
      "Formulate integral electric field expressions for continuous line (ρ_L), surface (ρ_s), and volume (ρ_v) charge distributions.",
    ],
    foundationalConcepts: [
      "Inverse-Square Vector Law: force points strictly along the line joining charges—repulsive for same-sign products, attractive for opposite signs.",
      "Electric Field Intensity E: force per unit positive test charge (1 / (4π ε_0) ≈ 8.988 × 10⁹ N·m²/C²); vector directions from positive sources point radially outward, and inward toward negative sinks.",
      "Dipole 1/r³ Asymptote: equal +Q and −Q separated by tiny distance d cancel largely at far distances r ≫ d, leaving faster 1/r³ decay than isolated 1/r² monopoles.",
    ],
    detailedTheory: [
      {
        heading: "Vector Coulomb Force and Field Superposition",
        body: "For charge Q_1 at position r_1 and field point P at r, separation vector is R = r − r_1 with magnitude R = |R| and unit vector R̂ = R / R. Electric field contributed by Q_1 is E_1 = [Q_1 / (4π ε_0 R²)] R̂ = [Q_1 / (4π ε_0 R³)] R (note R³ in denominator when writing full vector R!). Total field from N discrete charges sums vectorially: E_total = ∑ E_i.",
        assumptions: "Stationary point charges in infinite vacuum (ε = ε_0 = 8.854 × 10⁻¹² F/m).",
      },
      {
        heading: "Continuous Charge Densities and Symmetry Cancellation",
        body: "Macroscopic conductors and semiconductor depletion zones hold continuous charge densities: linear ρ_L (C/m), surface ρ_s (C/m²), and volume ρ_v (C/m³). Integrating dE = [dq / (4π ε_0 R²)] R̂ across an infinite uniform line yields radial 1/ρ dependence, while integrating an infinite uniform flat sheet ρ_s yields constant E = (ρ_s / (2 ε_0)) n̂—independent of height above the sheet because lateral components cancel identically!",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 2.1 — Electrostatic dipole vector superposition at midpoint showing constructive addition of +Q push and −Q pull.",
    },
    equations: [
      {
        label: "Vector Coulomb Electric Field & Electrostatic Force",
        latex: "\\mathbf{E}(\\mathbf{r}) = \\sum_{i=1}^N \\frac{Q_i}{4\\pi\\varepsilon_0}\\frac{\\mathbf{r} - \\mathbf{r}_i}{|\\mathbf{r} - \\mathbf{r}_i|^3}, \\qquad \\mathbf{F} = q\\,\\mathbf{E}",
        variables: [
          { symbol: "Q_i", meaning: "Source point charge", unit: "C" },
          { symbol: "\\varepsilon_0", meaning: "Free-space permittivity (8.854 × 10⁻¹²)", unit: "F/m" },
          { symbol: "\\mathbf{E}", meaning: "Electric field intensity vector", unit: "V/m (N/C)" },
        ],
      },
    ],
    derivationSteps: [
      "Identify separation vector from Q_1 = +4.0 nC at (−0.10, 0) to origin (0,0): R_1 = +0.10 x̂ m (points +x).",
      "Identify separation vector from Q_2 = −4.0 nC at (+0.10, 0) to origin (0,0): R_2 = −0.10 x̂ m; since Q_2 < 0, E_2 points opposite R_2 → ALSO +x̂!",
      "Add equal contributions E_1 + E_2 along +x̂ cleanly.",
    ],
    workedExample: {
      title: "Midpoint Electric Field of an Electrostatic Dipole Pair",
      given: "Point charge Q_1 = +4.00 nC sits at x = −0.10 m and Q_2 = −4.00 nC sits at x = +0.10 m in vacuum (k = 1/(4π ε_0) = 8.988 × 10⁹ N·m²/C²).",
      required: "Net electric field vector E at the midpoint origin (0, 0) and force on a proton (q = +1.602 × 10⁻¹⁹ C) placed there.",
      formulaLatex: "\\mathbf{E}(0) = \\frac{k Q_1}{0.10^2}\\hat{x} + \\frac{k |Q_2|}{0.10^2}\\hat{x}",
      substitution: "|E_1| = (8.988×10⁹ × 4.00×10⁻⁹) / 0.01 = 3,595.2 V/m (+x̂);  |E_2| = 3,595.2 V/m (+x̂)",
      calculation: "E_total = 2 × 3,595.2 = 7,190.4 x̂ V/m (7.19 kV/m);  F_proton = 1.602×10⁻¹⁹ × 7,190.4 = 1.152 × 10⁻¹⁵ N (+x̂)",
      finalAnswer: "E(0) = +7.19 kV/m x̂,  Proton Force = 1.15 × 10⁻¹⁵ N (+x̂)",
      interpretation:
        "Although equal opposite charges would cancel if sitting at the same point, at the midpoint BOTH the positive charge pushes rightward AND the negative charge pulls rightward—doubling the field!",
    },
    applications: [
      "CRT oscilloscopes and ion implanters (LAB-01) accelerate and steer ion beams linearly using uniform electrostatic parallel plates.",
      "Far-field molecular dipoles decay as 1/r³, explaining why van der Waals forces are short-range compared to 1/r² ionic bonds.",
    ],
    commonMistakes: [
      "Adding scalar magnitudes E_1 + E_2 blindly without checking signs/directions (for equal +4 nC and +4 nC charges, midpoint fields CANCEL to zero!).",
      "Forgetting to square distance r in the denominator (confusing E ∝ 1/r² with scalar potential V ∝ 1/r).",
    ],
    summary: [
      "Electric fields sum linearly as 3D vectors pushed away from positive charges and pulled toward negative charges.",
      "Continuous line and sheet integrations leverage symmetry to collapse 3D integrals cleanly.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch2-q1",
        type: "numerical",
        prompt: "If distance r from an isolated point charge triples (3×), by what factor does electric field magnitude |E| change?",
        options: ["Drops by 9× (1/9)", "Drops by 3×", "Drops by 27×"],
        correctIndex: 0,
        explanation: "Coulomb field obeys 1/r² → (1/3)² = 1/9.",
        wrongReason: "Potential V scales as 1/r, whereas field E scales as 1/r².",
        chapterRef: "ch-02-electrostatics-and-coulomb-s-law",
      },
      {
        id: "em-ch2-q2",
        type: "conceptual",
        prompt: "Two IDENTICAL +5 nC point charges sit at x = −1 m and x = +1 m. What is the net electric field at midpoint x = 0?",
        options: ["0 V/m (exact vector cancellation)", "Twice a single charge's field", "Infinite"],
        correctIndex: 0,
        explanation: "Left +5 nC pushes +x̂ while right +5 nC pushes −x̂ with equal magnitude, canceling identically.",
        wrongReason: "Notice scalar potential V at x = 0 is nonzero (+90 V), even while vector field E = 0!",
        chapterRef: "ch-02-electrostatics-and-coulomb-s-law",
      },
      {
        id: "em-ch2-q3",
        type: "mcq",
        prompt: "Which geometric charge distribution produces a uniform electric field E = ρ_s / (2 ε_0) independent of distance above it?",
        options: [
          "An infinite flat sheet of uniform surface charge density ρ_s",
          "A single isolated point charge",
          "An infinite thin wire",
        ],
        correctIndex: 0,
        explanation: "Moving farther from an infinite sheet puts wider angular rings within view, exactly offsetting 1/r² drop.",
        wrongReason: "Point charges decay as 1/r² and infinite lines decay as 1/ρ.",
        chapterRef: "ch-02-electrostatics-and-coulomb-s-law",
      },
      {
        id: "em-ch2-q4",
        type: "conceptual",
        prompt: "What direction does an electron (q = −e) accelerate when placed inside a uniform electric field pointing +x̂?",
        options: ["Along −x̂ (opposite to E)", "Along +x̂", "Perpendicular along +ŷ"],
        correctIndex: 0,
        explanation: "Since F = q E and q = −e < 0, force points strictly opposite to electric field direction.",
        wrongReason: "Electric field direction traces force on a POSITIVE test charge.",
        chapterRef: "ch-02-electrostatics-and-coulomb-s-law",
      },
      {
        id: "em-ch2-q5",
        type: "application",
        prompt: "In Coulomb's vector expression Q/(4π ε_0 R³) · R, why is R raised to the THIRD power in the denominator?",
        options: [
          "Because full vector R already contains magnitude R¹ in the numerator (R / R³ = R̂ / R²)",
          "Because electrostatic force decays as 1/r³ for point charges",
          "To convert units to centimeters",
        ],
        correctIndex: 0,
        explanation: "Replacing unit vector R̂ = R / |R| puts an extra |R| in the denominator cleanly.",
        wrongReason: "Magnitude |E| still scales strictly as 1/R²!",
        chapterRef: "ch-02-electrostatics-and-coulomb-s-law",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Griffiths, D. J. Introduction to Electrodynamics.",
    ],
    furtherExploration: "Proceed to Chapter 3 to replace tedious vector field integrals with scalar electrostatic potential V and work-energy conservation.",
  },
  {
    id: "ch-03-electric-fields-and-electric-pot",
    number: 3,
    title: "Electric Fields and Electric Potential",
    readingMinutes: 15,
    badgeTitle: "ELECTROSTATIC POTENTIAL ANALYST",
    introduction: {
      overview:
        "Because electrostatic fields are conservative (∮ E·dl = 0), computing work and voltage around circuits collapses from 3D vector integrals into simple scalar Electric Potential V(r) differences—and equips every surface conductor as an exact equipotential shell.",
      whyItMatters:
        "Solving scalar Laplace (∇²V = 0) and Poisson (∇²V = −ρ_v/ε) boundary-value problems is vastly simpler than integrating three vector field components across irregular chip geometries.",
      realWorldConnection:
        "Semiconductor p-n depletion regions (LAB-02) and electron-gun accelerator tubes compute exact carrier kinetic energies directly from scalar potential difference ΔV.",
      prerequisites: "Chapter 1 gradient E = −∇V and Chapter 2 point-charge field.",
    },
    prerequisiteBridge:
      "Connects Chapter 1's gradient operator directly to Chapter 2's Coulomb field via path-independent potential V(r) and energy conservation.",
    equationIds: ["EM-POT-001"],
    labPredictionPrompt:
      "Calculate the final speed and kinetic energy (eV and Joules) of an electron accelerated from rest across a 5.0 mm vacuum gap supporting a uniform 20 kV/m field.",
    learningObjectives: [
      "Compute potential difference V_AB = −∫_A^B E · dl and verify path independence (Kirchhoff's Voltage Law).",
      "Evaluate scalar superposition V(r) = ∑ Q_i / (4π ε_0 R_i) for point and continuous charges.",
      "Show that electric field lines ALWAYS cross equipotential surfaces perpendicularly (90°).",
      "Convert electrostatic potential drops q ΔV cleanly into kinetic energy ½ m v² (1 eV = 1.602 × 10⁻¹⁹ J).",
    ],
    foundationalConcepts: [
      "Path Independence (Conservative Field): work done moving charge q from A to B depends solely on endpoints V_B − V_A, never on detour geometry.",
      "Equipotential Surfaces & Conductors: moving along a constant-V surface does zero work (E·dl = 0), forcing E perpendicular to equipotentials; at electrostatic equilibrium, every solid metal block sits at one constant V with internal E = 0!",
      "Electron-Volt (eV): convenient kinetic energy unit equal to 1.602 × 10⁻¹⁹ J gained by elementary charge q accelerating across 1.00 V.",
    ],
    detailedTheory: [
      {
        heading: "Scalar Potential and Superposition",
        body: "Integrating E = [Q/(4π ε_0 r²)] r̂ from infinity reference V(∞) = 0 inward to radius r gives scalar potential V(r) = Q / (4π ε_0 r). Because potential is a scalar, adding N charges simply adds numbers algebraically—no sines, cosines, or unit vectors needed! Once V(x,y,z) is summed everywhere, applying Chapter 1's negative gradient E = −∇V recovers the entire 3D electric field vector effortlessly.",
        assumptions: "Electrostatic regime (∂B/∂t = 0 so ∇×E = 0 holds identically).",
      },
      {
        heading: "Work-Energy Theorem and Conductor Equipotentials",
        body: "Moving charge q across potential difference ΔV = V_B − V_A changes potential energy by ΔU = q ΔV; in vacuum without collisions, ΔK = −q ΔV = ½ m v². Meanwhile, inside any static conductor, mobile electrons shift instantly until internal E = 0 everywhere—meaning the entire metal body (including hollow Faraday cages!) forms a single equipotential volume.",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 3.1 — Concentric equipotential surfaces crossed orthogonally by radial E-field lines and electron acceleration gap.",
    },
    equations: [
      {
        label: "Electrostatic Potential Difference & Kinetic Energy Conversion",
        latex: "\\Delta V = V_B - V_A = -\\int_A^B \\mathbf{E}\\cdot d\\mathbf{l}, \\qquad V(r) = \\frac{Q}{4\\pi\\varepsilon_0 r}, \\qquad \\frac{1}{2}m v^2 = |q\\,\\Delta V|",
        variables: [
          { symbol: "\\Delta V", meaning: "Electrostatic potential difference (voltage)", unit: "V (J/C)" },
          { symbol: "m, v", meaning: "Particle mass (e⁻: 9.109 × 10⁻³¹ kg) and speed", unit: "kg, m/s" },
          { symbol: "q", meaning: "Particle electric charge", unit: "C" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate potential rise across uniform field gap: ΔV = E · d = (2.0 × 10⁴ V/m) × (0.005 m) = 100.0 V.",
      "Compute kinetic energy gained by electron: K = e · ΔV = 100.0 eV = 1.602 × 10⁻¹⁷ J.",
      "Solve non-relativistic speed v = √(2 K / m_e) with m_e = 9.109 × 10⁻³¹ kg.",
    ],
    workedExample: {
      title: "Electron-Gun Acceleration Across a Uniform Gap",
      given: "An electron (|q| = 1.602 × 10⁻¹⁹ C, m_e = 9.109 × 10⁻³¹ kg) starts from rest at the negative cathode and crosses a d = 5.00 mm gap having uniform E = 2.00 × 10⁴ V/m.",
      required: "Accelerating voltage ΔV, kinetic energy gained (in eV and J), and final electron speed v (m/s).",
      formulaLatex: "\\Delta V = E\\,d, \\qquad K = |q|\\Delta V, \\qquad v = \\sqrt{\\frac{2 K}{m_e}}",
      substitution: "ΔV = (2.00×10⁴) × (5.00×10⁻³) = 100.0 V;  K = 1.602×10⁻¹⁹ × 100 = 1.602×10⁻¹⁷ J",
      calculation: "v = √(2 × 1.602×10⁻¹⁷ / 9.109×10⁻³¹) = √(3.5174 × 10¹³) = 5.931 × 10⁶ m/s",
      finalAnswer: "ΔV = 100.0 V,  K = 100 eV (1.60 × 10⁻¹⁷ J),  v = 5.93 × 10⁶ m/s",
      interpretation:
        "Even a modest 100 V anode voltage accelerates tiny electrons to nearly 2% of the speed of light inside just 5 millimeters!",
    },
    applications: [
      "Faraday Cages shield sensitive RF test benches cleanly because external static fields cannot penetrate an equipotential metallic enclosure.",
      "Corona discharge occurs at sharp needle tips because constant V across tiny curvature radius r compresses potential lines tightly, spiking E ∝ V/r past air breakdown (~3 MV/m).",
    ],
    commonMistakes: [
      "Treating E = 0 at a point as implying V = 0 there (remember at midpoint of two +Q charges, E = 0 yet V is huge and positive!).",
      "Forgetting that 1 eV is an ENERGY unit (1.602 × 10⁻¹⁹ J), NOT a voltage unit.",
    ],
    summary: [
      "Scalar potential V turns conservative vector line integrals into path-independent endpoint subtraction (basis for KVL).",
      "Equipotential surfaces intersect electric field lines strictly at 90°, keeping static conductors uniformly equipotential.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch3-q1",
        type: "numerical",
        prompt: "If two identical +2.0 nC charges sit 1.0 m apart at x = −0.5 m and x = +0.5 m, what is the scalar electric potential V at midpoint x = 0 (k = 8.988 × 10⁹)?",
        options: ["+71.9 V", "0 V", "+36.0 V"],
        correctIndex: 0,
        explanation: "Scalar potentials add algebraically: V = 2 × (8.988×10⁹ × 2.0×10⁻⁹ / 0.5) = 2 × 35.95 = +71.9 V (even though E = 0!).",
        wrongReason: "Potential is a scalar—positive charges never cancel each other's positive V!",
        chapterRef: "ch-03-electric-fields-and-electric-pot",
      },
      {
        id: "em-ch3-q2",
        type: "conceptual",
        prompt: "How much net work is done by an electrostatic field when moving a +1 C test charge along a curved path around an equipotential metal sphere surface?",
        options: ["Zero (0 J)", "Equal to E · 2π r", "Depends on path speed"],
        correctIndex: 0,
        explanation: "Because ΔV = 0 between any two points on an equipotential surface, W = −q ΔV = 0 identically.",
        wrongReason: "E is strictly perpendicular to equipotential surfaces, so E·dl = 0 everywhere along the path.",
        chapterRef: "ch-03-electric-fields-and-electric-pot",
      },
      {
        id: "em-ch3-q3",
        type: "mcq",
        prompt: "Why do lightning rods end in sharp pointed needles rather than wide smooth spheres when trying to initiate early controlled ionization?",
        options: [
          "At fixed conductor voltage V, smaller tip radius r concentrates surface charge and spikes local field E ≈ V/r past air breakdown (~3 MV/m)",
          "Sharp points store more coulombs",
          "Sharp points block electric fields",
        ],
        correctIndex: 0,
        explanation: "High curvature compresses equipotential contours tightly, magnifying surface electric field strength.",
        wrongReason: "Conversely, high-voltage power equipment uses big smooth rounded 'corona rings' to lower E below air breakdown!",
        chapterRef: "ch-03-electric-fields-and-electric-pot",
      },
      {
        id: "em-ch3-q4",
        type: "conceptual",
        prompt: "In an electrostatic region where E = 0 everywhere, what MUST be true about scalar potential V?",
        options: [
          "V is spatially constant (could be 0 V, +5 V, or −100 V)",
          "V must equal exactly 0 V",
          "V increases linearly with x",
        ],
        correctIndex: 0,
        explanation: "E = −∇V = 0 means zero spatial slope, i.e., V = constant.",
        wrongReason: "A constant 5 V battery terminal has zero internal E yet V = +5 V.",
        chapterRef: "ch-03-electric-fields-and-electric-pot",
      },
      {
        id: "em-ch3-q5",
        type: "application",
        prompt: "How many electron-volts (eV) of kinetic energy does a doubly ionized Helium ion (q = +2e) gain across a 500 V accelerator gap?",
        options: ["1,000 eV", "500 eV", "250 eV"],
        correctIndex: 0,
        explanation: "ΔK = q · ΔV = (2 e)(500 V) = 1,000 eV.",
        wrongReason: "Doubly charged +2e ions gain twice the energy of +1e electrons across the same voltage.",
        chapterRef: "ch-03-electric-fields-and-electric-pot",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 4 to compute electric fields instantaneously across symmetric spheres, cylinders, and planes via Gauss's Law.",
  },
  {
    id: "ch-04-gauss-s-law",
    number: 4,
    title: "Gauss's Law",
    readingMinutes: 15,
    badgeTitle: "GAUSSIAN FLUX ARCHITECT",
    introduction: {
      overview:
        "Integrating Coulomb vectors over symmetric shells is tedious; Gauss's Law states universally that total outward Electric Displacement flux ∮ D · dS through ANY closed surface equals the exact free charge enclosed inside—collapsing symmetric 3D integrals into one-line algebra.",
      whyItMatters:
        "Gauss's Law directly gives Maxwell's first equation (∇·D = ρ_v), proves hollow Faraday cages shield interiors completely, and yields exact coaxial and planar fields in seconds.",
      realWorldConnection:
        "MOS capacitor electrostatics (Course 02 Ch. 8) and 1D semiconductor Poisson integration (Course 02 Ch. 6) are direct applications of differential Gauss's Law dℰ/dx = ρ/ε_s.",
      prerequisites: "Chapter 1 Divergence Theorem and Chapter 2 electric fields.",
    },
    prerequisiteBridge:
      "Applies Chapter 1's Divergence Theorem to electric flux density D = ε E, turning symmetric field problems into closed-surface charge counting (and linking to Maxwell's 1st equation).",
    equationIds: ["EM-GAUSS-001"],
    labPredictionPrompt:
      "Calculate the radial electric field strength 2.0 cm away from a long high-voltage line carrying uniform charge density ρ_L = 40.0 nC/m in air.",
    learningObjectives: [
      "Distinguish Electric Flux Density D = ε E (C/m², independent of dielectric medium around free charges) from Electric Field E (V/m).",
      "Select appropriate concentric Gaussian surfaces (Spherical, Cylindrical, Pillbox) exploiting symmetry so D · dS pulls cleanly outside the integral.",
      "Solve E(r) inside and outside uniformly charged spheres, cylinders, and concentric coaxial shields.",
      "Connect integral Gauss's Law ∮ D · dS = Q_enc to differential point form ∇ · D = ρ_v.",
    ],
    foundationalConcepts: [
      "Medium Independence of D: surrounding a point charge with glass or air changes E (drops by 1/ε_r) yet leaves displacement flux D = Q / (4π r²) completely unchanged!",
      "Three Canonical Symmetries: Spherical shell (point/sphere), Coaxial cylinder (infinite line/coax), Rectangular pillbox (infinite charged sheet/metal boundary).",
      "Zero Field Inside Empty Conducting Cavity: enclosing a Gaussian surface inside the metal wall where E = 0 proves Q_enc = 0—pushing ALL net static charge strictly onto the outer skin!",
    ],
    detailedTheory: [
      {
        heading: "Integral and Differential Forms of Gauss's Law",
        body: "Gauss's Law states Ψ = ∮_S D · dS = Q_enc, where Q_enc sums strictly FREE charge inside closed Gaussian surface S. Applying Chapter 1's Divergence Theorem converts ∮ D · dS = ∫_v (∇·D) dv = ∫_v ρ_v dv—yielding Maxwell's first differential equation ∇·D = ρ_v cleanly at every point in space! Notice external charges sitting OUTSIDE S contribute zero net flux because every field line entering S exits back out the opposite side.",
        assumptions: "Symmetric free-charge distribution in linear isotropic medium (D = ε_0 ε_r E).",
      },
      {
        heading: "Coaxial Line and Spherical Shell Applications",
        body: "Wrap an infinite straight line charge ρ_L (C/m) inside a concentric cylinder of radius r and length L. By symmetry, D = D_r r̂ is constant on the curved barrel and zero flux escapes the flat top/bottom endcaps! Thus D_r (2π r L) = ρ_L L → D_r = ρ_L / (2π r) and E_r = ρ_L / (2π ε r)—decaying as 1/r rather than 1/r². Inside a uniformly charged solid sphere of radius R, enclosed charge grows as (r/R)³, making internal field grow linearly E(r) ∝ r from 0 at center to peak at surface R!",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 4.1 — Concentric cylindrical Gaussian barrel enclosing line charge ρ_L with zero flux across top/bottom caps.",
    },
    equations: [
      {
        label: "Gauss's Law (Integral, Differential & Line-Charge Field)",
        latex: "\\oint_S \\mathbf{D}\\cdot d\\mathbf{S} = Q_{\\text{enc}}, \\qquad \\nabla\\cdot\\mathbf{D} = \\rho_v, \\qquad E_{\\text{line}}(r) = \\frac{\\rho_L}{2\\pi\\varepsilon_0 r}",
        variables: [
          { symbol: "\\mathbf{D}", meaning: "Electric displacement flux density (ε E)", unit: "C/m²" },
          { symbol: "\\rho_v, \\rho_L", meaning: "Free volume charge (C/m³) and line charge (C/m) densities", unit: "C/m³, C/m" },
          { symbol: "r", meaning: "Perpendicular radial distance from line axis", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Draw coaxial cylindrical Gaussian barrel of radius r = 0.020 m and length L centered on the wire.",
      "Set surface flux D_r (2π r L) = ρ_L L so arbitrary length L cancels cleanly.",
      "Divide D_r by ε_0 = 8.854 × 10⁻¹² F/m to extract radial electric field E_r.",
    ],
    workedExample: {
      title: "Radial Field Around a Charged High-Voltage Conductor",
      given: "A long straight wire in air (ε_0 = 8.854 × 10⁻¹² F/m) carries uniform line charge density ρ_L = 40.0 nC/m (4.00 × 10⁻⁸ C/m).",
      required: "Electric displacement D_r (C/m²) and electric field intensity E_r (kV/m) at radius r = 2.00 cm (0.020 m).",
      formulaLatex: "D_r = \\frac{\\rho_L}{2\\pi r}, \\qquad E_r = \\frac{D_r}{\\varepsilon_0}",
      substitution: "2π r = 2π(0.020) = 0.12566 m;  D_r = 4.00×10⁻⁸ / 0.12566",
      calculation: "D_r = 3.183 × 10⁻⁷ C/m² (0.318 µC/m²);  E_r = 3.183×10⁻⁷ / 8.854×10⁻¹² = 35,951 V/m = 36.0 kV/m",
      finalAnswer: "D_r = 0.318 µC/m²,  E_r = 36.0 kV/m",
      interpretation:
        "Fields decay inversely with 1/r around a line wire—only reaching ~36 kV/m at 2 cm, safely ~80× below the 3,000 kV/m breakdown strength of dry air.",
    },
    applications: [
      "Coaxial shield containment: for a coax carrying +ρ_L on core and −ρ_L on outer shield, a Gaussian cylinder outside the outer shield encloses +ρ_L − ρ_L = 0 net charge → ZERO external electric field!",
      "1D Poisson semiconductor depletion dE/dx = q(N_D − N_A)/ε_s in LAB-02 is literally differential Gauss's Law in 1D.",
    ],
    commonMistakes: [
      "Applying Gauss's Law to a short 10 cm finite wire segment using infinite cylinder symmetry (symmetry breaks near the ends—Gauss's Law is still true, just not solvable by hand!).",
      "Counting charges OUTSIDE the Gaussian surface inside Q_enc.",
    ],
    summary: [
      "Gauss's Law equates total closed-surface D-flux to enclosed free charge (∇·D = ρ_v).",
      "Exploiting spherical, cylindrical, or planar symmetries yields exact fields in one algebraic step.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch4-q1",
        type: "numerical",
        prompt: "A closed cube of 1 m sides encloses +2.0 µC and −0.5 µC charges while sitting near an external +100 µC charge outside. What is total outward displacement flux Ψ exiting the cube?",
        options: ["+1.5 µC", "+101.5 µC", "+102.0 µC"],
        correctIndex: 0,
        explanation: "Gauss's Law counts ONLY enclosed charge: Q_enc = +2.0 − 0.5 = +1.5 µC (external +100 µC contributes zero net flux!).",
        wrongReason: "External charges push flux in one face and identically out the opposite face.",
        chapterRef: "ch-04-gauss-s-law",
      },
      {
        id: "em-ch4-q2",
        type: "conceptual",
        prompt: "Inside a hollow spherical conducting shell carrying +10 µC on its metal body (with zero charge inside the empty central cavity), what is the electric field inside the hollow cavity?",
        options: ["0 V/m everywhere inside the empty cavity", "Points radially outward", "Depends on cavity radius"],
        correctIndex: 0,
        explanation: "A spherical Gaussian surface inside the cavity encloses Q_enc = 0, forcing E = 0 by spherical symmetry.",
        wrongReason: "All +10 µC resides strictly on the outer surface of the metal shell.",
        chapterRef: "ch-04-gauss-s-law",
      },
      {
        id: "em-ch4-q3",
        type: "mcq",
        prompt: "Inside a uniformly charged solid non-conducting sphere of radius R (constant ρ_v), how does internal electric field magnitude E(r) behave for r < R?",
        options: [
          "Grows linearly from 0 at center to maximum at r = R (E ∝ r)",
          "Decays as 1/r² inside",
          "Equals zero everywhere inside",
        ],
        correctIndex: 0,
        explanation: "Enclosed charge grows as r³ while Gaussian sphere area grows as r², leaving E ∝ r³/r² = r.",
        wrongReason: "Only a hollow shell has E = 0 inside; a solid insulator with volume charge has E ∝ r.",
        chapterRef: "ch-04-gauss-s-law",
      },
      {
        id: "em-ch4-q4",
        type: "conceptual",
        prompt: "Which quantity stays COMPLETELY UNCHANGED around an isolated point charge Q when you submerge it from air (ε_r = 1) into transformer oil (ε_r = 2.5)?",
        options: [
          "Electric Displacement D = Q / (4π r²)",
          "Electric Field E",
          "Scalar Voltage V",
        ],
        correctIndex: 0,
        explanation: "D depends solely on free charge Q_enc, whereas E = D / ε drops by 2.5× due to polarized oil molecules.",
        wrongReason: "Polarization bound charge screens E without altering free-charge flux D.",
        chapterRef: "ch-04-gauss-s-law",
      },
      {
        id: "em-ch4-q5",
        type: "application",
        prompt: "Why does a properly grounded coaxial cable emit ZERO radial electric field outside its outer braid?",
        options: [
          "Equal and opposite charges (+ρ_L on center wire, −ρ_L on braid) enclose zero net free charge inside any exterior Gaussian cylinder",
          "Outer plastic jacket blocks E-fields",
          "Electrons stop moving",
        ],
        correctIndex: 0,
        explanation: "Q_enc = +ρ_L − ρ_L = 0 forces external D = 0 by cylindrical symmetry.",
        wrongReason: "Self-shielding makes coax immune to external electrostatic pickup.",
        chapterRef: "ch-04-gauss-s-law",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 5 to see how insulating dielectric polarization boosts capacitance, bends field boundaries, and stores electrostatic energy.",
  },
  {
    id: "ch-05-dielectric-materials-and-capacit",
    number: 5,
    title: "Dielectric Materials and Capacitance",
    readingMinutes: 16,
    badgeTitle: "DIELECTRIC & BOUNDARY ENGINEER",
    introduction: {
      overview:
        "Unlike conductors with free mobile electrons, insulating dielectrics respond to electric fields by stretching bound molecular dipoles P—partially screening internal E-fields by factor ε_r, multiplying capacitor energy storage, and enforcing crisp refraction boundary conditions at material interfaces.",
      whyItMatters:
        "Every high-k DRAM/gate oxide (LAB-02/07), ceramic MLCC, and multilayer FR-4 PCB trace depends on dielectric permittivity ε_r, breakdown strength E_br, and interface boundary laws.",
      realWorldConnection:
        "High-voltage ceramic capacitors and CMOS HfO₂ gate stacks balance high relative permittivity ε_r against maximum dielectric breakdown strength before electrical avalanche.",
      prerequisites: "Chapter 4 displacement D = ε E and Gauss's Law.",
    },
    prerequisiteBridge:
      "Expands Chapter 4's free-charge displacement D to include bound molecular polarization P = ε_0 χ_e E, dielectric boundary refraction, and volumetric energy density ½ D·E.",
    equationIds: ["EM-DIEL-001"],
    labPredictionPrompt:
      "Calculate electric field E, displacement D, capacitance C, and volumetric energy density u_e inside an alumina-filled (ε_r = 9.0) 10 cm × 10 cm capacitor spaced at 0.50 mm under 200 V.",
    learningObjectives: [
      "Relate Polarization vector P, Electric Displacement D = ε_0 E + P = ε_0 ε_r E, and susceptibility χ_e = ε_r − 1.",
      "Apply static dielectric boundary conditions: tangential E is continuous (E_t1 = E_t2), while normal D jumps solely by free surface charge (D_n1 − D_n2 = ρ_sf).",
      "Compute parallel-plate, coaxial, and spherical capacitances C = Q / V from Gauss's Law.",
      "Evaluate electrostatic field energy density u_e = ½ ε E² = ½ D · E (J/m³).",
    ],
    foundationalConcepts: [
      "Dielectric Polarization Screening: aligned bound dipoles create opposing internal field −P/ε_0, lowering net voltage V = E·d for a fixed plate charge Q and thus multiplying capacitance C = Q/V by ε_r!",
      "Interface Boundary Law: E_tan,1 = E_tan,2 (from ∮ E·dl = 0 across thin loop) and D_n1 − D_n2 = ρ_sf (from Gauss pillbox)—causing E-field lines to refract sharply at dielectric seams!",
      "Dielectric Breakdown Limit (E_br): exceeding material breakdown (~3 MV/m in air, ~500–1000 MV/m in SiO₂) rips bound electrons free into destructive conductive arcs.",
    ],
    detailedTheory: [
      {
        heading: "Polarization, Displacement, and Boundary Refraction",
        body: "Inserting a linear isotropic dielectric of susceptibility χ_e creates dipole polarization density P = ε_0 χ_e E (C/m²). Defining D = ε_0 E + P = ε_0 (1 + χ_e) E = ε_0 ε_r E absorbs bound polarization cleanly into relative permittivity ε_r = 1 + χ_e! Across an uncharged interface (ρ_sf = 0) between ε_1 and ε_2, continuous E_t1 = E_t2 and continuous D_n1 = D_n2 force ε_1 E_n1 = ε_2 E_n2—meaning normal electric field jumps STRONGER inside the LOWER-permittivity layer (which is why air bubbles trapped inside high-voltage epoxy suffer premature breakdown!).",
        assumptions: "Linear, isotropic, homogeneous lossless dielectric below breakdown field E_br.",
      },
      {
        heading: "Capacitance Extraction and Energy Density",
        body: "To find capacitance C of ANY two-conductor shape: (1) assume +Q and −Q on the plates; (2) solve D and E via Gauss's Law; (3) integrate V = −∫ E·dl; (4) compute C = Q / V. For parallel plates of area A and gap d, E = Q/(ε A) and V = E d yield C = ε_0 ε_r A / d. Total stored electrostatic energy U = ½ C V² = ∫ (½ ε E²) dv identifies local volumetric energy density u_e = ½ ε E² = ½ D·E.",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 5.1 — Aligned molecular dipoles inside a dielectric slab alongside boundary continuity E_t1 = E_t2 and D_n1 = D_n2.",
    },
    equations: [
      {
        label: "Dielectric Constitutive Law, Capacitance & Energy Density",
        latex: "\\mathbf{D} = \\varepsilon_0\\varepsilon_r\\mathbf{E}, \\qquad C = \\frac{\\varepsilon_0\\varepsilon_r A}{d}, \\qquad u_e = \\frac{1}{2}\\varepsilon_0\\varepsilon_r E^2 = \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E}",
        variables: [
          { symbol: "\\varepsilon_r", meaning: "Relative dielectric constant (1 + χ_e)", unit: "dimensionless" },
          { symbol: "C", meaning: "Parallel-plate capacitance", unit: "F" },
          { symbol: "u_e", meaning: "Electrostatic volumetric energy density", unit: "J/m³" },
        ],
      },
    ],
    derivationSteps: [
      "Compute uniform electric field E = V / d = 200 V / (5.0 × 10⁻⁴ m) = 4.00 × 10⁵ V/m.",
      "Compute electric displacement D = ε_0 ε_r E = 8.854×10⁻¹² × 9.0 × 4.00×10⁵ = 31.87 µC/m².",
      "Evaluate capacitance C = ε_0 ε_r A / d and energy density u_e = ½ D · E.",
    ],
    workedExample: {
      title: "Alumina Dielectric Capacitor Field, Displacement & Energy Density",
      given: "A 10.0 cm × 10.0 cm (A = 0.010 m²) parallel-plate capacitor with gap d = 0.50 mm (5.0 × 10⁻⁴ m) is filled with alumina (ε_r = 9.0) and biased at V = 200 V (ε_0 = 8.854 × 10⁻¹² F/m).",
      required: "Electric field E (kV/m), displacement D (µC/m²), capacitance C (nF), and stored energy density u_e (J/m³).",
      formulaLatex: "E = \\frac{200}{5.0\\times 10^{-4}}, \\qquad D = \\varepsilon_0(9.0)E, \\qquad u_e = \\frac{1}{2}D E",
      substitution: "E = 4.00 × 10⁵ V/m;  D = 8.854×10⁻¹² × 9.0 × 4.00×10⁵;  C = 8.854×10⁻¹² × 9.0 × 0.010 / 5.0×10⁻⁴",
      calculation: "E = 400 kV/m;  D = 31.87 µC/m²;  C = 1.594 nF;  u_e = 0.5 × 31.87×10⁻⁶ × 4.00×10⁵ = 6.375 J/m³",
      finalAnswer: "E = 400 kV/m,  D = 31.9 µC/m²,  C = 1.59 nF,  u_e = 6.38 J/m³",
      interpretation:
        "Alumina stores 9× more charge and energy per volt than an identical air gap—while note that total stored energy ½ C V² = 31.9 µJ equals u_e × (A·d) identically!",
    },
    applications: [
      "Series air gaps inside high-voltage insulation concentrate E_air = ε_r · E_insulator because D_n = ε_0 E_air = ε_0 ε_r E_insulator—triggering partial discharge sparking inside tiny manufacturing voids!",
      "Supercapacitors achieve Farad densities by keeping effective Helmholtz double-layer spacing d down at nanometer molecular scales.",
    ],
    commonMistakes: [
      "Forgetting that introducing a dielectric into a CONSTANT-VOLTAGE battery-connected capacitor INCREASES stored energy (U = ½ C V² climbs by ε_r), whereas sliding it into an ISOLATED constant-Q capacitor DECREASES energy (U = Q²/(2C) drops by 1/ε_r as field pulls the slab inward!).",
      "Assuming E_n is continuous across two different dielectrics (D_n is continuous when ρ_sf = 0, NOT E_n!).",
    ],
    summary: [
      "Dielectrics multiply capacitance by ε_r via dipole screening P while storing energy density ½ ε E².",
      "Boundary continuity requires E_tan continuous and D_n continuous across charge-free dielectric seams.",
    ],
    knowledgeCheck: [
      {
        id: "em-ch5-q1",
        type: "numerical",
        prompt: "A parallel-plate capacitor has air capacitance C_0 = 10 pF while disconnected (isolated) holding fixed charge Q at V_0 = 100 V. If you slide an ε_r = 4.0 glass slab completely between the plates, what is the new voltage V?",
        options: ["25 V", "400 V", "100 V"],
        correctIndex: 0,
        explanation: "With Q fixed, C rises 4× to 40 pF, so V = Q / C drops 4× from 100 V down to 25 V!",
        wrongReason: "Isolated plates conserve charge Q, not voltage V.",
        chapterRef: "ch-05-dielectric-materials-and-capacit",
      },
      {
        id: "em-ch5-q2",
        type: "conceptual",
        prompt: "Across an uncharged horizontal boundary between lower air (ε_r = 1) and upper plastic (ε_r = 5), a vertical electric field points straight upward. How do E_air and E_plastic compare?",
        options: [
          "E_air = 5 × E_plastic (normal D = ε E is continuous, concentrating E strongly inside the lower-permittivity air!)",
          "E_plastic = 5 × E_air",
          "Both are equal",
        ],
        correctIndex: 0,
        explanation: "D_n1 = D_n2 → ε_0 (1) E_air = ε_0 (5) E_plastic → E_air = 5 E_plastic!",
        wrongReason: "That exact field intensification causes air voids inside high-voltage insulation to spark first.",
        chapterRef: "ch-05-dielectric-materials-and-capacit",
      },
      {
        id: "em-ch5-q3",
        type: "mcq",
        prompt: "Which boundary condition holds UNIVERSALLY for the tangential component of electric field across ANY interface between two dielectrics?",
        options: ["E_tan,1 = E_tan,2 (always continuous)", "E_tan,1 = ε_r E_tan,2", "E_tan,1 − E_tan,2 = ρ_sf"],
        correctIndex: 0,
        explanation: "Applying ∮ E·dl = 0 around an infinitely thin rectangular straddle loop forces tangential E continuous.",
        wrongReason: "Free surface charge jumps normal D, never tangential E.",
        chapterRef: "ch-05-dielectric-materials-and-capacit",
      },
      {
        id: "em-ch5-q4",
        type: "numerical",
        prompt: "What is the electrostatic energy density u_e inside air (ε_0 = 8.854 × 10⁻¹² F/m) right at dry-air breakdown field E = 3.0 × 10⁶ V/m?",
        options: ["39.8 J/m³", "13.3 J/m³", "79.7 J/m³"],
        correctIndex: 0,
        explanation: "u_e = 0.5 × 8.854×10⁻¹² × (3.0×10⁶)² = 0.5 × 8.854×10⁻¹² × 9.0×10¹² = 39.84 J/m³.",
        wrongReason: "Remember the 1/2 factor in ½ ε E².",
        chapterRef: "ch-05-dielectric-materials-and-capacit",
      },
      {
        id: "em-ch5-q5",
        type: "application",
        prompt: "Why does replacing SiO₂ (ε_r = 3.9) with high-k HfO₂ (ε_r ≈ 20) allow thicker gate oxides without losing MOSFET drive capacitance?",
        options: [
          "C_ox = ε_0 ε_r / t_ox increases linearly with ε_r, allowing 5× thicker physical barrier against tunneling at identical C_ox",
          "HfO₂ turns silicon metallic",
          "ε_r cancels voltage V_DD",
        ],
        correctIndex: 0,
        explanation: "Higher permittivity compensates directly for larger physical oxide thickness t_ox.",
        wrongReason: "Connects directly to Course 02 Chapter 8 high-k MOS electrostatics!",
        chapterRef: "ch-05-dielectric-materials-and-capacit",
      },
    ],
    references: [
      "Ulaby, F. T., & Ravaioli, U. Fundamentals of Applied Electromagnetics.",
      "Sadiku, M. N. O. Elements of Electromagnetics.",
    ],
    furtherExploration: "Proceed to Chapter 6 to explore steady electric currents and Magnetostatics via Biot-Savart and Ampere's Circuital Law.",
  },
];
