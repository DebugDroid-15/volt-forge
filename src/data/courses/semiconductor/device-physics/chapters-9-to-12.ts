import { ChapterContent } from "@/types/learning";

export const DEVICE_PHYSICS_CHAPTERS_9_TO_12: ChapterContent[] = [
  {
    id: "ch-09-nmos-and-pmos-transistor-physics",
    number: 9,
    title: "NMOS and PMOS Transistor Physics",
    readingMinutes: 16,
    badgeTitle: "COMPLEMENTARY DEVICE ARCHITECT",
    introduction: {
      overview:
        "Adding heavily doped source and drain wells flanking the MOS gate turns a vertical capacitor into a lateral four-terminal field-effect switch capable of carrying current when inverted and blocking current in cutoff.",
      whyItMatters:
        "Understanding both n-channel (NMOS) and p-channel (PMOS) polarity, substrate biasing, and body-effect Vth shifts prevents analog matching errors and stacked-gate failures.",
      realWorldConnection:
        "In a 2-input CMOS NAND gate, the top series NMOS transistor experiences nonzero source-to-body voltage VSB > 0, raising its threshold voltage relative to the bottom transistor.",
      prerequisites: "Chapter 6 p-n junction isolation and Chapter 8 MOS threshold voltage Vth.",
    },
    prerequisiteBridge:
      "Connects Chapter 8 MOS inversion with lateral n⁺/p and p⁺/n source-drain junctions; defines complementary NMOS/PMOS symmetry and body-effect modulation.",
    equationIds: ["SEMI-MOS-BODY-001"],
    labPredictionPrompt:
      "Predict what happens to an NMOS transistor's threshold voltage when the source rises +1.2 V above the grounded p-body.",
    learningObjectives: [
      "Specify terminal polarities, substrate wells, and majority/inversion carriers for NMOS and PMOS devices.",
      "Explain why source/body and drain/body p-n junctions must stay reverse- or zero-biased during normal switching.",
      "Calculate body-effect threshold shift ΔVth = γ [√(2φF + VSB) − √(2φF)].",
      "Contrast electron vs. hole channel mobility and resulting PMOS/NMOS sizing ratios.",
    ],
    foundationalConcepts: [
      "Four-Terminal Symmetry: NMOS sits in a p-substrate (or p-well) with n⁺ source/drain; PMOS sits in an n-well with p⁺ source/drain and inverted terminal voltage signs.",
      "Source/Drain Role Assignment: in NMOS, whichever n⁺ terminal has lower potential supplies electrons and acts as the Source; in PMOS, whichever p⁺ terminal has higher potential supplies holes.",
      "Body Effect (Back-Gate Modulation): reverse-biasing the source-to-body junction (VSB > 0 for NMOS) widens the depletion charge beneath the channel, demanding higher gate voltage to invert.",
    ],
    detailedTheory: [
      {
        heading: "NMOS vs. PMOS Structure and Well Isolation",
        body: "An NMOS transistor uses a p-type body tied to the lowest circuit rail (GND) so both n⁺ source and drain junctions remain reverse-biased. A PMOS transistor sits inside an n-type well tied to the highest rail (VDD), inverting the surface from n-type to a p-type hole channel whenever VGS becomes more negative than Vtp (e.g., Vtp = −0.45 V). Because hole mobility μp is roughly 2×–3× lower than electron mobility μn, PMOS transistors are drawn wider for equal drive strength.",
        assumptions: "Long-channel uniform body doping without deep retrograded halo implants.",
      },
      {
        heading: "Body Effect Parameter γ",
        body: "When source voltage rises by VSB > 0 above body potential, surface band bending at inversion increases from 2φF to (2φF + VSB). Because depletion charge grows as √(2 q εs NA (2φF + VSB)), threshold voltage shifts upward by ΔVth = γ [√(2φF + VSB) − √(2φF)], where body-effect coefficient γ = √(2 q εs NA) / Cox.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 9.1 — Dual-well CMOS cross-section showing NMOS in p-substrate alongside PMOS in isolated n-well.",
    },
    equations: [
      {
        label: "Body-Effect Threshold Modulation",
        latex: "V_{th}(V_{SB}) = V_{th0} + \\gamma\\left(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F}\\right), \\qquad \\gamma = \\frac{\\sqrt{2 q \\varepsilon_s N_A}}{C_{ox}}",
        variables: [
          { symbol: "V_th0", meaning: "Zero-body-bias threshold voltage", unit: "V" },
          { symbol: "γ", meaning: "Body-effect coefficient", unit: "V^(1/2)" },
          { symbol: "V_SB", meaning: "Source-to-body reverse bias", unit: "V" },
          { symbol: "2φ_F", meaning: "Strong-inversion surface potential", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Replace equilibrium depletion potential 2φF inside |Qdep| with (2φF + VSB) when a source-body reverse bias VSB is present.",
      "Subtract zero-bias threshold depletion drop √(2 q εs NA · 2φF)/Cox from the biased drop √(2 q εs NA (2φF + VSB))/Cox.",
      "Factor out body-effect coefficient γ = √(2 q εs NA) / Cox.",
    ],
    workedExample: {
      title: "Body-Effect Vth Shift in a Stacked NMOS Device",
      given: "NMOS with NA = 1.0 × 10¹⁷ cm⁻³, Cox = 6.906 × 10⁻⁷ F/cm², εs = 1.036 × 10⁻¹² F/cm, 2φF = 0.833 V, Vth0 = 0.474 V, operated at VSB = 1.2 V.",
      required: "Body-effect parameter γ and shifted threshold voltage Vth.",
      formulaLatex: "\\gamma = \\frac{\\sqrt{2 q \\varepsilon_s N_A}}{C_{ox}}, \\qquad V_{th} = V_{th0} + \\gamma\\left(\\sqrt{2\\phi_F + V_{SB}} - \\sqrt{2\\phi_F}\\right)",
      substitution: "√(2 × 1.602×10⁻¹⁹ × 1.036×10⁻¹² × 10¹⁷) = 1.822 × 10⁻⁷;  γ = 1.822×10⁻⁷ / 6.906×10⁻⁷ = 0.2638 V^(1/2)",
      calculation: "ΔVth = 0.2638 × (√2.033 − √0.833) = 0.2638 × (1.4258 − 0.9127) = 0.135 V;  Vth = 0.474 + 0.135",
      finalAnswer: "γ = 0.264 V^(1/2),  Vth = 0.609 V",
      interpretation:
        "Raising the source 1.2 V above body reduces available gate overdrive by 135 mV, slowing stacked pull-down chains.",
    },
    applications: [
      "Adaptive body biasing uses negative VSB (reverse body bias) during sleep mode to raise Vth and cut standby leakage.",
      "Isolated deep-n-well p-wells allow analog differential pairs to tie source directly to local body, eliminating VSB error.",
    ],
    commonMistakes: [
      "Forward-biasing source/drain junctions against substrate, triggering latchup or massive leakage.",
      "Assuming PMOS threshold voltage Vtp is positive in standard enhancement-mode CMOS (it is negative, VGS < Vtp turns it on).",
    ],
    summary: [
      "MOSFETs require reverse/zero-biased source/drain-to-body junctions and turn on once gate overdrive exceeds threshold.",
      "Source-to-body reverse bias VSB expands depletion charge beneath the gate and shifts Vth upward via γ.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch9-q1",
        type: "conceptual",
        prompt: "In an enhancement-mode PMOS transistor with Vtp = −0.45 V and source tied to VDD = 1.2 V, which gate voltage VG turns the channel ON strongly?",
        options: ["VG = 0 V (VGS = −1.2 V)", "VG = 1.2 V (VGS = 0 V)", "VG = +2.0 V (VGS = +0.8 V)"],
        correctIndex: 0,
        explanation: "PMOS turns on when VGS is more negative than Vtp (−1.2 V < −0.45 V, giving |VGS| > |Vtp|).",
        wrongReason: "PMOS attracts positive holes to the surface when the gate is pulled negative relative to the source.",
        chapterRef: "ch-09-nmos-and-pmos-transistor-physics",
      },
      {
        id: "dev-ch9-q2",
        type: "numerical",
        prompt: "An NMOS has Vth0 = 0.45 V, γ = 0.30 V^(1/2), 2φF = 0.80 V, and VSB = 0.894 V (so 2φF + VSB = 1.694 V ≈ 1.30² and √0.80 ≈ 0.894). What is ΔVth?",
        options: ["+0.122 V", "−0.122 V", "+0.406 V"],
        correctIndex: 0,
        explanation: "ΔVth = 0.30 × (1.30 − 0.894) = 0.30 × 0.406 = +0.122 V.",
        wrongReason: "Reverse source-body bias increases |Vth| positively in NMOS.",
        chapterRef: "ch-09-nmos-and-pmos-transistor-physics",
      },
      {
        id: "dev-ch9-q3",
        type: "mcq",
        prompt: "How does an n-well isolate a PMOS transistor built inside a p-type silicon wafer?",
        options: [
          "Tying the n-well to VDD reverse-biases the p-substrate/n-well junction and prevents current leakage",
          "The n-well acts as a glass insulator",
          "The n-well melts away between devices",
        ],
        correctIndex: 0,
        explanation: "A reverse-biased well diode provides high-impedance electrical isolation between adjacent wells and substrate.",
        wrongReason: "Isolation comes from a reverse-biased p-n junction depletion barrier (combined with Shallow Trench Isolation oxides).",
        chapterRef: "ch-09-nmos-and-pmos-transistor-physics",
      },
      {
        id: "dev-ch9-q4",
        type: "conceptual",
        prompt: "Why does reducing gate oxide thickness tox shrink body-effect sensitivity γ?",
        options: [
          "Higher Cox increases gate control relative to substrate depletion charge",
          "Thinner oxide removes all dopants from silicon",
          "Thinner oxide turns silicon into GaAs",
        ],
        correctIndex: 0,
        explanation: "Because γ = √(2qεsNA)/Cox, larger Cox directly lowers γ and weakens back-gate modulation.",
        wrongReason: "Check Cox in the denominator of γ.",
        chapterRef: "ch-09-nmos-and-pmos-transistor-physics",
      },
      {
        id: "dev-ch9-q5",
        type: "application",
        prompt: "Why can an NMOS pass-transistor not pull an output node cleanly all the way up to VDD = 1.2 V when its gate is at 1.2 V?",
        options: [
          "Output stalls around VDD − Vth(VSB) because VGS shrinks while body-effect Vth rises as source approaches VDD",
          "NMOS drains conduct only holes above 0.5 V",
          "Drain current reverses direction at VDD/2",
        ],
        correctIndex: 0,
        explanation: "Once the source charges to VDD − Vth, VGS drops to threshold and the channel cuts off (and body effect raises Vth further).",
        wrongReason: "NMOS passes a strong '0' (GND) cleanly, but a degraded weak '1'.",
        chapterRef: "ch-09-nmos-and-pmos-transistor-physics",
      },
    ],
    references: [
      "Taur, Y., & Ning, T. H. Fundamentals of Modern VLSI Devices.",
      "Streetman, B. G., & Banerjee, S. K. Solid State Electronic Devices.",
    ],
    furtherExploration: "Proceed to Chapter 10 to integrate channel charge along x from source to drain and derive the Square-Law I-V equations.",
  },
  {
    id: "ch-10-mosfet-current-voltage-charact",
    number: 10,
    title: "MOSFET Current-Voltage Characteristics",
    readingMinutes: 19,
    badgeTitle: "SQUARE-LAW DEVICE MODELER",
    introduction: {
      overview:
        "Integrating mobile inversion charge induced by the gate along a channel subjected to a lateral drain-to-source voltage yields the foundational long-channel Square-Law equations used across analog and digital circuit design.",
      whyItMatters:
        "Knowing exactly when a MOSFET operates in cutoff, linear triode (voltage-controlled resistor), or saturation (voltage-controlled current source) underpins every amplifier and logic delay equation.",
      realWorldConnection:
        "Analog designers intentionally bias MOSFETs in saturation where transconductance gm = ∂ID/∂VGS provides voltage amplification, whereas pass switches operate in deep triode.",
      prerequisites: "Chapter 5 drift current and Chapter 9 threshold voltage.",
    },
    prerequisiteBridge:
      "Combines Chapter 5 lateral drift with Chapter 8 inversion charge under the gradual-channel approximation; canonical owner of SEMI-MOS-001.",
    equationIds: ["SEMI-MOS-001"],
    labPredictionPrompt:
      "Hold VGS fixed at 1.5 V (Vth = 0.5 V) and sweep VDS from 0 to 2.0 V: identify the exact drain voltage where channel pinch-off begins.",
    learningObjectives: [
      "State the Gradual-Channel Approximation (GCA) and integrate mobile sheet charge Qinv(x) along the channel.",
      "Classify cutoff (VGS < Vth), triode/linear (VDS < VGS − Vth), and saturation (VDS ≥ VGS − Vth) regimes.",
      "Explain physical channel pinch-off at the drain without falsely assuming drain current drops to zero.",
      "Calculate drain current ID and small-signal transconductance gm in both triode and saturation.",
    ],
    foundationalConcepts: [
      "Overdrive Voltage Vov = VGS − Vth: excess gate voltage above threshold creating mobile inversion charge Qinv = −Cox (VGS − V(x) − Vth).",
      "Triode (Ohmic) Region (VDS < Vov): continuous channel exists from source to drain; at tiny VDS, Ron ≈ [μn Cox (W/L) Vov]⁻¹.",
      "Pinch-Off & Saturation (VDS ≥ Vov): mobile charge density approaches zero right at the drain (V(L) = VGS − Vth); excess VDS − Vov drops across a narrow high-field drain pinch-off region, keeping channel current nearly constant.",
    ],
    detailedTheory: [
      {
        heading: "Gradual-Channel Derivation of Triode Current",
        body: "Under GCA, vertical gate field greatly exceeds lateral drain field, so local channel voltage V(x) smoothly reduces effective gate overdrive to (VGS − V(x) − Vth). Sheet current across width W is ID = W μn Cox [VGS − V(x) − Vth] (dV/dx). Integrating x from 0 to L and V from 0 to VDS gives ID = μn Cox (W/L) [(VGS − Vth)VDS − ½ VDS²].",
        assumptions: "Long channel (L ≥ ~1 µm), constant mobility μn, zero source/drain contact resistance, ideal cutoff below Vth.",
      },
      {
        heading: "Pinch-Off Transition to Saturation",
        body: "At VDS = VDS,sat = VGS − Vth, local inversion charge at x = L vanishes ('pinch-off'). Increasing VDS above Vov does NOT open an air gap—electrons arriving from the source shoot through the narrow drain depletion space into the drain contact at the rate set by the pinned boundary potential V(L) ≈ Vov. Substituting VDS = VGS − Vth yields ideal Square-Law saturation ID = ½ μn Cox (W/L) (VGS − Vth)² and transconductance gm = μn Cox (W/L) Vov.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 10.1 — Channel inversion profile in triode vs. pinch-off alongside family of ID-VDS output curves.",
    },
    equations: [
      {
        label: "MOSFET Triode & Saturation Drain Current",
        latex: "I_{D,\\text{triode}} = \\mu_n C_{ox}\\frac{W}{L}\\left[(V_{GS}-V_{th})V_{DS} - \\frac{V_{DS}^2}{2}\\right], \\qquad I_{D,\\text{sat}} = \\frac{1}{2}\\mu_n C_{ox}\\frac{W}{L}(V_{GS}-V_{th})^2",
        variables: [
          { symbol: "μ_n C_ox", meaning: "Process transconductance parameter k'n", unit: "A/V²" },
          { symbol: "W/L", meaning: "Channel width-to-length ratio", unit: "dimensionless" },
          { symbol: "V_GS, V_th", meaning: "Gate-source and threshold voltages", unit: "V" },
          { symbol: "V_DS", meaning: "Drain-to-source voltage", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Express mobile inversion charge density at channel coordinate x: |Qinv(x)| = Cox [VGS − Vth − V(x)].",
      "Insert into lateral drift equation ID = W |Qinv(x)| μn (dV/dx) and separate variables ID dx = W μn Cox [Vov − V] dV.",
      "Integrate x from 0 to L and V from 0 to VDS for triode; substitute VDS = Vov = VGS − Vth for saturation.",
    ],
    workedExample: {
      title: "Triode vs. Saturation Current and Transconductance",
      given: "NMOS transistor with μn Cox = 240 µA/V², W/L = 8, Vth = 0.50 V, gate bias VGS = 1.50 V (Vov = 1.00 V).",
      required: "Drain current ID at VDS = 0.40 V and at VDS = 1.20 V, plus saturation transconductance gm.",
      formulaLatex: "I_{D,\\text{triode}} = k_n'\\frac{W}{L}\\left(V_{ov}V_{DS}-\\frac{V_{DS}^2}{2}\\right), \\qquad g_m = k_n'\\frac{W}{L}V_{ov}",
      substitution: "βn = 240 × 8 = 1920 µA/V²;  At VDS = 0.40 V (< 1.00 V): triode;  At VDS = 1.20 V (≥ 1.00 V): saturation",
      calculation: "Triode ID = 1920 × (1.00×0.40 − 0.5×0.16) = 614.4 µA;  Sat ID = 0.5 × 1920 × 1.00² = 960 µA;  gm = 1920 × 1.00 µS = 1.92 mS",
      finalAnswer: "ID(0.4 V) = 614.4 µA,  ID(1.2 V) = 960 µA,  gm = 1.92 mS",
      interpretation:
        "Beyond VDS = 1.0 V, ideal current stays flat at 960 µA, behaving as a high-impedance current source controlled by VGS.",
    },
    applications: [
      "Differential amplifiers bias input pairs in saturation to maximize gain gm·ro while minimizing input offset.",
      "Deep-triode MOSFETs implement programmable resistors for switched-capacitor sample-and-hold gates.",
    ],
    commonMistakes: [
      "Applying the saturation formula ½ μn Cox (W/L) Vov² when VDS < VGS − Vth.",
      "Thinking channel pinch-off cuts off current to zero; only the local charge at the exact drain boundary pinches down while high field sweeps electrons across.",
    ],
    summary: [
      "Triode occurs for 0 < VDS < VGS − Vth; saturation begins at VDS = VGS − Vth.",
      "Long-channel saturation current scales quadratically with overdrive voltage (VGS − Vth)².",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch10-q1",
        type: "numerical",
        prompt: "An NMOS has Vth = 0.6 V and VGS = 1.6 V. At what minimum VDS does it enter saturation?",
        options: ["1.0 V", "0.6 V", "2.2 V"],
        correctIndex: 0,
        explanation: "Saturation begins when VDS ≥ Vov = VGS − Vth = 1.6 − 0.6 = 1.0 V.",
        wrongReason: "Pinch-off occurs at VGS − Vth, not at Vth or VGS + Vth.",
        chapterRef: "ch-10-mosfet-current-voltage-charact",
      },
      {
        id: "dev-ch10-q2",
        type: "conceptual",
        prompt: "In an ideal long-channel MOSFET at very small VDS ≪ (VGS − Vth), how does the device behave?",
        options: [
          "Like a voltage-controlled linear resistor with conductance proportional to (VGS − Vth)",
          "Like an ideal current source independent of VDS",
          "Like a reverse-biased diode",
        ],
        correctIndex: 0,
        explanation: "Dropping the tiny ½VDS² term leaves ID ≈ μn Cox (W/L) (VGS − Vth) VDS, pure Ohm's law.",
        wrongReason: "Current-source behavior occurs in saturation, not at tiny VDS.",
        chapterRef: "ch-10-mosfet-current-voltage-charact",
      },
      {
        id: "dev-ch10-q3",
        type: "mcq",
        prompt: "Which statement accurately describes channel pinch-off at VDS = VGS − Vth?",
        options: [
          "Inversion charge approaches zero at the drain edge while current continues sweeping across the narrow drain field",
          "Drain current immediately drops back to 0 A",
          "The gate disconnects physically from the oxide",
        ],
        correctIndex: 0,
        explanation: "Pinch-off locks the channel voltage at the pinch-off point to VGS − Vth, capping drift current rather than blocking it.",
        wrongReason: "Pinch-off saturates current at its maximum value rather than shutting the device off.",
        chapterRef: "ch-10-mosfet-current-voltage-charact",
      },
      {
        id: "dev-ch10-q4",
        type: "numerical",
        prompt: "In ideal saturation, if overdrive voltage (VGS − Vth) doubles while W/L stays constant, by what factor does ID increase?",
        options: ["4×", "2×", "8×"],
        correctIndex: 0,
        explanation: "Long-channel saturation current obeys the Square Law ID ∝ (VGS − Vth)², so doubling Vov quadruples ID.",
        wrongReason: "Check the exponent on (VGS − Vth) in ID,sat.",
        chapterRef: "ch-10-mosfet-current-voltage-charact",
      },
      {
        id: "dev-ch10-q5",
        type: "application",
        prompt: "To double saturation current without changing gate bias voltages or process parameters, what geometric ratio should a designer double?",
        options: ["Width-to-length ratio W/L", "Gate oxide thickness tox", "Substrate doping NA"],
        correctIndex: 0,
        explanation: "ID scales linearly with W/L; doubling width W at minimum L doubles drive current directly.",
        wrongReason: "Doubling tox halves Cox (halving current), and increasing NA raises Vth (cutting overdrive).",
        chapterRef: "ch-10-mosfet-current-voltage-charact",
      },
    ],
    references: [
      "Taur, Y., & Ning, T. H. Fundamentals of Modern VLSI Devices.",
      "Pierret, R. F. Semiconductor Device Fundamentals.",
    ],
    furtherExploration: "Proceed to Chapter 11 to see how finite channel length, velocity saturation, and short-channel electrostatics modify the ideal Square Law.",
  },
  {
    id: "ch-11-channel-length-modulation-and-s",
    number: 11,
    title: "Channel Length Modulation and Short-Channel Effects",
    readingMinutes: 18,
    badgeTitle: "NANOSCALE DEVICE PHYSICIST",
    introduction: {
      overview:
        "Ideal long-channel theory predicts infinite output resistance and zero subthreshold current. As gate lengths shrink below ~1 µm into the nanoscale regime, 2D drain electrostatics, velocity saturation, and subthreshold diffusion reshape device I-V behavior.",
      whyItMatters:
        "Intrinsic transistor gain (gm·ro), SRAM static leakage, and CMOS delay scaling are all dominated by short-channel physics rather than textbook long-channel Square Law.",
      realWorldConnection:
        "When planar bulk MOSFETs hit insurmountable short-channel DIBL and leakage limits around 28 nm, foundries moved to 3D FinFETs and Gate-All-Around (GAA) nanosheets to restore electrostatic gate control.",
      prerequisites: "Chapter 5 velocity saturation and Chapter 10 MOSFET Square-Law saturation.",
    },
    prerequisiteBridge:
      "Extends Chapter 10 long-channel ID equations with finite drain output conductance λ, Chapter 5 high-field velocity saturation, and 2D short-channel barrier lowering.",
    equationIds: ["SEMI-MOS-CLM-001"],
    labPredictionPrompt:
      "Predict why doubling gate length L from 45 nm to 90 nm increases intrinsic amplifier voltage gain gm·ro even if bias current stays fixed.",
    learningObjectives: [
      "Model finite saturation slope using channel length modulation parameter λ and output resistance ro.",
      "Explain why velocity saturation shifts modern nanoscale ID(VGS) from quadratic to nearly linear overdrive dependence.",
      "Describe Drain-Induced Barrier Lowering (DIBL) and Vth roll-off in 2D short-channel electrostatics.",
      "Define subthreshold swing S (mV/decade) and explain the 60 mV/dec Boltzmann thermal limit at 300 K.",
    ],
    foundationalConcepts: [
      "Channel Length Modulation (CLM): excess drain bias ΔV = VDS − Vov widens the drain depletion length ΔL, shortening effective channel length Leff = L − ΔL and raising ID by factor (1 + λ VDS).",
      "Velocity Saturation: once lateral electric field exceeds ℰsat = 2vsat/μn, carriers reach terminal drift speed vsat, replacing (VGS − Vth)² with linear (VGS − Vth) scaling.",
      "Subthreshold Conduction & Swing S: below Vth, weak-inversion diffusion flows exponentially (ID ∝ exp(VGS / (m VT))), bounded ideally at S ≥ ln(10)·VT ≈ 60 mV/decade at 300 K.",
    ],
    detailedTheory: [
      {
        heading: "Channel Length Modulation and Output Resistance ro",
        body: "For finite channel length L, increasing VDS beyond VDS,sat causes the pinch-off point to shift slightly toward the source by ΔL, shrinking effective length to L − ΔL. To first order, ID = ID,sat0 (1 + λ VDS), where λ ∝ 1/L. Differentiating yields output resistance ro = (∂ID/∂VDS)⁻¹ ≈ 1 / (λ ID,sat0). Short channels have larger λ and thus lower output resistance and lower amplifier gain.",
        assumptions: "First-order linear CLM approximation valid well below drain-to-source punchthrough.",
      },
      {
        heading: "Velocity Saturation, DIBL, and Subthreshold Slope",
        body: "At 45 nm–5 nm gate lengths, even 0.8 V produces fields > 10⁵ V/cm, saturating carrier velocity so ID,vsat ≈ W Cox vsat (VGS − Vth − VDS,sat). Simultaneously, drain field lines penetrate under the gate, lowering the source injection barrier (DIBL: ΔVth = −η VDS) and worsening subthreshold leakage. Below Vth, carrier diffusion across the source barrier produces subthreshold swing S = ln(10)(kBT/q)(1 + Cdep/Cox), fundamentally bounded above ~60 mV/dec at 300 K.",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 11.1 — Drain-Induced Barrier Lowering (DIBL) and sloped CLM saturation output curves.",
    },
    equations: [
      {
        label: "Channel Length Modulation, Output Resistance & Subthreshold Swing",
        latex: "I_D = I_{D,\\text{sat0}}(1 + \\lambda V_{DS}), \\qquad r_o \\approx \\frac{1}{\\lambda I_{D,\\text{sat0}}}, \\qquad S = \\frac{k_B T}{q}\\ln(10)\\left(1 + \\frac{C_{dep}}{C_{ox}}\\right)",
        variables: [
          { symbol: "λ", meaning: "Channel-length modulation parameter (∝ 1/L)", unit: "V⁻¹" },
          { symbol: "r_o", meaning: "Small-signal MOSFET output resistance", unit: "Ω" },
          { symbol: "S", meaning: "Subthreshold swing per decade of drain current", unit: "mV/dec" },
        ],
      },
    ],
    derivationSteps: [
      "Approximate shortened effective channel length ratio L/(L − ΔL) ≈ 1 + ΔL/L ≈ 1 + λ VDS.",
      "Take derivative ∂ID/∂VDS = λ ID,sat0 and invert to obtain ro ≈ 1 / (λ ID,sat0).",
      "Compute subthreshold current gate sensitivity using capacitive voltage divider ψs / VGS = Cox / (Cox + Cdep) to derive S.",
    ],
    workedExample: {
      title: "Saturation Output Resistance and High-Field Velocity Saturation Check",
      given: "NMOS with ideal saturation current ID,sat0 = 0.96 mA, CLM parameter λ = 0.08 V⁻¹, operated at VDS = 1.80 V; electron parameters vsat = 1.0 × 10⁷ cm/s, μn = 400 cm²/(V·s).",
      required: "Actual drain current ID, output resistance ro, and critical velocity-saturation field ℰsat.",
      formulaLatex: "I_D = I_{D,\\text{sat0}}(1 + \\lambda V_{DS}), \\qquad r_o = \\frac{1}{\\lambda I_{D,\\text{sat0}}}, \\qquad \\mathcal{E}_{\\text{sat}} = \\frac{2 v_{\\text{sat}}}{\\mu_n}",
      substitution: "ID = 0.96 mA × (1 + 0.08 × 1.80);  ro = 1 / (0.08 × 0.96×10⁻³);  ℰsat = 2 × 10⁷ / 400",
      calculation: "ID = 0.96 × 1.144 = 1.098 mA;  ro = 13,021 Ω = 13.0 kΩ;  ℰsat = 5.0 × 10⁴ V/cm = 5.0 V/µm",
      finalAnswer: "ID = 1.10 mA,  ro = 13.0 kΩ,  ℰsat = 5.0 V/µm",
      interpretation:
        "Even a modest 1 V drop across a 0.2 µm channel hits the 5 V/µm velocity-saturation threshold, capping carrier speed and flattening overdrive scaling.",
    },
    applications: [
      "Analog current mirrors use 3×–5× longer than minimum L devices specifically to drive λ down and boost ro.",
      "FinFETs wrap the gate on three sides to maximize Cox/Cdep, pushing subthreshold swing S close to 65 mV/dec.",
    ],
    commonMistakes: [
      "Assuming a MOSFET draws strictly zero current when VGS < Vth; subthreshold exponential leakage persists and dominates standby battery drain.",
      "Using minimum-length L in high-gain analog stages where large λ cripples output resistance ro.",
    ],
    summary: [
      "Shortening channel length L reduces output resistance (ro ∝ L), induces velocity saturation, and degrades threshold stability via DIBL.",
      "Room-temperature Boltzmann carrier statistics restrict conventional MOSFET subthreshold slope to S ≥ 60 mV/decade.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch11-q1",
        type: "numerical",
        prompt: "If a transistor carries ID,sat0 = 0.50 mA with λ = 0.10 V⁻¹, what is its approximate small-signal output resistance ro?",
        options: ["20 kΩ", "2.0 kΩ", "50 kΩ"],
        correctIndex: 0,
        explanation: "ro ≈ 1 / (λ ID,sat0) = 1 / (0.10 × 0.0005) = 1 / 0.00005 = 20,000 Ω = 20 kΩ.",
        wrongReason: "Remember to express ID in amperes (0.50 mA = 5 × 10⁻⁴ A).",
        chapterRef: "ch-11-channel-length-modulation-and-s",
      },
      {
        id: "dev-ch11-q2",
        type: "conceptual",
        prompt: "What happens to the threshold voltage Vth of a short-channel MOSFET as drain bias VDS increases under strong DIBL?",
        options: [
          "Vth decreases, allowing extra subthreshold leakage even at VGS = 0 V",
          "Vth increases linearly with VDS",
          "Vth remains strictly constant",
        ],
        correctIndex: 0,
        explanation: "Drain electric field lines reach toward the source and lower the potential barrier holding electrons back, dropping Vth.",
        wrongReason: "Drain-Induced Barrier Lowering lowers, rather than raises, the threshold barrier.",
        chapterRef: "ch-11-channel-length-modulation-and-s",
      },
      {
        id: "dev-ch11-q3",
        type: "mcq",
        prompt: "What is the minimum ideal room-temperature (300 K) subthreshold swing S for a conventional MOSFET when Cdep → 0?",
        options: ["~60 mV/decade", "~1 mV/decade", "~250 mV/decade"],
        correctIndex: 0,
        explanation: "Setting Cdep/Cox = 0 yields S = (kBT/q) ln(10) = 25.85 mV × 2.3026 ≈ 59.5 mV/decade.",
        wrongReason: "Thermal Boltzmann carrier tails prevent sharper turn-off without cooling or non-Boltzmann tunneling devices.",
        chapterRef: "ch-11-channel-length-modulation-and-s",
      },
      {
        id: "dev-ch11-q4",
        type: "conceptual",
        prompt: "Why does saturation current in a 28 nm MOSFET scale closer to (VGS − Vth)^1.2 than (VGS − Vth)²?",
        options: [
          "Carriers reach saturation velocity vsat early in the channel before pinch-off",
          "Gate oxide becomes superconducting",
          "Source and drain interchange dynamically",
        ],
        correctIndex: 0,
        explanation: "Under velocity saturation, ID ≈ W Cox vsat (VGS − Vth) grows linearly rather than quadratically with overdrive.",
        wrongReason: "Look at high lateral field velocity clamping.",
        chapterRef: "ch-11-channel-length-modulation-and-s",
      },
      {
        id: "dev-ch11-q5",
        type: "application",
        prompt: "How do 3D FinFETs suppress DIBL and short-channel Vth roll-off compared to planar bulk MOSFETs?",
        options: [
          "Wrapping the gate around three sides of a thin silicon fin strengthens gate electrostatic control over the channel",
          "FinFETs double the supply voltage to 5 V",
          "FinFETs eliminate gate oxides completely",
        ],
        correctIndex: 0,
        explanation: "Multi-gate fin geometry shields the channel body from drain electric field penetration.",
        wrongReason: "Electrostatic shielding by the surrounding gate is the core motivation behind FinFET and GAA nanosheet architectures.",
        chapterRef: "ch-11-channel-length-modulation-and-s",
      },
    ],
    references: [
      "Taur, Y., & Ning, T. H. Fundamentals of Modern VLSI Devices.",
      "Sze, S. M., & Ng, K. K. Physics of Semiconductor Devices.",
    ],
    furtherExploration: "Proceed to Chapter 12 to pair NMOS and PMOS devices into zero-static-power CMOS logic gates and inverters.",
  },
  {
    id: "ch-12-cmos-technology-and-device-app",
    number: 12,
    title: "CMOS Technology and Device Applications",
    readingMinutes: 16,
    badgeTitle: "CMOS CIRCUIT & POWER SPECIALIST",
    introduction: {
      overview:
        "Pairing complementary enhancement NMOS pull-down and PMOS pull-up networks creates CMOS logic—an inverter topology drawing virtually zero DC current in steady '0' or '1' states while delivering full rail-to-rail voltage swing.",
      whyItMatters:
        "Every billion-transistor microprocessor owes its thermal feasibility to complementary CMOS static power suppression and well-understood dynamic CV²f energy scaling.",
      realWorldConnection:
        "Modern mobile SoCs throttle clock frequency f and scale supply voltage VDD simultaneously (DVFS) because dynamic power drops quadratically with VDD.",
      prerequisites: "Chapter 9 complementary PMOS/NMOS polarity and Chapter 10 I-V equations.",
    },
    prerequisiteBridge:
      "Synthesizes Chapters 9–11 device physics into circuit-level CMOS inverter VTC matching, propagation delay, and CV²f energy dissipation; bridges directly into LAB-03 (Digital Logic) and LAB-04 (VLSI).",
    equationIds: ["SEMI-CMOS-001"],
    labPredictionPrompt:
      "Predict what happens to a CMOS inverter's voltage transfer threshold VM if PMOS width equals NMOS width even though μn = 2.5 μp.",
    learningObjectives: [
      "Trace NMOS and PMOS operating states across the five regions of a CMOS inverter Voltage Transfer Characteristic (VTC).",
      "Size PMOS-to-NMOS aspect ratio (W/L)p / (W/L)n for symmetric switching threshold VM = VDD/2.",
      "Partition CMOS power into dynamic switching (α CL VDD² f), short-circuit crowbar current, and static leakage.",
      "Calculate dynamic switching power and propagation-delay trade-offs under supply voltage scaling.",
    ],
    foundationalConcepts: [
      "Rail-to-Rail Complementary Switching: at VIN = 0, NMOS is off and PMOS pulls VOUT cleanly to VDD; at VIN = VDD, PMOS is off and NMOS pulls VOUT cleanly to GND.",
      "Symmetric Sizing Rule (βn = βp): equating μn Cox (W/L)n = μp Cox (W/L)p places the switching midpoint VM near VDD/2 with equal rise/fall currents.",
      "Dynamic Switching Energy E = CL VDD²: each full 0→1→0 charge/discharge cycle draws CL VDD² from the supply—half dissipated in PMOS charging, half in NMOS discharging.",
    ],
    detailedTheory: [
      {
        heading: "Inverter Voltage Transfer Characteristic and Matched Sizing",
        body: "Sweeping VIN from 0 to VDD passes the inverter through five operating regions: (1) VIN < Vtn: NMOS off, PMOS triode (VOUT = VDD); (2) NMOS saturation, PMOS triode; (3) transition point VM where both NMOS and PMOS saturate; (4) NMOS triode, PMOS saturation; (5) VIN > VDD + Vtp: PMOS off, NMOS triode (VOUT = 0). Equating saturation currents at VM = VDD/2 with |Vtp| = Vtn requires βn = βp, so (W/L)p = (μn/μp)(W/L)n.",
        assumptions: "Symmetric threshold magnitudes |Vtp| ≈ Vtn and negligible short-channel asymmetry.",
      },
      {
        heading: "Dynamic Power vs. Delay Trade-Offs",
        body: "Charging load capacitance CL through PMOS and discharging it through NMOS dissipates average switching power Pdyn = α CL VDD² f, where α is switching activity factor (probability of a 0→1 energy transition per clock cycle). Lowering VDD quadratically slashes dynamic power, but simultaneously diminishes gate overdrive (VDD − Vth) and slows gate propagation delay τp ∝ CL VDD / [β (VDD − Vth)^α_v].",
      },
    ],
    diagram: {
      kind: "mosfet-band",
      caption: "Figure 12.1 — Complementary CMOS inverter schematic, VTC switching regions, and rail-to-rail transition current.",
    },
    equations: [
      {
        label: "Matched CMOS Ratio & Dynamic Switching Power",
        latex: "\\frac{(W/L)_p}{(W/L)_n} = \\frac{\\mu_n}{\\mu_p}, \\qquad P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f",
        variables: [
          { symbol: "μ_n / μ_p", meaning: "Electron-to-hole mobility ratio", unit: "dimensionless" },
          { symbol: "α", meaning: "Switching activity factor per cycle", unit: "dimensionless" },
          { symbol: "C_L", meaning: "Total load capacitance at output node", unit: "F" },
          { symbol: "f", meaning: "Clock frequency", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Equate NMOS and PMOS saturation currents at VIN = VOUT = VM = VDD/2 with |Vtp| = Vtn to cancel (VDD/2 − Vth)² and yield βn = βp.",
      "Integrate supply current VDD ∫ idd dt during 0→VDD rise to find total drawn energy CL VDD², yielding ½ CL VDD² stored on CL and ½ CL VDD² lost in PMOS.",
      "Multiply energy per switching cycle CL VDD² by average transition rate α·f to obtain dynamic power Pdyn.",
    ],
    workedExample: {
      title: "Symmetric CMOS Inverter Sizing and Dynamic Power Budget",
      given: "Process has μn = 450 cm²/(V·s), μp = 180 cm²/(V·s), NMOS aspect ratio (W/L)n = 4, load CL = 50 fF, VDD = 1.2 V, f = 2.0 GHz, activity α = 0.25.",
      required: "Matched PMOS ratio (W/L)p for VM ≈ VDD/2, and average dynamic power Pdyn.",
      formulaLatex: "(W/L)_p = (W/L)_n \\frac{\\mu_n}{\\mu_p}, \\qquad P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f",
      substitution: "(W/L)p = 4 × (450 / 180);  Pdyn = 0.25 × (50 × 10⁻¹⁵ F) × (1.2 V)² × (2.0 × 10⁹ Hz)",
      calculation: "(W/L)p = 4 × 2.5 = 10;  Pdyn = 0.25 × 50×10⁻¹⁵ × 1.44 × 2.0×10⁹ = 3.6 × 10⁻⁵ W",
      finalAnswer: "(W/L)p = 10,  Pdyn = 36.0 µW",
      interpretation:
        "Widening PMOS by 2.5× equalizes pull-up and pull-down strength, while a single loaded gate switching 25% of cycles at 2 GHz burns 36 µW.",
    },
    applications: [
      "DVFS (Dynamic Voltage and Frequency Scaling) cuts VDD during light workloads to achieve cubic-like power savings.",
      "FinFET CMOS processes achieve nearly balanced electron/hole mobility via strain, lowering (W/L)p/(W/L)n ratios near 1.2–1.5.",
    ],
    commonMistakes: [
      "Computing dynamic energy as ½ CL VDD² per full cycle instead of CL VDD² (forgetting the supply supplies twice the stored capacitor energy).",
      "Ignoring static subthreshold leakage VDD·Ioff, which becomes comparable to dynamic power in deep-submicron chips.",
    ],
    summary: [
      "Complementary CMOS eliminates DC static conduction paths in steady logic states.",
      "Dynamic switching power scales as α CL VDD² f, making supply voltage reduction the single strongest lever against chip thermal limits.",
    ],
    knowledgeCheck: [
      {
        id: "dev-ch12-q1",
        type: "numerical",
        prompt: "If μn = 3.0 μp and a CMOS inverter uses (W/L)n = 2, what (W/L)p gives symmetric drive strength βp = βn?",
        options: ["6", "2", "0.67"],
        correctIndex: 0,
        explanation: "To offset 3× lower hole mobility, PMOS width must be scaled 3× larger: (W/L)p = 3 × 2 = 6.",
        wrongReason: "Multiply (W/L)n by μn/μp rather than dividing.",
        chapterRef: "ch-12-cmos-technology-and-device-app",
      },
      {
        id: "dev-ch12-q2",
        type: "numerical",
        prompt: "Reducing VDD from 1.2 V to 0.6 V at fixed CL, α, and f reduces dynamic switching power Pdyn by what factor?",
        options: ["4× reduction", "2× reduction", "8× reduction"],
        correctIndex: 0,
        explanation: "Dynamic power scales as VDD², so halving supply voltage cuts switching power to (1/2)² = 1/4.",
        wrongReason: "Recall Pdyn = α CL VDD² f depends on VDD squared.",
        chapterRef: "ch-12-cmos-technology-and-device-app",
      },
      {
        id: "dev-ch12-q3",
        type: "conceptual",
        prompt: "Where does the other ½ CL VDD² of supply energy go while charging a load capacitor from 0 V to VDD through a PMOS?",
        options: [
          "Dissipated as Joule heat inside the charging PMOS channel resistance",
          "Radiated out as X-rays",
          "Returned cleanly to VDD",
        ],
        correctIndex: 0,
        explanation: "Integrating i²R across any resistive RC charging step always dissipates ½ CL VDD² in the switch resistance, regardless of R value.",
        wrongReason: "The ½ CL VDD² charging loss is fundamental to constant-voltage RC charging.",
        chapterRef: "ch-12-cmos-technology-and-device-app",
      },
      {
        id: "dev-ch12-q4",
        type: "mcq",
        prompt: "Why does a CMOS inverter momentarily draw 'short-circuit' crowbar current near VIN = VDD/2?",
        options: [
          "Both NMOS and PMOS conduct simultaneously whenever Vtn < VIN < VDD − |Vtp|",
          "The gate oxide breaks down momentarily",
          "Load capacitance turns negative",
        ],
        correctIndex: 0,
        explanation: "During slow input transitions around midpoint, both transistors are briefly turned on together, creating a temporary VDD-to-GND path.",
        wrongReason: "Fast sharp input rise/fall times minimize the duration of simultaneous conduction.",
        chapterRef: "ch-12-cmos-technology-and-device-app",
      },
      {
        id: "dev-ch12-q5",
        type: "application",
        prompt: "Why are 3-input CMOS NOR gates avoided in high-speed silicon paths compared to 3-input NAND gates?",
        options: [
          "Series-stacked slow PMOS pull-up transistors require enormous area to match pull-up drive",
          "NMOS cannot pass logic '0'",
          "NOR gates violate Boolean algebra",
        ],
        correctIndex: 0,
        explanation: "Stacking three low-mobility PMOS devices in series cuts pull-up current by 3× unless every PMOS is enlarged dramatically.",
        wrongReason: "NAND gates stack faster NMOS devices instead of slower PMOS devices.",
        chapterRef: "ch-12-cmos-technology-and-device-app",
      },
    ],
    references: [
      "Taur, Y., & Ning, T. H. Fundamentals of Modern VLSI Devices.",
      "Rabaey, J. M., Chandrakasan, A., & Nikolic, B. Digital Integrated Circuits.",
    ],
    furtherExploration:
      "Continue to LAB-02 Semiconductor Device Lab to sweep VGS, VDS, and doping interactively, or advance to Course 03 (Digital Logic Foundry).",
  },
];
