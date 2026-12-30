import { ChapterContent } from "@/types/learning";

export const ICTEST_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-production-testing-and-binning",
    number: 6,
    title: "Production Testing and Binning",
    readingMinutes: 15,
    badgeTitle: "SPEED BINNING & GUARDBAND ANALYST",
    introduction: {
      overview:
        "Process variation across wafers creates a Gaussian distribution of chip speeds (f_max) and leakage currents (I_off). Production testing sorts functional dies into commercial SKUs ('speed binning') while applying ATE guardbands.",
      whyItMatters:
        "Test guardbands must account for ATE timing jitter, power-supply droop, and end-of-life NBTI aging so a chip passing at ATE never fails in a customer's server.",
      realWorldConnection:
        "CPU/GPU product families (e.g., Core i5/i7/i9 or standard vs. low-power mobile SKUs) are binned from the same silicon mask based on F_max and partial-good core harvesting.",
      prerequisites: "Course 20 Chapter 5 production test.",
    },
    prerequisiteBridge:
      "Connects wafer process variation (FF/TT/SS corners) to F_max-I_off binning trade-offs, partial-good harvesting, and ATE guardbanding.",
    equationIds: ["ICT-BIN-001"],
    labPredictionPrompt:
      "Calculate the minimum ATE pass frequency f_ATE for a 4.00 GHz rated CPU SKU when ATE timing uncertainty is ±25 ps and 10-year aging guardband is 6%.",
    references: ["West, N. H. E., & Harris, D. M., CMOS VLSI Design, Addison-Wesley."],
    learningObjectives: [
      "Interpret F_max vs. I_off scatter plots across Slow-Slow (SS), Typical (TT), and Fast-Fast (FF) process corners.",
      "Calculate ATE test guardbands combining tester timing accuracy (±Δt_ATE) and aging degradation.",
      "Explain core/cache harvesting (partial-good binning) to recover high-area SoC yield.",
      "Optimize ATE test time vs. multi-site parallelism to minimize cost per tested die.",
    ],
    foundationalConcepts: [
      "Fast-corner (FF) dies hit higher F_max but suffer higher static leakage I_off; Slow-corner (SS) dies run cooler but slower.",
      "Guardbanding: ATE must test FASTER than datasheet F_max (t_ATE = t_spec − Δt_ATE − Δt_aging) to guarantee zero field escapes!",
      "Core harvesting turns an 8-core die with 1 dead core into a sellable 6-core SKU instead of scrap.",
    ],
    detailedTheory: [
      {
        heading: "Speed/Power Binning and Partial-Good Harvesting",
        body: "Because gate oxide and channel length vary across wafers, dies fall across an F_max vs. I_off trade-off curve. Binning sorts fastest dies into premium SKUs, leaky dies into desktop bins, and low-leakage dies into mobile bins. Large multi-core dies also fuse off 1–2 defective cores ('harvesting') to boost effective yield.",
        assumptions: "Normal/log-normal wafer-level parametric distributions.",
      },
      {
        heading: "ATE Guardbanding for Tester Accuracy and Aging",
        body: "An ATE tester has finite edge-placement accuracy (±Δt_ATE) and power-supply ripple, while silicon slows down ~5–8% over 10 years due to NBTI/HCI aging. Therefore, shipping a 4.0 GHz (250 ps period) part requires passing ATE at a tighter period t_ATE = t_spec − Δt_ATE − Δt_aging.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 6.1 — F_max vs. I_off bin scatter plot and ATE timing guardband margin.",
    },
    equations: [
      {
        label: "ATE Clock-Period Guardband",
        latex: "T_{\\text{ATE}} = T_{\\text{spec}} - \\Delta T_{\\text{ATE}} - \\Delta T_{\\text{aging}}, \\qquad f_{\\text{ATE}} = \\frac{1}{T_{\\text{ATE}}}",
        variables: [
          { symbol: "T_spec", meaning: "Datasheet rated minimum clock period", unit: "ps" },
          { symbol: "ΔT_ATE", meaning: "ATE edge-placement uncertainty", unit: "ps" },
          { symbol: "ΔT_aging", meaning: "End-of-life speed degradation margin", unit: "ps" },
        ],
      },
    ],
    derivationSteps: [
      "Convert 4.00 GHz to T_spec = 250.0 ps.",
      "Subtract 6% aging (15.0 ps) and ATE accuracy (25.0 ps): T_ATE = 250 − 15 − 25 = 210.0 ps.",
      "Invert f_ATE = 1 / 210.0 ps = 4.76 GHz.",
    ],
    workedExample: {
      title: "Setting the ATE Guardband Frequency for a 4.0 GHz CPU",
      given: "Rated SKU f_spec = 4.00 GHz (T_spec = 250.0 ps), 10-year aging margin = 6% (15.0 ps), ATE edge uncertainty ΔT_ATE = 25.0 ps.",
      required: "Minimum ATE pass clock period T_ATE and test frequency f_ATE.",
      formulaLatex: "T_{\\text{ATE}} = T_{\\text{spec}} - \\Delta T_{\\text{aging}} - \\Delta T_{\\text{ATE}}",
      substitution: "T_ATE = 250.0 − 15.0 − 25.0 = 210.0 ps",
      calculation: "f_ATE = 1 / (210.0 × 10⁻¹² s) = 4.762 GHz",
      finalAnswer: "T_ATE = 210.0 ps (f_ATE = 4.76 GHz)",
      interpretation: "A tight-tolerance ATE (±10 ps instead of ±25 ps) recovers ~300 MHz of binning margin, lifting high-bin SKU yield!",
    },
    applications: [
      "CPU/GPU frequency-voltage binning and core harvesting.",
      "High-precision ATE guardbanding to minimize yield loss vs. field returns.",
    ],
    commonMistakes: [
      "Adding ΔT_ATE instead of subtracting it (testing slower than datasheet lets borderline chips fail in the field!).",
      "Ignoring V_min guardbanding alongside F_max.",
    ],
    summary: [
      "Speed/power binning and core harvesting extract maximum revenue from natural process variation.",
      "ATE guardbands test tighter than datasheet limits to absorb tester inaccuracy and 10-year aging.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-06-1",
        type: "numerical",
        prompt: "A chip is rated at T_spec = 500 ps (2.0 GHz). With ΔT_ATE = 30 ps and ΔT_aging = 20 ps, what clock period T_ATE must it pass on the ATE?",
        options: ["450 ps (2.22 GHz)", "550 ps (1.82 GHz)", "500 ps (2.00 GHz)", "470 ps (2.13 GHz)"],
        correctIndex: 0,
        explanation: "T_ATE = 500 − 30 − 20 = 450 ps (2.22 GHz).",
        wrongReason: "Adding 30 + 20 gives 550 ps, which under-tests the chip.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-20-06-2",
        type: "conceptual",
        prompt: "On an F_max vs. I_off scatter plot, which process corner typically yields the highest clock frequency AND the highest static leakage?",
        options: ["Fast-Fast (FF) corner", "Slow-Slow (SS) corner", "Typical (TT) corner", "Zero-bias corner"],
        correctIndex: 0,
        explanation: "Lower V_th and shorter L_eff boost drive current (F_max) while exponentially raising subthreshold I_off.",
        wrongReason: "SS corner has lowest leakage and lowest F_max.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-20-06-3",
        type: "application",
        prompt: "How does 'partial-good core harvesting' dramatically improve profitability on large 8-core server/GPU dies?",
        options: [
          "Dies with 1 defective core have that core fused off and are sold as 6-core SKUs rather than scrapped",
          "It repairs broken silicon atoms",
          "It eliminates wafer probing",
          "It doubles clock frequency",
        ],
        correctIndex: 0,
        explanation: "Disabling one defective core via e-fuse recovers sellable revenue from large-area dies.",
        wrongReason: "Harvesting disables defective blocks; it does not physically repair them.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-20-06-4",
        type: "conceptual",
        prompt: "Why does investing in a lower-jitter ATE tester (±5 ps vs. ±25 ps) often pay for itself in production?",
        options: [
          "Tighter ATE accuracy shrinks the required guardband, allowing more dies to qualify for premium high-speed SKUs",
          "It eliminates aging in the field",
          "It increases wafer defect density",
          "It removes the need for packaging",
        ],
        correctIndex: 0,
        explanation: "Smaller ΔT_ATE directly recovers bin-split yield into higher-margin speed bins.",
        wrongReason: "ATE accuracy cannot change physical silicon aging.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-20-06-5",
        type: "conceptual",
        prompt: "Which metric best measures the cost of the ATE test step itself on a high-volume IC?",
        options: [
          "(Tester cost per second × Test time) / (Number of parallel test sites)",
          "Only silicon wafer diameter",
          "Only PCB trace width",
          "Solder mask thickness",
        ],
        correctIndex: 0,
        explanation: "Cutting test time and increasing multi-site parallelism directly lowers cents-per-die test cost.",
        wrongReason: "Test cost is driven by ATE capital depreciation × time divided by parallelism.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for Bathtub reliability curves, Burn-In screening, and Arrhenius acceleration.",
  },
  {
    id: "ch-07-burn-in-and-accelerated-life-tes",
    number: 7,
    title: "Burn-In and Accelerated Life Testing",
    readingMinutes: 16,
    badgeTitle: "RELIABILITY ACCELERATION ENGINEER",
    introduction: {
      overview:
        "Even chips that pass ATE at T = 0 may harbor weak gate oxides or marginal vias that fail within their first weeks of customer operation ('infant mortality'). Burn-In uses elevated temperature and voltage to weed out weak parts in hours.",
      whyItMatters:
        "Using the Arrhenius thermal acceleration factor AF_T = exp[(E_a/k_B)(1/T_use − 1/T_stress)], 48 hours at 125 °C compresses months of field infant mortality into a factory screening step.",
      realWorldConnection:
        "Automotive AEC-Q100 qualification runs 1,000-hour High-Temperature Operating Life (HTOL) stress tests using Arrhenius and voltage acceleration.",
      prerequisites: "Course 20 Chapter 6 guardbanding.",
    },
    prerequisiteBridge:
      "Formalizes the Reliability Bathtub Curve (Infant Mortality, Useful Life, Wear-Out) and Arrhenius thermal acceleration factor AF_T.",
    equationIds: ["ICT-ARR-001"],
    labPredictionPrompt:
      "Compute the Arrhenius thermal acceleration factor AF_T and equivalent 55 °C field hours for a 168-hour HTOL test at 125 °C (activation energy E_a = 0.70 eV).",
    references: ["JEDEC JESD22-A108, Temperature, Bias, and Operating Life."],
    learningObjectives: [
      "Identify the three phases of the Bathtub failure-rate curve: Infant Mortality (decreasing), Useful Life (constant), and Wear-Out (increasing).",
      "Compute the Arrhenius thermal acceleration factor AF_T = exp[(E_a/k_B)·(1/T_use − 1/T_stress)].",
      "Explain why Burn-In targets Infant Mortality WITHOUT pushing healthy chips into Wear-Out.",
      "Combine thermal and voltage acceleration factors (AF_total = AF_T · AF_V) for HTOL qualification.",
    ],
    foundationalConcepts: [
      "Always convert temperatures to KELVIN (T_K = T_°C + 273.15) in Arrhenius equations!",
      "Boltzmann constant in eV/K: k_B = 8.617 × 10⁻⁵ eV/K.",
      "Typical silicon oxide/defect activation energy E_a ≈ 0.5–0.8 eV (0.70 eV JEDEC default).",
    ],
    detailedTheory: [
      {
        heading: "The Reliability Bathtub Curve and Burn-In",
        body: "Population failure rate λ(t) follows a bathtub shape: early Infant Mortality (latent fab defects failing quickly), a flat Useful Life floor, and late Wear-Out (EM, TDDB, NBTI). Dynamic Burn-In applies elevated T and V_DD to accelerate and discard infant-mortality defects before shipping.",
        assumptions: "Single dominant thermally activated failure mechanism with constant E_a.",
      },
      {
        heading: "Arrhenius Thermal Acceleration Factor",
        body: "Reaction rate scales as exp(−E_a/(k_B T)). Comparing stress temperature T_stress to field use temperature T_use gives AF_T = exp[(E_a/k_B)(1/T_use − 1/T_stress)]. Multiplying by voltage acceleration AF_V = exp[γ(V_stress − V_use)] yields total equivalent field hours.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 7.1 — Bathtub failure-rate curve showing Burn-In removing infant mortality before field shipping.",
    },
    equations: [
      {
        label: "Arrhenius Thermal Acceleration Factor",
        latex: "\\text{AF}_T = \\exp\\!\\left[\\frac{E_a}{k_B}\\left(\\frac{1}{T_{\\text{use}}} - \\frac{1}{T_{\\text{stress}}}\\right)\\right]",
        variables: [
          { symbol: "E_a", meaning: "Failure-mechanism activation energy", unit: "eV" },
          { symbol: "k_B", meaning: "Boltzmann constant (8.617 × 10⁻⁵)", unit: "eV/K" },
          { symbol: "T_use, T_stress", meaning: "Field and stress junction temperatures", unit: "K" },
        ],
      },
    ],
    derivationSteps: [
      "Convert T_use = 55 + 273.15 = 328.15 K and T_stress = 125 + 273.15 = 398.15 K.",
      "Compute (1/328.15 − 1/398.15) = 5.357 × 10⁻⁴ K⁻¹.",
      "Multiply by E_a/k_B = 0.70 / (8.617×10⁻⁵) = 8123.5 K and exponentiate.",
    ],
    workedExample: {
      title: "Arrhenius Acceleration in a 168-Hour HTOL Stress Test",
      given: "T_use = 55 °C (328.15 K), T_stress = 125 °C (398.15 K), E_a = 0.70 eV, test duration t_test = 168 hours.",
      required: "Acceleration factor AF_T and equivalent field operating hours.",
      formulaLatex: "\\text{AF}_T = \\exp\\!\\left[\\frac{0.70}{8.617\\times 10^{-5}}\\left(\\frac{1}{328.15} - \\frac{1}{398.15}\\right)\\right]",
      substitution: "(8123.5) × (0.0030474 − 0.0025116) = 8123.5 × 5.358×10⁻⁴ = 4.353",
      calculation: "AF_T = exp(4.353) = 77.7×; Equivalent field time = 168 × 77.7 = 13,054 hours (~1.49 years)",
      finalAnswer: "AF_T = 77.7×; 168 hrs at 125 °C ≈ 13,054 field hrs at 55 °C",
      interpretation: "A 1-week HTOL run simulates 1.5 years of thermal aging—and adding 1.2× V_DD stress multiplies AF further.",
    },
    applications: [
      "AEC-Q100 1,000-hour HTOL automotive qualification.",
      "Production dynamic Burn-In ovens for high-reliability server ASICs.",
    ],
    commonMistakes: [
      "Plugging °C directly into 1/T instead of Kelvin (T + 273.15)!",
      "Over-stressing healthy parts during Burn-In (too high V_stress or T_stress consumes useful wear-out lifetime).",
    ],
    summary: [
      "Burn-In screens out infant-mortality defects before shipping without degrading healthy wear-out life.",
      "Arrhenius AF_T quantifies exact thermal time compression from stress to field temperature.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-07-1",
        type: "conceptual",
        prompt: "Which region of the reliability Bathtub Curve is Burn-In testing specifically designed to eliminate before customer delivery?",
        options: [
          "Infant Mortality (early decreasing failure rate)",
          "Wear-Out (late increasing failure rate)",
          "Useful Life (constant random rate)",
          "All three equally",
        ],
        correctIndex: 0,
        explanation: "Burn-In accelerates weak latent defects so they fail in the factory rather than the field.",
        wrongReason: "Wear-Out occurs at end-of-life; Burn-In should not consume wear-out margin.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-20-07-2",
        type: "numerical",
        prompt: "If a 100-hour HTOL test has AF_total = 150× relative to field conditions, how many equivalent field operating hours does it simulate?",
        options: ["15,000 hours", "150 hours", "1,500 hours", "150,000 hours"],
        correctIndex: 0,
        explanation: "t_field = 100 × 150 = 15,000 hours (~1.7 years).",
        wrongReason: "Multiply test duration by total acceleration factor.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-20-07-3",
        type: "conceptual",
        prompt: "What happens if you mistakenly substitute °C instead of Kelvin into the Arrhenius formula?",
        options: [
          "The 1/T difference becomes wildly inaccurate, invalidating AF_T completely",
          "It gives the exact same answer",
          "It only changes the sign",
          "It cancels out in the ratio",
        ],
        correctIndex: 0,
        explanation: "Thermal activation physics depends on absolute thermodynamic temperature in Kelvin.",
        wrongReason: "1/125 − 1/55 ≠ 1/398.15 − 1/328.15.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-20-07-4",
        type: "conceptual",
        prompt: "Why do semiconductor manufacturers avoid unnecessary Burn-In once a mature process achieves low infant mortality?",
        options: [
          "Burn-In adds high socket/oven cost and consumes a small fraction of healthy device wear-out lifetime",
          "Burn-In improves wafer yield",
          "Burn-In increases clock speed",
          "Burn-In eliminates the need for ATE",
        ],
        correctIndex: 0,
        explanation: "Mature processes rely on IDDQ and outlier screening to eliminate costly Burn-In.",
        wrongReason: "Burn-In cannot improve yield; it only screens out weak dies.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-20-07-5",
        type: "application",
        prompt: "If two failure mechanisms compete during HTOL—one with E_a = 0.4 eV and one with E_a = 1.0 eV—which mechanism accelerates MORE strongly when temperature rises from 55 °C to 125 °C?",
        options: ["The E_a = 1.0 eV mechanism", "The E_a = 0.4 eV mechanism", "Both accelerate identically", "Neither accelerates"],
        correctIndex: 0,
        explanation: "AF_T = exp[(E_a/k_B)·Δ(1/T)] grows exponentially with E_a.",
        wrongReason: "Higher activation energy means steeper temperature sensitivity.",
        chapterRef: "Ch.7 Sec.7.2",
      },
    ],
    furtherExploration: "Continue to Chapter 8 for Electromigration physics, Black's equation, and Blech length limits.",
  },
  {
    id: "ch-08-electromigration-and-black-s-equ",
    number: 8,
    title: "Electromigration and Black's Equation",
    readingMinutes: 16,
    badgeTitle: "ELECTROMIGRATION PHYSICIST",
    introduction: {
      overview:
        "High DC current densities (>10⁵ A/cm²) create an 'electron wind' that transfers momentum to metal lattice atoms, slowly migrating aluminum or copper ions until voids open upstream and hillocks short downstream.",
      whyItMatters:
        "Black's Equation MTTF = A_em · J⁻ⁿ · exp(E_a/(k_B T)) governs every power-grid width rule in modern VLSI and PCB/IC interconnects.",
      realWorldConnection:
        "Copper damascene interconnects with Co/TaN liners replaced aluminum largely because copper's higher E_a (~0.9 eV vs. ~0.6 eV) boosts EM lifetime dramatically.",
      prerequisites: "Course 01 Chapter 9 metallization and Course 20 Chapter 7 Arrhenius.",
    },
    prerequisiteBridge:
      "Formalizes electron-wind momentum transfer, Black's empirical MTTF law, and the Blech short-wire back-stress immortality limit.",
    equationIds: ["ICT-EM-001"],
    labPredictionPrompt:
      "Calculate the change in Electromigration MTTF when current density J is doubled (n = 2.0) and junction temperature rises from 85 °C to 115 °C (E_a = 0.85 eV).",
    references: ["Black, J. R., 'Electromigration—A brief survey and some recent results,' IEEE Trans. Electron Devices."],
    learningObjectives: [
      "Explain the physical 'electron wind' mechanism creating upstream voids and downstream hillock extrusions.",
      "Apply Black's Equation MTTF = A_em · J⁻ⁿ · exp(E_a / (k_B T)) to compare current-density and thermal stress.",
      "Explain why DC currents cause severe EM while symmetric pure-AC signals largely self-heal.",
      "State the Blech product (J·L)_crit below which mechanical back-stress renders short wires EM-immortal.",
    ],
    foundationalConcepts: [
      "Black's Law: MTTF ∝ J⁻ⁿ exp(E_a/(k_B T)) with typical exponent n ≈ 1.1–2.0 (n = 2 in classic aluminum).",
      "Doubling DC current density J (with n = 2) cuts EM lifetime by 4×!",
      "Blech limit: in short wires (J·L < (J·L)_crit), compressive back-stress balances electron wind—zero net migration!",
    ],
    detailedTheory: [
      {
        heading: "Electron Wind, Voids, and Black's Equation",
        body: "Conducting electrons scatter off thermally activated metal ions, nudging ions toward the anode (+). At grain-boundary triple points or via interfaces, atom depletion forms open-circuit voids while pile-up forms short-circuit hillocks. James Black modeled Median Time to Failure as MTTF = A_em J⁻ⁿ exp(E_a/(k_B T)).",
        assumptions: "Unidirectional DC or asymmetric pulsed-DC current above Blech threshold.",
      },
      {
        heading: "AC Self-Healing and the Blech Immortality Effect",
        body: "Symmetric bipolar AC currents push atoms back and forth each half-cycle, yielding ~10–100× higher effective lifetime than DC. Additionally, in short interconnects bounded by diffusion barriers (TaN/TiN), downstream atom pile-up builds a mechanical back-stress gradient; when J·L < (J·L)_crit (~1500–3000 A/cm in Cu), back-stress halts EM completely.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 8.1 — Electron-wind momentum transfer forming cathode void and anode hillock under Black's Law.",
    },
    equations: [
      {
        label: "Black's Electromigration MTTF Equation",
        latex: "\\text{MTTF} = A_{\\text{em}}\\,J^{-n}\\,\\exp\\!\\left(\\frac{E_a}{k_B T}\\right)",
        variables: [
          { symbol: "J", meaning: "DC current density", unit: "A/cm²" },
          { symbol: "n", meaning: "Current-density exponent (typically 1.1–2.0)", unit: "dimensionless" },
          { symbol: "E_a", meaning: "Diffusion activation energy (~0.6 eV Al, ~0.9 eV Cu)", unit: "eV" },
        ],
      },
    ],
    derivationSteps: [
      "Compute current-density factor (J_2 / J_1)^(−n) = 2⁻² = 0.25 (4× reduction).",
      "Compute thermal factor exp[(0.85 / 8.617×10⁻⁵)(1/388.15 − 1/358.15)] = exp(−2.129) = 0.119 (8.4× reduction).",
      "Multiply: MTTF_2 / MTTF_1 = 0.25 × 0.119 = 0.0297 (33.6× shorter lifetime!).",
    ],
    workedExample: {
      title: "Combined Current-Density and Thermal Impact on EM Lifetime",
      given: "Baseline: J_1, T_1 = 85 °C (358.15 K). Stressed: J_2 = 2 J_1, T_2 = 115 °C (388.15 K). Parameters: n = 2.0, E_a = 0.85 eV.",
      required: "Ratio MTTF_2 / MTTF_1.",
      formulaLatex: "\\frac{\\text{MTTF}_2}{\\text{MTTF}_1} = \\left(\\frac{J_1}{J_2}\\right)^n \\exp\\!\\left[\\frac{E_a}{k_B}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)\\right]",
      substitution: "(0.5)² × exp[9864.2 × (0.0025763 − 0.0027921)]",
      calculation: "0.25 × exp(−2.129) = 0.25 × 0.1189 = 0.0297 (1 / 33.6)",
      finalAnswer: "MTTF drops by 33.6× (to 2.97% of baseline)",
      interpretation: "A mere +30 °C self-heating jump combined with 2× current density slashes wire lifetime by >33×—explaining why EM signoff couples IR-drop and thermal maps.",
    },
    applications: [
      "VLSI power-grid (V_DD/V_SS) DC electromigration signoff.",
      "Blech-length aware short-signal interconnect routing.",
    ],
    commonMistakes: [
      "Applying DC current-density limits to symmetric AC clock nets without RMS/average correction.",
      "Forgetting Joule self-heating ΔT when raising J (raises T inside exp(E_a/k_B T) simultaneously!).",
    ],
    summary: [
      "Electromigration migrates metal atoms under electron wind, governed by Black's law MTTF ∝ J⁻ⁿ exp(E_a/k_B T).",
      "Symmetric AC self-healing and Blech back-stress in short lines mitigate EM risk.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-08-1",
        type: "numerical",
        prompt: "Using Black's equation with n = 2.0 at constant temperature, if DC current density J is tripled (3×), by what factor does MTTF decrease?",
        options: ["9×", "3×", "27×", "6×"],
        correctIndex: 0,
        explanation: "MTTF ∝ J⁻² ⇒ 3⁻² = 1/9 (9× shorter lifetime).",
        wrongReason: "Linear scaling would give 3×, forgetting n = 2.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-20-08-2",
        type: "conceptual",
        prompt: "Why do copper interconnects resist electromigration much better than pure aluminum at the same current density and temperature?",
        options: [
          "Copper has a higher melting point and higher grain-boundary/interface diffusion activation energy E_a (~0.9 eV vs. ~0.6 eV)",
          "Copper has zero resistance",
          "Copper ions are positively charged while Al is neutral",
          "Copper cannot form voids",
        ],
        correctIndex: 0,
        explanation: "Higher E_a in exp(E_a/(k_B T)) exponentially slows atomic diffusion.",
        wrongReason: "Copper can still form voids if J·L exceeds reliability limits.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-20-08-3",
        type: "conceptual",
        prompt: "Why are symmetric pure-AC signal lines far more resistant to electromigration than DC power rails at the same peak current?",
        options: [
          "Reversing current direction every half-cycle pushes migrated atoms back, largely canceling net transport",
          "AC currents have zero electrons",
          "AC runs at 0 K",
          "Skin effect stops all scattering",
        ],
        correctIndex: 0,
        explanation: "Bidirectional momentum transfer heals incipient voids during the opposite half-cycle.",
        wrongReason: "AC still generates Joule heat (I_rms² R), which must still be thermally bounded.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-20-08-4",
        type: "conceptual",
        prompt: "What physical phenomenon makes a very short interconnect line (J·L < Blech limit) effectively 'immortal' against electromigration?",
        options: [
          "Mechanical compressive back-stress built up at the blocking via barrier balances the electron wind force",
          "Short wires have zero current density",
          "Short wires have infinite cross-section",
          "Electrons tunnel past the wire",
        ],
        correctIndex: 0,
        explanation: "Below (J·L)_crit, stress-gradient backflow equals forward electron-wind drift.",
        wrongReason: "Current density J can still be high; it is the product J·L that must stay below threshold.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-20-08-5",
        type: "application",
        prompt: "Where do electromigration voids most frequently nucleate in dual-damascene copper interconnects?",
        options: [
          "At blocking via-to-line interfaces where atomic flux diverges",
          "In the middle of wide ground planes",
          "Inside silicon dioxide ILD",
          "On unconnected dummy fill",
        ],
        correctIndex: 0,
        explanation: "TaN/TiN via liners block copper atom replenishment, creating maximum flux divergence right below/above vias.",
        wrongReason: "Dummy fill carries no current.",
        chapterRef: "Ch.8 Sec.8.1",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for MTTF, FIT rates, exponential/Weibull reliability statistics, and series system reliability.",
  },
  {
    id: "ch-09-mean-time-to-failure-and-reliabi",
    number: 9,
    title: "Mean Time to Failure and Reliability Models",
    readingMinutes: 16,
    badgeTitle: "RELIABILITY STATISTICS ENGINEER",
    introduction: {
      overview:
        "Reliability engineering models device survival probability R(t) over time—using the memoryless Exponential distribution (constant hazard rate λ in FITs) for useful life and the Weibull distribution for wear-out.",
      whyItMatters:
        "Converting between MTTF, Failure In Time (1 FIT = 1 failure per 10⁹ device-hours), and 10-year survival probability R(t) is mandatory for aerospace, telecom, and automotive signoff.",
      realWorldConnection:
        "Every automotive AEC-Q100 and server-grade IC datasheet specifies a FIT rate (typically <10–50 FIT) verified via chi-square upper confidence bounds.",
      prerequisites: "Course 20 Chapter 7 bathtub curve.",
    },
    prerequisiteBridge:
      "Formalizes survival function R(t), FIT rate, Exponential useful-life reliability R(t) = exp(−λt), series-system hazard summation, and Weibull slope β.",
    equationIds: ["ICT-REL-001", "ICT-REL-002"],
    labPredictionPrompt:
      "Compute the total system FIT rate, MTTF (years), and 10-year survival probability R(10 yr) for a board containing 5 ICs each rated at 25 FIT.",
    references: ["JEDEC JESD85, Methods for Calculating Failure Rates in Units of FITs."],
    learningObjectives: [
      "Define Reliability R(t), Cumulative Failure F(t) = 1 − R(t), and Failure In Time (1 FIT = 10⁻⁹ hr⁻¹).",
      "Compute constant-hazard exponential survival R(t) = exp(−λt) and MTTF = 1/λ.",
      "Sum hazard rates for non-redundant series systems (λ_sys = Σ λ_i) and compare against 1-of-2 parallel redundancy.",
      "Interpret Weibull shape parameter β: β < 1 (infant mortality), β = 1 (exponential), β > 1 (wear-out).",
    ],
    foundationalConcepts: [
      "1 FIT = 1 failure / 10⁹ device-hours ⇒ MTTF(hrs) = 10⁹ / FIT.",
      "Series reliability: R_sys(t) = Π R_i(t) ⇒ λ_sys = Σ λ_i (weakest link adds directly!).",
      "Weibull R(t) = exp[−(t/η)^β]: β < 1 decreasing hazard, β = 1 constant, β > 1 increasing wear-out.",
    ],
    detailedTheory: [
      {
        heading: "Exponential Useful-Life Model and FIT Rates",
        body: "During the flat useful-life region of the bathtub curve, hazard rate λ(t) = λ is constant, yielding R(t) = exp(−λt) and MTTF = 1/λ. Because modern ICs have tiny λ (~10⁻⁸ hr⁻¹), engineers use FITs (Failures In Time = failures per 10⁹ device-hours): λ = FIT × 10⁻⁹ hr⁻¹.",
        assumptions: "Constant random failure rate during useful life.",
      },
      {
        heading: "Series Systems vs. Redundancy and Weibull Wear-Out",
        body: "If N components must all work, R_sys(t) = exp(−t Σλ_i), so FIT rates simply add! Conversely, wear-out mechanisms (EM, TDDB) follow a Weibull distribution R(t) = exp[−(t/η)^β] with shape β > 1 (often β ≈ 2–5).",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 9.1 — Exponential vs. Weibull (β > 1) survival R(t) curves and series FIT summation.",
    },
    equations: [
      {
        label: "Exponential Survival, FIT Rate & Series Hazard Sum",
        latex: "R(t) = e^{-\\lambda t}, \\qquad \\text{MTTF} = \\frac{1}{\\lambda} = \\frac{10^9}{\\text{FIT}}\\;(\\text{hrs}), \\qquad \\lambda_{\\text{sys}} = \\sum_{i=1}^N \\lambda_i",
        variables: [
          { symbol: "R(t)", meaning: "Probability of survival to time t", unit: "dimensionless" },
          { symbol: "FIT", meaning: "Failures per 10⁹ device-hours", unit: "FIT" },
        ],
      },
    ],
    derivationSteps: [
      "Sum series FITs: FIT_sys = 5 × 25 = 125 FIT (λ_sys = 1.25 × 10⁻⁷ hr⁻¹).",
      "Compute MTTF = 10⁹ / 125 = 8.0 × 10⁶ hrs (913 years).",
      "Evaluate 10-year survival R(87,600 hrs) = exp(−1.25×10⁻⁷ × 87,600).",
    ],
    workedExample: {
      title: "System FIT Rate, MTTF, and 10-Year Survival Probability",
      given: "5 non-redundant ICs in series, each rated at 25 FIT; mission duration t = 10 years (87,600 hours).",
      required: "System FIT, MTTF (years), and 10-year survival probability R(10 yr).",
      formulaLatex: "\\text{FIT}_{\\text{sys}} = \\sum \\text{FIT}_i, \\qquad R(t) = e^{-\\lambda_{\\text{sys}} t}",
      substitution: "FIT_sys = 5 × 25 = 125 FIT ⇒ λ_sys = 1.25 × 10⁻⁷ hr⁻¹; λ_sys·t = 1.25×10⁻⁷ × 87,600 = 0.01095",
      calculation: "MTTF = 10⁹/125 = 8.0×10⁶ hrs (913.2 yrs); R(10 yr) = exp(−0.01095) = 0.9891 (98.91% survival, 1.09% field failure)",
      finalAnswer: "125 FIT, MTTF = 913 years, 10-year survival = 98.91%",
      interpretation: "Notice that an 'impressive' 913-year MTTF still means ~1.1% of shipped boards fail over 10 years!",
    },
    applications: [
      "Automotive ISO 26262 ASIL hardware FIT budgeting.",
      "Data-center fleet annual failure rate (AFR) forecasting.",
    ],
    commonMistakes: [
      "Confusing MTTF = 913 years with 'each chip lasts 913 years' (it is a statistical mean of an exponential tail; 1 − e⁻¹ = 63.2% fail BEFORE 1 MTTF!).",
      "Using 10⁶ instead of 10⁹ when converting FIT to hr⁻¹.",
    ],
    summary: [
      "1 FIT equals 1 failure per 10⁹ device-hours, and series-system FIT rates add directly.",
      "Exponential survival R(t) = e^(−λt) governs useful life, while Weibull β > 1 models wear-out.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-09-1",
        type: "numerical",
        prompt: "An IC has a constant failure rate of 50 FIT. What is its Mean Time to Failure (MTTF) in hours?",
        options: ["2.0 × 10⁷ hours", "2.0 × 10⁴ hours", "5.0 × 10⁷ hours", "2.0 × 10⁹ hours"],
        correctIndex: 0,
        explanation: "MTTF = 10⁹ / 50 = 2.0 × 10⁷ hours.",
        wrongReason: "1 FIT = 10⁻⁹ hr⁻¹, not 10⁻⁶ hr⁻¹.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-20-09-2",
        type: "numerical",
        prompt: "For an exponential reliability model R(t) = exp(−t / MTTF), what percentage of a population has ALREADY failed by t = 1 MTTF?",
        options: ["63.2%", "50.0%", "36.8%", "10.0%"],
        correctIndex: 0,
        explanation: "F(MTTF) = 1 − e⁻¹ = 0.632 = 63.2%.",
        wrongReason: "50% is the median time, not the mean MTTF of a skewed exponential.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-20-09-3",
        type: "conceptual",
        prompt: "In a Weibull reliability model R(t) = exp[−(t/η)^β], what does a shape parameter β > 1 indicate?",
        options: [
          "Wear-out failure mode (failure rate increases with age)",
          "Infant mortality (decreasing failure rate)",
          "Constant random failure rate",
          "Zero failures",
        ],
        correctIndex: 0,
        explanation: "β > 1 yields an increasing hazard rate typical of EM and TDDB wear-out.",
        wrongReason: "β < 1 is infant mortality; β = 1 is exponential.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-20-09-4",
        type: "numerical",
        prompt: "A module uses 10 identical chips in series (all 10 must work), each rated at 15 FIT. What is the module FIT rate?",
        options: ["150 FIT", "15 FIT", "1.5 FIT", "30 FIT"],
        correctIndex: 0,
        explanation: "Series hazard rates add: 10 × 15 = 150 FIT.",
        wrongReason: "Series systems cannot be safer than their individual components.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-20-09-5",
        type: "application",
        prompt: "If 10,000 devices are operated for 10,000 hours each (10⁸ total device-hours) with 2 failures observed, what is the point-estimate FIT rate?",
        options: ["20 FIT", "2 FIT", "200 FIT", "0.2 FIT"],
        correctIndex: 0,
        explanation: "FIT = (2 failures / 10⁸ hrs) × 10⁹ = 20 FIT.",
        wrongReason: "Multiply failures/device-hours by 10⁹.",
        chapterRef: "Ch.9 Sec.9.1",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for TDDB, BTI, Hot-Carrier Injection, thermal cycling, and Quality Assurance.",
  },
  {
    id: "ch-10-thermal-stress-failure-mechanism",
    number: 10,
    title: "Thermal Stress, Failure Mechanisms and Quality Assurance",
    readingMinutes: 17,
    badgeTitle: "IC RELIABILITY & QA MASTER",
    introduction: {
      overview:
        "Beyond electromigration, nanometre ICs face three major intrinsic wear-out mechanisms—Time-Dependent Dielectric Breakdown (TDDB), Bias Temperature Instability (BTI), and Hot-Carrier Injection (HCI)—plus package thermo-mechanical Coffin-Manson fatigue.",
      whyItMatters:
        "Separating electrical oxide/transistor wear-out from ΔT thermal-cycling fatigue lets QA teams design targeted qualification stress suites (HAST, Temp Cycle, TDDB).",
      realWorldConnection:
        "Every qualified automotive or cloud SoC passes AEC-Q100 / JEDEC JESD47 stress gates spanning TDDB, BTI, HCI, HAST humidity, and −40 °C to +125 °C thermal cycling.",
      prerequisites: "Course 20 Chapters 8 and 9.",
    },
    prerequisiteBridge:
      "Completes the reliability curriculum by contrasting TDDB, NBTI/PBTI, HCI, and Coffin-Manson thermo-mechanical solder-joint fatigue.",
    equationIds: ["ICT-FAIL-001"],
    labPredictionPrompt:
      "Using Coffin-Manson N_f ∝ (ΔT)^(-2.5), calculate how much longer a solder joint lasts when thermal swing ΔT is reduced from 100 °C to 50 °C.",
    references: ["JEDEC JESD47, Stress-Test-Driven Qualification of Integrated Circuits."],
    learningObjectives: [
      "Distinguish TDDB (gate-oxide percolation breakdown), BTI (interface-trap V_th drift), and HCI (drain-edge impact damage).",
      "Apply the Coffin-Manson fatigue law N_f ∝ (ΔT)^(-c) to thermal-cycling solder-joint lifetime.",
      "Explain why NBTI in PMOS partially recovers when gate bias is removed, whereas HCI is permanent.",
      "Map JEDEC qualification tests (HTOL, Temp Cycle, HAST, ESD HBM/CDM) to physical failure mechanisms.",
    ],
    foundationalConcepts: [
      "TDDB: electric-field-driven trap generation forms a conductive percolation path across gate oxide (t_BD ∝ exp(−γ E_ox)).",
      "NBTI (PMOS) / PBTI (high-k NMOS): raises |V_th| under static DC gate stress + high T, partially recovering when unbiased.",
      "Coffin-Manson: thermal-cycling cycles-to-failure N_f ∝ (ΔT)^(-c) (c ≈ 2–3 for SnAgCu solder).",
    ],
    detailedTheory: [
      {
        heading: "Intrinsic Silicon Wear-Out: TDDB, BTI, and HCI",
        body: "TDDB breaks down gate dielectrics via progressive trap percolation. BTI breaks Si-H bonds at the channel interface under prolonged DC gate bias + heat, drifting |V_th| upward (~20–50 mV over 10 years) and slowing logic paths. HCI accelerates channel electrons in high drain fields (L_eff edge) to damage the oxide near the drain permanently.",
        assumptions: "Nominal voltage/temperature wear-out extrapolation models.",
      },
      {
        heading: "Thermo-Mechanical Fatigue (Coffin-Manson) & QA Signoff",
        body: "Repeated power-on/off cycles swing package temperature by ΔT, shearing solder balls due to silicon-to-PCB CTE mismatch. Coffin-Manson models cycles to failure as N_f = A_cm (ΔT)^(-c). Complete QA signoff also gates ESD robustness (HBM 2 kV, CDM 500 V) and moisture HAST.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 10.1 — Intrinsic silicon wear-out (TDDB, BTI, HCI) and Coffin-Manson thermal-cycling fatigue.",
    },
    equations: [
      {
        label: "Coffin-Manson Thermal-Cycling Fatigue Law",
        latex: "N_f = A_{\\text{cm}}\\,(\\Delta T)^{-c}",
        variables: [
          { symbol: "N_f", meaning: "Mean thermal cycles to solder/package failure", unit: "cycles" },
          { symbol: "ΔT", meaning: "Peak-to-valley temperature swing", unit: "°C or K" },
          { symbol: "c", meaning: "Fatigue exponent (~2.0–3.0 for solder)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Form ratio N_f2 / N_f1 = (ΔT_1 / ΔT_2)^c.",
      "Substitute ΔT_1 = 100 °C, ΔT_2 = 50 °C, c = 2.5: 2^(2.5) = 5.66×.",
    ],
    workedExample: {
      title: "Coffin-Manson Solder-Joint Fatigue Acceleration",
      given: "Accelerated temp-cycle test runs ΔT_1 = 100 °C (−25 °C to +75 °C) and fails at N_f1 = 2,000 cycles; field swing is ΔT_2 = 50 °C; solder exponent c = 2.5.",
      required: "Projected field cycles to failure N_f2.",
      formulaLatex: "\\frac{N_{f2}}{N_{f1}} = \\left(\\frac{\\Delta T_1}{\\Delta T_2}\\right)^c",
      substitution: "N_f2 / 2,000 = (100 / 50)^(2.5) = 2^(2.5)",
      calculation: "2^(2.5) = 5.657 ⇒ N_f2 = 2,000 × 5.657 = 11,314 cycles",
      finalAnswer: "N_f2 = 11,314 thermal cycles (5.66× longer life)",
      interpretation: "Cutting peak power-cycle ΔT in half via better heatsinking extends solder-joint fatigue life nearly 6×!",
    },
    applications: [
      "AEC-Q100 Grade-0/1 automotive under-hood thermal-cycle qualification.",
      "DVFS/power-gating NBTI guardband budgeting in server CPUs.",
    ],
    commonMistakes: [
      "Confusing TDDB (exponential in E_ox) with Coffin-Manson (power-law in ΔT swing).",
      "Testing only steady-state high temperature without thermal cycling (misses CTE solder fatigue).",
    ],
    summary: [
      "TDDB, BTI, and HCI govern intrinsic oxide/transistor wear-out, while Coffin-Manson governs package ΔT fatigue.",
      "Comprehensive QA combines electrical life, moisture HAST, ESD, and thermal-cycling gates.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-10-1",
        type: "numerical",
        prompt: "Using Coffin-Manson N_f ∝ (ΔT)^(-2.0), if field temperature swing ΔT is 3× smaller than test swing, by what factor does cycle life increase?",
        options: ["9×", "3×", "27×", "6×"],
        correctIndex: 0,
        explanation: "(3)^2.0 = 9× longer cycle life.",
        wrongReason: "Exponent c = 2.0 squares the swing ratio.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-20-10-2",
        type: "conceptual",
        prompt: "Which reliability mechanism causes a gradual upward shift in PMOS |V_th| under prolonged negative gate bias at high temperature, and partially recovers when bias is removed?",
        options: [
          "Negative Bias Temperature Instability (NBTI)",
          "Electromigration (EM)",
          "Coffin-Manson solder fatigue",
          "Charged Device Model ESD",
        ],
        correctIndex: 0,
        explanation: "NBTI breaks/re-passivates Si-H interface bonds under negative gate bias and high T.",
        wrongReason: "EM and solder fatigue are mechanical/atomic migration effects.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-20-10-3",
        type: "conceptual",
        prompt: "What physical event marks the end of Time-Dependent Dielectric Breakdown (TDDB) in a MOSFET gate oxide?",
        options: [
          "Accumulated oxide traps connect into a conductive percolation path, abruptly shorting gate to channel",
          "The silicon substrate melts",
          "Bond wires detach",
          "Threshold voltage drops to −10 V",
        ],
        correctIndex: 0,
        explanation: "Once trap density crosses percolation threshold, a sudden localized breakdown filament forms.",
        wrongReason: "TDDB is a dielectric trap-percolation failure.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-20-10-4",
        type: "conceptual",
        prompt: "Where does Hot-Carrier Injection (HCI) damage occur inside a MOSFET?",
        options: [
          "Near the high-electric-field drain pinch-off edge where accelerated carriers damage the oxide interface",
          "Inside the aluminum bond pads",
          "Inside the PCB FR-4 core",
          "Uniformly across the source contact",
        ],
        correctIndex: 0,
        explanation: "Lateral drain fields accelerate carriers into high-energy 'hot' electrons/holes near the drain.",
        wrongReason: "HCI peaks specifically at the high-field drain edge.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-20-10-5",
        type: "application",
        prompt: "Why does JEDEC qualification require BOTH steady-state HTOL (125 °C) AND Temperature Cycling (−55 °C ↔ +125 °C)?",
        options: [
          "HTOL accelerates temperature-driven silicon/EM wear-out, whereas Temp Cycling drives ΔT CTE solder/package fatigue",
          "Temp Cycling tests only optical LEDs",
          "HTOL tests only mechanical shock",
          "Both test the exact same failure mode",
        ],
        correctIndex: 0,
        explanation: "Steady high T does not induce cyclic CTE shear; ΔT cycling is essential to catch package/solder fatigue.",
        wrongReason: "Different physical laws (Arrhenius vs. Coffin-Manson) require distinct stress profiles.",
        chapterRef: "Ch.10 Sec.10.2",
      },
    ],
    furtherExploration: "Open LAB-20: IC Testing & Reliability to simulate wafer yield, IDDQ fault screening, and Black's EM lifetime.",
  },
];
