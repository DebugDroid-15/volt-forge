import { ChapterContent } from "@/types/learning";

export const DEVICE_PHYSICS_CHAPTERS_5_TO_8: ChapterContent[] = [
  {
    id: "ch-05-drift-diffusion-and-carrier-tr",
    number: 5,
    title: "Drift, Diffusion and Carrier Transport",
    readingMinutes: 17,
    badgeTitle: "TRANSPORT DYNAMICS ANALYST",
    introduction: {
      overview:
        "Static equilibrium carriers produce zero net current. Electronic devices operate by driving carriers out of equilibrium via two fundamental mechanisms: electric-field drift and concentration-gradient diffusion.",
      whyItMatters:
        "Transistor switching speed, interconnect resistance, diode injection, and diffusion capacitance all emerge from mobility μ, diffusivity D, and carrier continuity.",
      realWorldConnection:
        "In a silicon MOSFET channel, electrons drift laterally under drain bias while diffusing across barriers in subthreshold operation.",
      prerequisites: "Chapter 3 carrier populations and Chapter 4 Fermi-level gradients.",
    },
    prerequisiteBridge:
      "Applies Chapter 3 carrier concentrations and Chapter 2 effective mass to motion; canonical owner of SEMI-DRIFT-001.",
    equationIds: ["SEMI-DRIFT-001"],
    labPredictionPrompt:
      "Predict why doubling phosphorus doping above 10¹⁸ cm⁻³ stops increasing conductivity proportionally in real silicon.",
    learningObjectives: [
      "Distinguish random thermal velocity (~10⁷ cm/s) from directed drift velocity vd = −μn E.",
      "Combine phonon and ionized-impurity scattering using Matthiessen's rule to explain mobility trends.",
      "Apply the drift-diffusion current equations for both electrons and holes.",
      "Connect diffusivity and mobility rigorously via the Einstein relation D/μ = kBT/q.",
    ],
    foundationalConcepts: [
      "Mean Free Time τc and Mobility μ = qτc/m*: collisions with vibrating lattice atoms (phonons) and charged dopants randomize momentum every ~0.1 ps, producing steady drift velocity proportional to field.",
      "Diffusion Flux: thermal agitation causes particles to migrate statistically from dense regions to sparse regions.",
      "Velocity Saturation: at high fields (> ~10⁴ V/cm in Si), optical-phonon emission caps drift velocity near vsat ≈ 10⁷ cm/s.",
    ],
    detailedTheory: [
      {
        heading: "Drift Current, Conductivity, and Scattering Physics",
        body: "Under an electric field ℰ, electrons accelerate opposite to ℰ between scattering events, achieving average drift velocity v_dn = −μn ℰ, where μn = qτc/mn*. Summing charge flux yields Jn,drift = q n μn ℰ and Jp,drift = q p μp ℰ, giving bulk conductivity σ = q(nμn + pμp). Higher temperature intensifies lattice vibrations (μ ∝ T^(-3/2)), whereas heavier doping increases Coulomb scattering.",
        assumptions: "Low-field linear mobility regime (ℰ ≪ ℰsat) in homogeneous non-degenerate silicon.",
      },
      {
        heading: "Diffusion Current and the Einstein Relation",
        body: "When carrier concentration varies spatially, Fickian random thermal walks produce electron diffusion current Jn,diff = +q Dn (dn/dx) (positive sign because negative electrons flowing toward −x create +x current) and hole diffusion Jp,diff = −q Dp (dp/dx). Requiring zero net current at thermal equilibrium across any doping gradient (where drift balances diffusion) forces Dn/μn = Dp/μp = kBT/q = VT.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 5.1 — Band bending at equilibrium showing exact cancellation of drift and diffusion carrier fluxes.",
    },
    equations: [
      {
        label: "Total Drift-Diffusion Equations & Einstein Relation",
        latex: "J_n = q\\mu_n n \\mathcal{E} + q D_n \\frac{dn}{dx}, \\qquad \\frac{D_n}{\\mu_n} = \\frac{k_B T}{q} = V_T",
        variables: [
          { symbol: "J_n", meaning: "Total electron current density", unit: "A/cm²" },
          { symbol: "μ_n", meaning: "Electron mobility (Si low-doping ≈ 1350)", unit: "cm²/(V·s)" },
          { symbol: "D_n", meaning: "Electron diffusion coefficient", unit: "cm²/s" },
          { symbol: "ℰ", meaning: "Electric field intensity", unit: "V/cm" },
        ],
      },
    ],
    derivationSteps: [
      "Write total equilibrium electron current Jn = qμn n ℰ + qDn (dn/dx) = 0.",
      "Express electric field from band-edge gradient ℰ = (1/q)(dEi/dx) and differentiate n(x) = ni exp((EF − Ei(x))/kBT) with flat EF.",
      "Substitute dn/dx = −(n/kBT)(dEi/dx) = −(qn/kBT)ℰ into Jn = 0 to cancel qnℰ and isolate Dn/μn = kBT/q.",
    ],
    workedExample: {
      title: "Silicon Resistor Conductivity, Drift Current, and Diffusivity",
      given: "Uniform n-type Si bar at 300 K with n = 2.0 × 10¹⁶ cm⁻³, μn = 1350 cm²/(V·s), applied field ℰ = 100 V/cm, VT = 0.02585 V.",
      required: "Calculate conductivity σ, electron drift current density Jn,drift, and diffusivity Dn.",
      formulaLatex: "\\sigma = q \\mu_n n, \\qquad J_{n,\\text{drift}} = \\sigma \\mathcal{E}, \\qquad D_n = \\mu_n V_T",
      substitution: "σ = 1.602 × 10⁻¹⁹ × 1350 × 2.0 × 10¹⁶;  Jn = σ × 100;  Dn = 1350 × 0.02585",
      calculation: "σ = 4.325 S/cm;  Jn = 432.5 A/cm²;  Dn = 34.90 cm²/s",
      finalAnswer: "σ = 4.33 S/cm, Jn = 432.5 A/cm², Dn = 34.9 cm²/s",
      interpretation:
        "Even a modest 100 V/cm field drives over 400 A/cm², while the Einstein relation directly maps mobility into diffusion speed without separate measurement.",
    },
    applications: [
      "Four-point probe metrology measures wafer sheet resistance Rs = 1/(σ t) to verify implant activation dose.",
      "Base transit time in BJTs scales as WB²/(2Dn), motivating high-diffusivity materials.",
    ],
    commonMistakes: [
      "Dropping the sign difference between electron diffusion (+q Dn dn/dx) and hole diffusion (−q Dp dp/dx).",
      "Extrapolating low-field drift velocity vd = μℰ linearly above 10⁴ V/cm where carrier velocity saturates.",
    ],
    summary: [
      "Total semiconductor current is the vector sum of electric-field drift and concentration-gradient diffusion.",
      "Because both processes arise from thermal scattering, Einstein's relation locks D/μ = kBT/q in non-degenerate silicon.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch5-q1",
        type: "numerical",
        prompt: "A silicon sample at 300 K has hole mobility μp = 450 cm²/(V·s). Using VT = 0.02585 V, find hole diffusivity Dp.",
        options: ["11.6 cm²/s", "17408 cm²/s", "1.16 cm²/s"],
        correctIndex: 0,
        explanation: "Dp = μp VT = 450 × 0.02585 = 11.63 cm²/s.",
        wrongReason: "Multiply mobility by thermal voltage VT (do not divide μ by VT).",
        chapterRef: "ch-05-drift-diffusion-and-carrier-tr",
      },
      {
        id: "dev-ch5-q2",
        type: "conceptual",
        prompt: "Why does increasing ionized dopant density from 10¹⁵ to 10¹⁸ cm⁻³ lower electron mobility μn?",
        options: [
          "More frequent Coulomb deflections off charged donor/acceptor ions shorten mean free time τc",
          "Dopant atoms shrink the silicon bandgap to zero",
          "Thermal voltage drops at higher doping",
        ],
        correctIndex: 0,
        explanation: "Ionized impurity scattering adds inversely to phonon mobility via Matthiessen's rule (1/μ = 1/μ_phonon + 1/μ_impurity).",
        wrongReason: "Conductivity still rises with doping, but mobility itself falls due to Coulomb scattering.",
        chapterRef: "ch-05-drift-diffusion-and-carrier-tr",
      },
      {
        id: "dev-ch5-q3",
        type: "mcq",
        prompt: "In a uniformly doped n-type bar with an applied electric field, which transport term dominates?",
        options: [
          "Drift current, because dn/dx = 0 eliminates diffusion",
          "Diffusion current, because electrons repel each other",
          "Both terms are zero",
        ],
        correctIndex: 0,
        explanation: "Uniform doping means zero concentration gradient (dn/dx = 0), leaving pure ohmic drift.",
        wrongReason: "Diffusion requires a spatial concentration gradient dn/dx ≠ 0.",
        chapterRef: "ch-05-drift-diffusion-and-carrier-tr",
      },
      {
        id: "dev-ch5-q4",
        type: "conceptual",
        prompt: "If holes diffuse toward the +x direction (dp/dx < 0), what is the sign of hole diffusion current Jp,diff?",
        options: ["Positive (+x)", "Negative (−x)", "Zero"],
        correctIndex: 0,
        explanation: "Positively charged holes moving toward +x carry conventional positive current (+x), consistent with −q Dp (dp/dx) > 0 when dp/dx < 0.",
        wrongReason: "Remember both the minus sign in Fick's law and the positive charge of holes.",
        chapterRef: "ch-05-drift-diffusion-and-carrier-tr",
      },
      {
        id: "dev-ch5-q5",
        type: "application",
        prompt: "Why do short-channel MOSFETs reach a current ceiling even as VDS keeps climbing?",
        options: [
          "Lateral electric fields exceed ~10⁴ V/cm and saturate carrier drift velocity near vsat ≈ 10⁷ cm/s",
          "Diffusivity drops below zero at high fields",
          "The gate oxide melts instantaneously",
        ],
        correctIndex: 0,
        explanation: "High-energy carriers emit optical phonons rapidly, clamping drift speed to vsat instead of growing linearly as μn ℰ.",
        wrongReason: "Velocity saturation limits drift speed directly at high lateral fields.",
        chapterRef: "ch-05-drift-diffusion-and-carrier-tr",
      },
    ],
    references: [
      "Streetman, B. G., & Banerjee, S. K. Solid State Electronic Devices.",
      "Pierret, R. F. Semiconductor Device Fundamentals.",
    ],
    furtherExploration: "Proceed to Chapter 6 to see drift and diffusion equilibrate across a metallurgical p-n junction.",
  },
  {
    id: "ch-06-pn-junction-formation-and-deplet",
    number: 6,
    title: "PN Junction Formation and Depletion Region",
    readingMinutes: 18,
    badgeTitle: "DEPLETION ELECTROSTATICS ENGINEER",
    introduction: {
      overview:
        "Joining p-type and n-type silicon inside one continuous crystal initiates huge majority-carrier diffusion across the interface, uncovering fixed donor and acceptor ions whose electric field halts further net flow.",
      whyItMatters:
        "The resulting space-charge (depletion) layer forms the rectifying barrier of diodes, isolates CMOS wells, and behaves as a voltage-tunable junction capacitor.",
      realWorldConnection:
        "Reverse-biased p-n junctions isolate every NMOS source/drain pocket from the substrate and act as varactors in RF voltage-controlled oscillators.",
      prerequisites: "Chapter 4 Fermi level alignment and Chapter 5 drift-diffusion balance.",
    },
    prerequisiteBridge:
      "Integrates Chapters 4 and 5 into 1D Poisson electrostatics; canonical owner of SEMI-PN-001 (referenced later in MOS depletion width and source/drain leakage).",
    equationIds: ["SEMI-PN-001"],
    labPredictionPrompt:
      "Predict which side of an asymmetric p+-n junction (NA ≫ ND) accommodates almost all of the depletion width.",
    learningObjectives: [
      "Sketch space-charge density ρ(x), electric field ℰ(x), and electrostatic potential V(x) across an abrupt p-n junction.",
      "Calculate built-in potential Vbi directly from NA, ND, and ni.",
      "Derive the total depletion width W(VA) and individual extensions xp, xn using the depletion approximation.",
      "Explain why junction capacitance Cj decreases nonlinearly with reverse bias.",
    ],
    foundationalConcepts: [
      "Depletion Approximation: assumes mobile carriers are completely swept out of −xp < x < xn, leaving rectangular fixed charge blocks −qNA and +qND with zero field in neutral bulk.",
      "Charge Balance Across Junction: total uncovered negative charge must equal positive charge, q NA xp = q ND xn, pushing depletion deeper into the lighter-doped side.",
      "Built-in Potential Vbi: electrostatic barrier equal to equilibrium Fermi difference (EFn − EFp)/q preventing net current without external bias.",
    ],
    detailedTheory: [
      {
        heading: "Poisson Integration and Built-In Barrier",
        body: "Before contact, n-side EF sits near Ec and p-side EF sits near Ev. Requiring one flat equilibrium Fermi level across the metallurgical junction bends Ec and Ev downward on the n-side by qVbi = kBT ln(NA ND / ni²). Integrating Poisson's equation dℰ/dx = ρ/εs across [−xp, xn] produces a triangular electric field peaking at x = 0 with |ℰmax| = q ND xn / εs.",
        assumptions: "Abrupt step junction with uniform doping on both sides and sharp depletion edges.",
      },
      {
        heading: "Bias Dependence and Junction Capacitance",
        body: "Applying forward bias VA > 0 opposes Vbi, shrinking the barrier to (Vbi − VA) and narrowing W. Reverse bias VA = −VR < 0 widens the barrier to (Vbi + VR), expanding W ∝ √(Vbi + VR). Treating the depleted slab as a parallel-plate dielectric of thickness W gives incremental junction capacitance Cj = εs A / W ∝ (Vbi + VR)^(-1/2).",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 6.1 — Abrupt p-n junction energy bands, triangular depletion electric field, and asymmetric space-charge blocks.",
    },
    equations: [
      {
        label: "Built-In Potential & Depletion Width",
        latex: "V_{bi} = V_T \\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right), \\qquad W = \\sqrt{\\frac{2\\varepsilon_s}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)(V_{bi} - V_A)}",
        variables: [
          { symbol: "V_bi", meaning: "Built-in junction potential", unit: "V" },
          { symbol: "ε_s", meaning: "Silicon permittivity (11.7 ε₀ = 1.036 × 10⁻¹²)", unit: "F/cm" },
          { symbol: "V_A", meaning: "Applied forward (+) or reverse (−) bias", unit: "V" },
          { symbol: "W", meaning: "Total depletion region thickness (xp + xn)", unit: "cm" },
        ],
      },
    ],
    derivationSteps: [
      "Sum n-side and p-side Fermi shifts relative to Ei to obtain qVbi = kBT ln(NA/ni) + kBT ln(ND/ni) = kBT ln(NA ND / ni²).",
      "Integrate d²V/dx² = −ρ/εs across −xp < x < 0 (charge −qNA) and 0 < x < xn (charge +qND), enforcing continuous ℰ(0) and V_total = Vbi − VA.",
      "Substitute xp = xn (ND/NA) to eliminate individual widths and solve for total W = xp + xn.",
    ],
    workedExample: {
      title: "Asymmetric Silicon PN Junction Under Reverse Bias",
      given: "Abrupt Si junction at 300 K: NA = 1.0 × 10¹⁷ cm⁻³, ND = 1.0 × 10¹⁶ cm⁻³, ni = 1.0 × 10¹⁰ cm⁻³, εs = 1.036 × 10⁻¹² F/cm, VT = 0.02585 V, reverse bias VA = −4.0 V.",
      required: "Built-in voltage Vbi and total depletion width W.",
      formulaLatex: "V_{bi} = 0.02585\\ln(10^{13}), \\qquad W = \\sqrt{\\frac{2\\varepsilon_s}{q}\\left(\\frac{1}{N_A}+\\frac{1}{N_D}\\right)(V_{bi}+4.0)}",
      substitution: "Vbi = 0.02585 × 29.9336 = 0.774 V;  1/NA + 1/ND = 1.1 × 10⁻¹⁶ cm³;  Vbi − VA = 4.774 V",
      calculation: "W = √[(2 × 1.036×10⁻¹² / 1.602×10⁻¹⁹) × 1.1×10⁻¹⁶ × 4.774] = √(6.791×10⁻⁹) = 8.24 × 10⁻⁵ cm",
      finalAnswer: "Vbi = 0.774 V,  W = 0.824 µm",
      interpretation:
        "Because ND is 10× smaller than NA, 91% of that 0.824 µm depletion region (xn = 0.749 µm) penetrates into the lighter-doped n-side.",
    },
    applications: [
      "One-sided p⁺-n diode formulas approximate (1/NA + 1/ND) ≈ 1/ND when doping differs by >100×.",
      "Avalanche breakdown occurs once peak junction field |ℰmax| = 2(Vbi + VR)/W exceeds silicon's critical field (~3–5 × 10⁵ V/cm).",
    ],
    commonMistakes: [
      "Adding reverse bias magnitude with the wrong sign in (Vbi − VA), which artificially shrinks W instead of widening it.",
      "Assuming depletion extends symmetrically on both sides regardless of doping ratio.",
    ],
    summary: [
      "Equilibrium charge transfer establishes a built-in potential Vbi = VT ln(NA ND / ni²) and triangular peak field at the interface.",
      "Depletion penetrates predominantly into the lightly doped side and widens proportional to √(Vbi + VR).",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch6-q1",
        type: "conceptual",
        prompt: "In a p⁺-n junction where NA = 10¹⁹ cm⁻³ and ND = 10¹⁵ cm⁻³, where does almost all of the depletion width reside?",
        options: [
          "In the lightly doped n-side",
          "In the heavily doped p⁺-side",
          "Equally split 50/50 around x = 0",
        ],
        correctIndex: 0,
        explanation: "Charge equality NA xp = ND xn forces xp/xn = ND/NA = 10⁻⁴, placing 99.99% of W in the lightly doped n-region.",
        wrongReason: "Uncovered charge equality requires the sparser-doped side to deplete far deeper.",
        chapterRef: "ch-06-pn-junction-formation-and-deplet",
      },
      {
        id: "dev-ch6-q2",
        type: "numerical",
        prompt: "For an abrupt junction with NA = 10¹⁶ cm⁻³, ND = 10¹⁶ cm⁻³, ni = 10¹⁰ cm⁻³, VT = 0.02585 V, find built-in potential Vbi.",
        options: ["0.715 V", "0.358 V", "1.430 V"],
        correctIndex: 0,
        explanation: "Vbi = 0.02585 × ln(10³² / 10²⁰) = 0.02585 × ln(10¹²) = 0.02585 × 27.631 = 0.714 V.",
        wrongReason: "Evaluate ln(NA ND / ni²) carefully using base-e logarithms.",
        chapterRef: "ch-06-pn-junction-formation-and-deplet",
      },
      {
        id: "dev-ch6-q3",
        type: "mcq",
        prompt: "How does reverse-bias junction capacitance Cj respond when reverse voltage VR increases?",
        options: [
          "Cj decreases because depletion thickness W increases",
          "Cj increases linearly with VR",
          "Cj remains fixed at εs A / L",
        ],
        correctIndex: 0,
        explanation: "Because Cj = εs A / W and W widens with √(Vbi + VR), capacitance falls as reverse bias grows.",
        wrongReason: "W acts as the effective plate separation of the depletion capacitor.",
        chapterRef: "ch-06-pn-junction-formation-and-deplet",
      },
      {
        id: "dev-ch6-q4",
        type: "conceptual",
        prompt: "Why does Vbi not register as a 0.7 V open-circuit voltage on a multimeter connected across an unbiased silicon diode?",
        options: [
          "Metal-semiconductor contact potentials cancel Vbi exactly around the closed equilibrium loop",
          "Depletion charge leaks instantly through air",
          "Voltmeters measure only hole current",
        ],
        correctIndex: 0,
        explanation: "In thermal equilibrium, the sum of contact potentials around any closed loop equals zero (single flat Fermi level).",
        wrongReason: "Equilibrium systems cannot deliver electrical power into a voltmeter.",
        chapterRef: "ch-06-pn-junction-formation-and-deplet",
      },
      {
        id: "dev-ch6-q5",
        type: "application",
        prompt: "Why do high-voltage power diodes require a thick, lightly doped drift region?",
        options: [
          "Lighter doping widens depletion smoothly so peak field stays below avalanche breakdown",
          "Lighter doping increases forward threshold to 5 V",
          "Heavy doping melts below 10 V",
        ],
        correctIndex: 0,
        explanation: "Lowering doping expands W for a given voltage, reducing |ℰmax| = 2(Vbi + VR)/W below breakdown.",
        wrongReason: "Breakdown depends on peak electric field, which falls as depletion spreads wider.",
        chapterRef: "ch-06-pn-junction-formation-and-deplet",
      },
    ],
    references: [
      "Neamen, D. A. Semiconductor Physics and Devices.",
      "Sze, S. M., & Ng, K. K. Physics of Semiconductor Devices.",
    ],
    furtherExploration: "Proceed to Chapter 7 to inject minority carriers across this barrier and derive the Shockley diode equation.",
  },
  {
    id: "ch-07-diode-characteristics-and-applic",
    number: 7,
    title: "Diode Characteristics and Applications",
    readingMinutes: 17,
    badgeTitle: "JUNCTION RECTIFICATION SPECIALIST",
    introduction: {
      overview:
        "Biasing a p-n junction upsets the equilibrium balance between drift and diffusion across the barrier, creating exponential minority-carrier injection in forward bias and a tiny saturation leakage current in reverse bias.",
      whyItMatters:
        "The exponential Shockley I-V law underpins power rectifiers, voltage references, temperature sensors, and—Crucially—the source/drain parasitic diodes present in every MOSFET.",
      realWorldConnection:
        "On-chip ESD protection diodes clamp voltage spikes within nanoseconds by turning on forward conduction paths before fragile ~2 nm gate oxides rupture.",
      prerequisites: "Chapter 5 continuity/diffusion and Chapter 6 built-in barrier Vbi.",
    },
    prerequisiteBridge:
      "Builds directly on Chapter 6 electrostatics; canonical owner of SEMI-DIODE-001 (Shockley diode law and incremental conductance).",
    equationIds: ["SEMI-DIODE-001"],
    labPredictionPrompt:
      "Estimate the reverse current at −5 V vs. forward current at +0.7 V for an ideal silicon diode with IS = 2 × 10⁻¹⁴ A.",
    learningObjectives: [
      "Apply the Law of the Junction to find injected minority carrier concentrations at depletion edges.",
      "Derive and interpret the Shockley ideal diode equation ID = IS [exp(VD/(nVT)) − 1].",
      "Compute small-signal dynamic diode resistance rd = nVT / ID around a DC operating point.",
      "Contrast Zener tunneling vs. avalanche breakdown and distinguish diffusion capacitance from junction capacitance.",
    ],
    foundationalConcepts: [
      "Law of the Junction: reducing the barrier by VD multiplies minority density at the depletion boundary by exp(VD/VT), driving diffusion into neutral bulk.",
      "Ideality Factor n (1 to 2): equals 1 for pure neutral-bulk diffusion and shifts toward 2 when recombination inside the depletion space-charge region dominates.",
      "Reverse Saturation IS: scales directly with cross-sectional area A and ni², giving IS an ~10–15%/°C temperature sensitivity.",
    ],
    detailedTheory: [
      {
        heading: "Minority Injection and the Shockley Equation",
        body: "Under forward bias VD > 0, the barrier lowers to (Vbi − VD), causing holes from the p-side to spill over into the n-side boundary at concentration pn(xn) = pn0 exp(VD/VT), and similarly electrons into the p-side. Those excess minority carriers diffuse away over diffusion lengths Ln = √(Dn τn) and Lp = √(Dp τp) while recombining. Summing both diffusion gradients at the boundaries yields ID = IS [exp(VD/(nVT)) − 1].",
        assumptions: "Low-level injection (excess minority density ≪ majority doping) and negligible series IR drop.",
      },
      {
        heading: "Small-Signal Resistance, Diffusion Capacitance, and Breakdown",
        body: "For small AC signals superimposed on DC current ID ≫ IS, differentiating ID(VD) yields dynamic conductance gd = dID/dVD ≈ ID/(nVT), or incremental resistance rd = nVT/ID. Stored minority charge Qdiff ≈ τT ID adds large forward diffusion capacitance Cd = τT ID / (nVT), limiting high-frequency switching speed (reverse recovery). In reverse bias beyond VBR, Zener quantum tunneling (< ~5 V) or impact-ionization avalanche (> ~6 V) clamps voltage sharply.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 7.1 — Diode exponential forward I-V curve, reverse leakage IS, and reverse breakdown knee.",
    },
    equations: [
      {
        label: "Shockley Diode Law & Small-Signal Resistance",
        latex: "I_D = I_S \\left(e^{V_D / (n V_T)} - 1\\right), \\qquad r_d = \\frac{n V_T}{I_D}",
        variables: [
          { symbol: "I_D", meaning: "Net diode forward current", unit: "A" },
          { symbol: "I_S", meaning: "Reverse saturation current", unit: "A" },
          { symbol: "n", meaning: "Ideality factor (1 ≤ n ≤ 2)", unit: "dimensionless" },
          { symbol: "r_d", meaning: "Small-signal dynamic resistance", unit: "Ω" },
        ],
      },
    ],
    derivationSteps: [
      "Apply boundary excess minority density Δpn(0) = pn0 [exp(VD/VT) − 1] decaying exponentially with diffusion length Lp.",
      "Evaluate hole diffusion current Jp = −q Dp (dΔpn/dx) at x = xn and add the symmetric electron contribution from x = −xp.",
      "Group geometric and material constants into IS and differentiate ID with respect to VD to extract rd = (dID/dVD)⁻¹ = nVT / ID.",
    ],
    workedExample: {
      title: "Forward Diode Current and Small-Signal Resistance",
      given: "Silicon diode at 300 K (VT = 0.02585 V) with IS = 2.0 × 10⁻¹⁴ A, ideality n = 1.1, biased at VD = 0.70 V.",
      required: "Forward DC current ID and small-signal AC resistance rd.",
      formulaLatex: "I_D = I_S\\left(e^{V_D/(nV_T)}-1\\right), \\qquad r_d = \\frac{n V_T}{I_D}",
      substitution: "VD/(nVT) = 0.70 / (1.1 × 0.02585) = 24.6175;  ID = 2.0 × 10⁻¹⁴ × (e^(24.6175) − 1)",
      calculation: "e^(24.6175) = 4.912 × 10¹⁰;  ID = 9.824 × 10⁻⁴ A = 0.982 mA;  rd = 0.028435 / (9.824 × 10⁻⁴) = 28.9 Ω",
      finalAnswer: "ID = 0.982 mA,  rd = 28.9 Ω",
      interpretation:
        "Near 1 mA forward bias, a silicon diode behaves incrementally like a ~29 Ω resistor for small AC perturbations.",
    },
    applications: [
      "Bandgap voltage references cancel a diode's −2 mV/°C VBE temperature drift against a +ΔVBE PTAT term.",
      "Schottky metal-silicon diodes eliminate minority-carrier storage to switch with near-zero reverse recovery.",
    ],
    commonMistakes: [
      "Omitting ideality factor n when estimating small-signal resistance rd or forward slope.",
      "Expecting ideal reverse current to drop linearly to zero; Shockley reverse current saturates near −IS (plus bulk generation leakage in real Si).",
    ],
    summary: [
      "Forward bias exponentially injects minority carriers across the junction, producing ID ≈ IS exp(VD/(nVT)).",
      "Small-signal resistance rd = nVT/ID shrinks inversely with bias current, while stored minority charge creates diffusion capacitance.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch7-q1",
        type: "numerical",
        prompt: "For an ideal diode (n = 1, VT = 25.85 mV) carrying ID = 2.585 mA DC, what is its small-signal dynamic resistance rd?",
        options: ["10 Ω", "100 Ω", "0.1 Ω"],
        correctIndex: 0,
        explanation: "rd = nVT / ID = 0.02585 V / 0.002585 A = 10 Ω.",
        wrongReason: "Make sure current is converted from mA to A before dividing.",
        chapterRef: "ch-07-diode-characteristics-and-applic",
      },
      {
        id: "dev-ch7-q2",
        type: "conceptual",
        prompt: "By approximately how much must forward voltage VD increase to raise an ideal silicon diode's current by a factor of 10 at 300 K (n = 1)?",
        options: ["~59.5 mV", "~0.7 V", "~25.9 mV"],
        correctIndex: 0,
        explanation: "ΔVD = VT ln(10) = 0.02585 × 2.3026 = 59.5 mV per decade.",
        wrongReason: "Each decade of current requires ln(10) × nVT ≈ 60 mV, not a full 0.7 V.",
        chapterRef: "ch-07-diode-characteristics-and-applic",
      },
      {
        id: "dev-ch7-q3",
        type: "mcq",
        prompt: "Why do fast switching power supplies prefer Schottky diodes over standard PN diodes?",
        options: [
          "Majority-carrier Schottky conduction avoids minority-carrier diffusion capacitance and reverse recovery delay",
          "Schottky diodes have higher breakdown voltage above 10 kV",
          "Schottky diodes have zero forward voltage drop",
        ],
        correctIndex: 0,
        explanation: "Eliminating minority injection suppresses reverse recovery current spikes when turning off.",
        wrongReason: "Schottky diodes actually have lower reverse breakdown and still retain a ~0.2–0.4 V forward drop.",
        chapterRef: "ch-07-diode-characteristics-and-applic",
      },
      {
        id: "dev-ch7-q4",
        type: "conceptual",
        prompt: "Why does reverse saturation current IS roughly double every 7–10 °C in silicon diodes?",
        options: [
          "IS scales with ni², whose exponential bandgap factor grows rapidly with temperature",
          "Copper leads shrink when heated",
          "Depletion width collapses to zero at 40 °C",
        ],
        correctIndex: 0,
        explanation: "Since ni² ∝ T³ exp(−Eg/(kBT)), leakage doubles rapidly even for small temperature increases.",
        wrongReason: "Check the temperature dependence of ni² inside IS.",
        chapterRef: "ch-07-diode-characteristics-and-applic",
      },
      {
        id: "dev-ch7-q5",
        type: "application",
        prompt: "Which physical mechanism causes reverse breakdown in heavily doped junctions with VBR ≈ 3.3 V?",
        options: [
          "Zener quantum-mechanical band-to-band tunneling across a narrow depletion barrier",
          "Thermal melting of the package",
          "Photoconductive emission",
        ],
        correctIndex: 0,
        explanation: "Below ~5 V, intense fields across ultra-thin depletion zones allow valence electrons to tunnel straight into conduction states.",
        wrongReason: "Avalanche impact ionization dominates above ~6 V, whereas Zener tunneling governs lower-voltage breakdown.",
        chapterRef: "ch-07-diode-characteristics-and-applic",
      },
    ],
    references: [
      "Streetman, B. G., & Banerjee, S. K. Solid State Electronic Devices.",
      "Pierret, R. F. Semiconductor Device Fundamentals.",
    ],
    furtherExploration: "Proceed to Chapter 8 to place an insulating SiO2 gate stack atop p-type silicon and establish MOS electrostatics.",
  },
  {
    id: "ch-08-mos-capacitors-and-threshold-vol",
    number: 8,
    title: "MOS Capacitors and Threshold Voltage",
    readingMinutes: 18,
    badgeTitle: "GATE ELECTROSTATICS ENGINEER",
    introduction: {
      overview:
        "Before adding source and drain contacts to build a transistor, all vertical gate physics is governed by the two-terminal Metal-Oxide-Semiconductor (MOS) capacitor: an insulated gate modulating semiconductor surface potential.",
      whyItMatters:
        "Threshold voltage Vth sets both digital switching speed (via overdrive VGS − Vth) and static subthreshold leakage power; controlling Vth within tens of millivolts is a core foundry discipline.",
      realWorldConnection:
        "High-k/metal-gate stacks replace SiO2 with HfO2 (κ ≈ 20) to boost Cox without gate-tunneling leakage while tuning metal workfunction for target Vth.",
      prerequisites: "Chapter 4 Fermi potential φF and Chapter 6 depletion charge electrostatics.",
    },
    prerequisiteBridge:
      "Applies Chapter 4's bulk Fermi potential φF = (Ei − EF)/q and Chapter 6's Poisson depletion charge into MOS gate electrostatics; canonical owner of SEMI-MOS-VTH-001.",
    equationIds: ["SEMI-MOS-VTH-001"],
    labPredictionPrompt:
      "Predict how doubling gate oxide thickness tox (halving Cox) affects the threshold voltage shift produced by bulk depletion charge.",
    learningObjectives: [
      "Identify accumulation, depletion, and strong inversion surface regimes on an NMOS MOS energy-band diagram.",
      "Define flatband voltage VFB from metal-semiconductor workfunction difference ΦMS and fixed oxide charge Qf.",
      "Derive maximum depletion width Wd,max and strong-inversion threshold voltage Vth.",
      "Interpret high-frequency vs. low-frequency MOS C-V curves.",
    ],
    foundationalConcepts: [
      "Flatband Voltage VFB = ΦMS − Qf/Cox: exact gate voltage required to eliminate band bending at the silicon surface.",
      "Strong Inversion Condition (ψs = 2φF): surface electron density equals bulk hole concentration NA, pinning further surface band bending.",
      "Oxide Capacitance per Area Cox = εox/tox: couples gate voltage change into silicon depletion and inversion charge.",
    ],
    detailedTheory: [
      {
        heading: "Surface Regimes: Accumulation, Depletion, and Inversion",
        body: "For a p-type substrate with zero gate-oxide leakage, negative gate bias attracts majority holes to the Si/SiO2 interface (accumulation, C ≈ Cox). Moderate positive bias repels holes, exposing fixed negative acceptor ions −qNA over depletion width Wd = √(2εs ψs / (qNA)). Once surface band bending reaches ψs = 2φF = 2VT ln(NA/ni), minority electrons accumulate rapidly in an ultra-thin (~3 nm) inversion layer.",
        assumptions: "Ideal infinite oxide barrier with uniform substrate doping NA and abrupt depletion edge.",
      },
      {
        heading: "Threshold Voltage Equation",
        body: "At strong inversion onset, total gate voltage must supply flatband neutralization VFB, silicon band bending 2φF, and the electric field voltage drop across the oxide supporting maximum depletion charge |Qdep,max| = √(4 q εs NA φF): Vth = VFB + 2φF + |Qdep,max|/Cox. Raising substrate doping increases both 2φF and |Qdep,max|, raising Vth.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 8.1 — MOS energy bands in accumulation, depletion, and strong inversion (ψs = 2φF) plus C-V signature.",
    },
    equations: [
      {
        label: "MOS Capacitor Oxide Capacitance & Threshold Voltage",
        latex: "C_{ox} = \\frac{\\varepsilon_{ox}}{t_{ox}}, \\qquad V_{th} = V_{FB} + 2\\phi_F + \\frac{\\sqrt{4 q \\varepsilon_s N_A \\phi_F}}{C_{ox}}",
        variables: [
          { symbol: "C_ox", meaning: "Gate oxide capacitance per unit area", unit: "F/cm²" },
          { symbol: "V_FB", meaning: "Flatband voltage", unit: "V" },
          { symbol: "φ_F", meaning: "Bulk Fermi potential VT ln(NA/ni)", unit: "V" },
          { symbol: "V_th", meaning: "Strong-inversion threshold voltage", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate bulk potential φF = VT ln(NA/ni) and double it for strong inversion surface potential ψs = 2φF.",
      "Compute maximum depletion charge per unit area |Qdep,max| = q NA Wd,max = √(2 q εs NA · 2φF).",
      "Sum gate voltage drops across workfunction/oxide charge (VFB), silicon bands (2φF), and oxide dielectric (|Qdep,max|/Cox).",
    ],
    workedExample: {
      title: "NMOS Gate Threshold Voltage from Substrate and Oxide Parameters",
      given: "p-Si substrate NA = 1.0 × 10¹⁷ cm⁻³, ni = 1.0 × 10¹⁰ cm⁻³, tox = 5.0 nm (5.0 × 10⁻⁷ cm), εox = 3.453 × 10⁻¹³ F/cm, εs = 1.036 × 10⁻¹² F/cm, VFB = −0.60 V, VT = 0.02585 V.",
      required: "Oxide capacitance Cox, bulk potential 2φF, and threshold voltage Vth.",
      formulaLatex: "V_{th} = V_{FB} + 2\\phi_F + \\frac{\\sqrt{4 q \\varepsilon_s N_A \\phi_F}}{C_{ox}}",
      substitution: "Cox = 3.453×10⁻¹³ / 5×10⁻⁷ = 6.906×10⁻⁷ F/cm²;  φF = 0.02585 ln(10⁷) = 0.4167 V;  2φF = 0.8334 V",
      calculation: "|Qdep,max| = √(4 × 1.602×10⁻¹⁹ × 1.036×10⁻¹² × 10¹⁷ × 0.4167) = 1.663×10⁻⁷ C/cm²;  |Qdep,max|/Cox = 0.2408 V;  Vth = −0.60 + 0.8334 + 0.2408",
      finalAnswer: "Cox = 6.91 × 10⁻⁷ F/cm²,  2φF = 0.833 V,  Vth = 0.474 V",
      interpretation:
        "Modern sub-1 V CMOS targets Vth around 0.35–0.50 V by balancing channel implant dose NA against thin oxide Cox and gate workfunction VFB.",
    },
    applications: [
      "Threshold-adjust boron channel implants tune Vth independently of deep well doping.",
      "Positive trapped oxide charge Qf shifts Vth negatively toward depletion-mode (normally-on) leakage failure.",
    ],
    commonMistakes: [
      "Using φF instead of 2φF for the strong-inversion surface potential condition.",
      "Forgetting that tox must be expressed in cm when εox is in F/cm (1 nm = 10⁻⁷ cm).",
    ],
    summary: [
      "Strong inversion requires bending surface silicon bands by 2φF while supporting the uncovered depletion charge across Cox.",
      "Gate capacitance transitions from Cox in accumulation/low-frequency inversion to the series combination of Cox and Cdep in high-frequency inversion.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch8-q1",
        type: "numerical",
        prompt: "If tox halves from 4 nm to 2 nm (doubling Cox), what happens to the depletion-charge voltage term |Qdep,max|/Cox?",
        options: ["It halves", "It doubles", "It increases by 4×"],
        correctIndex: 0,
        explanation: "A thinner oxide has higher Cox, so the same depletion charge induces half the voltage drop |Qdep,max|/Cox.",
        wrongReason: "Check Cox in the denominator of |Qdep,max|/Cox.",
        chapterRef: "ch-08-mos-capacitors-and-threshold-vol",
      },
      {
        id: "dev-ch8-q2",
        type: "conceptual",
        prompt: "What defines strong inversion at the surface of a p-type MOS capacitor?",
        options: [
          "Surface potential ψs = 2φF so surface electron concentration equals bulk hole doping NA",
          "The gate oxide melts into polysilicon",
          "Hole accumulation peaks at the oxide interface",
        ],
        correctIndex: 0,
        explanation: "At ψs = 2φF, intrinsic level Ei drops as far below EF at the surface as it lies above EF in the bulk, inverting carrier type.",
        wrongReason: "Hole accumulation occurs at negative gate bias, not strong inversion.",
        chapterRef: "ch-08-mos-capacitors-and-threshold-vol",
      },
      {
        id: "dev-ch8-q3",
        type: "mcq",
        prompt: "Why does a high-frequency (1 MHz) MOS C-V curve stay low at Cmin in inversion instead of climbing back to Cox?",
        options: [
          "Thermal generation cannot create/remove minority inversion electrons fast enough at 1 MHz",
          "Cox drops to zero at 1 MHz",
          "Acceptors leave the silicon lattice",
        ],
        correctIndex: 0,
        explanation: "Only the depletion edge responds instantaneously via majority holes, leaving total capacitance as Cox in series with Cdep,min.",
        wrongReason: "In a full MOSFET, the n⁺ source/drain supplies electrons rapidly; in an isolated 2-terminal MOSCAP, only slow thermal generation exists.",
        chapterRef: "ch-08-mos-capacitors-and-threshold-vol",
      },
      {
        id: "dev-ch8-q4",
        type: "conceptual",
        prompt: "How does unintended positive fixed oxide charge Qf (+q) shift an NMOS threshold voltage Vth?",
        options: [
          "More negative (lower Vth), because positive oxide charge already attracts electrons toward the surface",
          "More positive (higher Vth)",
          "No effect on Vth",
        ],
        correctIndex: 0,
        explanation: "VFB = ΦMS − Qf/Cox drops negatively when Qf > 0, lowering Vth.",
        wrongReason: "Positive charge in the oxide mimics positive gate bias, aiding inversion.",
        chapterRef: "ch-08-mos-capacitors-and-threshold-vol",
      },
      {
        id: "dev-ch8-q5",
        type: "application",
        prompt: "Why did foundries switch from SiO2 (κ = 3.9) to HfO2 (κ ≈ 20) high-k gate dielectrics?",
        options: [
          "To keep large Cox using a physically thicker film that suppresses direct quantum gate tunneling",
          "To eliminate the need for source and drain regions",
          "To make threshold voltage exceed 5 V",
        ],
        correctIndex: 0,
        explanation: "Higher permittivity εox allows thicker physical films with low Equivalent Oxide Thickness (EOT) and orders-of-magnitude lower leakage.",
        wrongReason: "High-k dielectrics solve gate leakage while preserving high electrostatic gate control.",
        chapterRef: "ch-08-mos-capacitors-and-threshold-vol",
      },
    ],
    references: [
      "Taur, Y., & Ning, T. H. Fundamentals of Modern VLSI Devices.",
      "Pierret, R. F. Semiconductor Device Fundamentals.",
    ],
    furtherExploration: "Proceed to Chapter 9 to flank this MOS gate with source and drain junctions, forming four-terminal NMOS and PMOS transistors.",
  },
];
