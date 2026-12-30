import { ChapterContent } from "@/types/learning";

export const POWER_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-power-electronics",
    number: 1,
    title: "Introduction to Power Electronics",
    readingMinutes: 14,
    badgeTitle: "POWER EFFICIENCY ANALYST",
    introduction: {
      overview:
        "Linear regulators drop excess voltage across dissipative resistive pass transistors—burning Watts of heat whenever step-down ratios are large. Switch-mode power electronics replaces dissipative resistors with lossless inductors, capacitors, and rapid ON/OFF switches to transfer energy at >90% efficiency.",
      whyItMatters:
        "Stepping a 12 V automotive battery down to a 3.3 V microcontroller at 2 A linearly wastes 17.4 W as pure heat (27.5% efficiency), whereas a switch-mode converter delivers the same power with under 0.6 W of heat.",
      realWorldConnection:
        "Every EV traction inverter, USB-PD GaN laptop brick, solar microinverter, and motherboard VRM relies on high-frequency switching topologies rather than linear voltage division.",
      prerequisites: "Course 05 resistive power, inductors, and capacitors.",
    },
    prerequisiteBridge:
      "Transitions from Course 05's dissipative linear circuits into lossless reactive switching energy conversion—quantifying LDO linear waste vs. SMPS efficiency.",
    equationIds: ["PWR-LDO-001"],
    labPredictionPrompt:
      "Compare wasted heat (Watts) and conversion efficiency when stepping 12.0 V down to 3.3 V at 2.0 A using a linear LDO vs. a 92%-efficient Buck converter.",
    learningObjectives: [
      "Contrast linear dissipative regulation (LDO) against switch-mode power conversion (SMPS) across efficiency, ripple, and complexity.",
      "Compute linear regulator efficiency η_LDO ≈ V_out / V_in and dissipated pass-element heat (V_in − V_out) · I_load.",
      "Identify the four primary conversion families: AC→DC (Rectifiers), DC→DC (Choppers/Buck/Boost), DC→AC (Inverters), and AC→AC (Cycloconverters).",
      "Explain why ideal switches dissipate zero power in BOTH completely ON (V_sw = 0) and completely OFF (I_sw = 0) states.",
    ],
    foundationalConcepts: [
      "Zero-Loss Ideal Switch Principle: instantaneous switch power P = V · I equals zero whenever V = 0 (ON short) OR I = 0 (OFF open)—loss occurs ONLY during finite-time transitions or non-zero R_DS(on).",
      "Linear LDO Efficiency Limit (η ≈ V_out / V_in): because load current I_load flows straight from V_in through the series pass FET, input power is V_in · I_load while output is V_out · I_load.",
      "Reactive Filtering: inductors and capacitors store and release switched pulses smoothly without intentional Joule heating.",
    ],
    detailedTheory: [
      {
        heading: "Why Linear Regulation Fails at High Power Ratios",
        body: "An ideal Low-Dropout (LDO) linear regulator acts as an electronically controlled series resistor keeping V_out steady. Neglecting tiny ground quiescent current, I_in = I_out, so efficiency is capped rigidly at η_LDO = P_out / P_in = V_out / V_in. Dropping 12 V → 1.2 V for an SoC yields just 10% efficiency—turning 90% of battery energy into scorching heat! LDOs remain useful only for ultra-low-noise RF/analog loads or tiny ΔV drops (e.g., 1.8 V → 1.5 V).",
        assumptions: "Negligible LDO quiescent bias current I_q ≪ I_load.",
      },
      {
        heading: "Switch-Mode Energy Transfer Paradigm",
        body: "Switch-Mode Power Supplies (SMPS) chop DC input into high-frequency rectangular pulses (tens of kHz to MHz) using power MOSFETs or GaN HEMTs, then average those pulses through lossless LC low-pass filters. Because switches spend ~98% of each period either fully saturated ON (V ≈ 0) or fully OFF (I = 0), efficiency regularly exceeds 90%–98% across wide voltage ratios.",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 1.1 — Dissipative LDO series drop vs. lossless switched LC energy transfer achieving >90% efficiency.",
    },
    equations: [
      {
        label: "Linear Regulator Efficiency & Power Loss vs. SMPS Input Draw",
        latex: "\\eta_{\\text{LDO}} \\approx \\frac{V_{\\text{out}}}{V_{\\text{in}}}, \\qquad P_{\\text{loss,LDO}} = (V_{\\text{in}} - V_{\\text{out}}) I_{\\text{load}}, \\qquad P_{\\text{in,SMPS}} = \\frac{P_{\\text{out}}}{\\eta_{\\text{SMPS}}}",
        variables: [
          { symbol: "V_{\\text{in}}, V_{\\text{out}}", meaning: "Input rail and regulated output voltage", unit: "V" },
          { symbol: "I_{\\text{load}}", meaning: "Continuous DC load current", unit: "A" },
          { symbol: "\\eta_{\\text{SMPS}}", meaning: "Switch-mode converter power efficiency", unit: "fraction" },
        ],
      },
    ],
    derivationSteps: [
      "Compute delivered load power P_out = 3.30 V × 2.00 A = 6.60 W.",
      "Evaluate LDO efficiency 3.30 / 12.0 = 27.5% and wasted pass heat (12.0 − 3.30) × 2.00 = 17.4 W.",
      "Divide P_out by 0.92 for SMPS input power 7.17 W and subtract 6.60 W for SMPS heat loss.",
    ],
    workedExample: {
      title: "12 V-to-3.3 V Regulation: LDO Heat vs. 92% Buck Switcher",
      given: "Convert V_in = 12.0 V down to V_out = 3.30 V at load current I_load = 2.00 A (P_out = 6.60 W). Compare an ideal LDO against a Buck SMPS with η_SMPS = 92.0%.",
      required: "Efficiency and heat dissipated (W) for both topologies, plus input current drawn from the 12 V battery.",
      formulaLatex: "P_{\\text{loss,LDO}} = (12.0 - 3.30)\\times 2.00, \\qquad P_{\\text{loss,SMPS}} = \\frac{6.60}{0.92} - 6.60",
      substitution: "LDO: η = 3.30/12.0;  SMPS: P_in = 6.60 / 0.92 = 7.174 W → I_in = 7.174 / 12.0",
      calculation: "LDO: η = 27.5%, P_loss = 17.40 W, I_in = 2.00 A;  SMPS: η = 92.0%, P_loss = 0.574 W, I_in = 0.598 A",
      finalAnswer: "LDO: 27.5% (17.4 W heat, 2.00 A in);  SMPS: 92.0% (0.57 W heat, 0.60 A in)",
      interpretation:
        "Switching drops wasted heat by 30× (saving a giant heatsink!) while drawing less than one-third the current from the 12 V battery.",
    },
    applications: [
      "Hybrid Power Trees pair an upstream 94% Buck (12 V → 3.8 V) feeding a tiny quiet LDO (3.8 V → 3.3 V) to combine SMPS efficiency with spotless RF PLL noise rejection.",
      "Bidirectional Buck-Boost converters allow EV regenerative braking to return wheel kinetic energy back into high-voltage battery packs.",
    ],
    commonMistakes: [
      "Assuming an LDO has constant 90% efficiency regardless of V_in − V_out headroom.",
      "Measuring SMPS output voltage without an LC filter (raw switch node swings full 0 to V_in!).",
    ],
    summary: [
      "Power electronics achieves >90% efficiency by operating switches strictly ON/OFF alongside lossless L/C filters.",
      "Linear LDOs are bound strictly to η ≈ V_out/V_in and dissipate (V_in − V_out)I_load as heat.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch1-q1",
        type: "numerical",
        prompt: "An LDO steps 5.0 V down to 1.0 V at 1.5 A load. How much heat power does the LDO chip dissipate?",
        options: ["6.0 W (20% efficient)", "1.5 W", "7.5 W"],
        correctIndex: 0,
        explanation: "P_loss = (5.0 − 1.0) × 1.5 = 6.0 W (η = 1/5 = 20%).",
        wrongReason: "Multiply voltage drop (V_in − V_out) by load current.",
        chapterRef: "ch-01-introduction-to-power-electronics",
      },
      {
        id: "pwr-ch1-q2",
        type: "conceptual",
        prompt: "Why does an ideal switch-mode converter draw LESS average input current than output load current when stepping DOWN from 24 V to 6 V?",
        options: [
          "Conservation of energy (P_in ≈ P_out): lowering voltage 4× lets average current scale UP 4× cleanly through inductor energy storage",
          "Switches create extra electrons",
          "Capacitors block DC current",
        ],
        correctIndex: 0,
        explanation: "Ideal DC-DC converters act like DC transformers: V_in I_in ≈ V_out I_out.",
        wrongReason: "Only dissipative LDOs keep I_in = I_out!",
        chapterRef: "ch-01-introduction-to-power-electronics",
      },
      {
        id: "pwr-ch1-q3",
        type: "mcq",
        prompt: "Which power conversion category converts a 400 V DC solar/EV battery bus into 240 V_rms 60 Hz AC power?",
        options: ["DC-AC Inverter", "Diode Rectifier", "Buck DC-DC Chopper"],
        correctIndex: 0,
        explanation: "Inverters synthesize variable-frequency AC waveforms from DC buses.",
        wrongReason: "Rectifiers convert AC → DC; Inverters convert DC → AC.",
        chapterRef: "ch-01-introduction-to-power-electronics",
      },
      {
        id: "pwr-ch1-q4",
        type: "conceptual",
        prompt: "During steady switching at 500 kHz, during which exact intervals does a real power MOSFET burn Switching Overlap Loss?",
        options: [
          "Brief rise/fall transition intervals when BOTH V_DS and I_D are simultaneously nonzero",
          "While completely OFF (I_D = 0)",
          "Only at 0 Hz DC",
        ],
        correctIndex: 0,
        explanation: "Simultaneous high voltage and high current during turn-on/turn-off edges creates triangular power spikes.",
        wrongReason: "Fully ON loss is I² R_DS(on) conduction loss; transition loss is switching overlap.",
        chapterRef: "ch-01-introduction-to-power-electronics",
      },
      {
        id: "pwr-ch1-q5",
        type: "application",
        prompt: "When does an analog designer intentionally choose an LDO over a Buck SMPS despite lower efficiency?",
        options: [
          "Powering noise-sensitive RF VCOs or precision ADCs with tiny milliamps and small V_in − V_out headroom",
          "Stepping 400 V down to 12 V at 50 A",
          "Driving 5 kW traction motors",
        ],
        correctIndex: 0,
        explanation: "LDOs emit zero switching harmonics and provide high PSRR for delicate low-power analog rails.",
        wrongReason: "High-power large-step-down rails always require switching converters.",
        chapterRef: "ch-01-introduction-to-power-electronics",
      },
    ],
    references: [
      "Hart, D. W. Power Electronics.",
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 2 to examine real Power MOSFET, IGBT, SiC, and GaN switching loss physics.",
  },
  {
    id: "ch-02-semiconductor-power-switching-devi",
    number: 2,
    title: "Semiconductor Power Switching Devices",
    readingMinutes: 16,
    badgeTitle: "POWER SEMICONDUCTOR ENGINEER",
    introduction: {
      overview:
        "Real power switches aren't ideal zero-ohm shorts: silicon power MOSFETs, IGBTs, Silicon Carbide (SiC), and Gallium Nitride (GaN) HEMTs trade on-state resistance R_DS(on) against gate charge Q_g, voltage blocking rating, and reverse-recovery switching losses.",
      whyItMatters:
        "Picking an oversized low-R_DS(on) MOSFET with huge gate/output capacitance cuts conduction heat yet explodes switching losses at 500 kHz—optimal device selection balances conduction and switching loss evenly.",
      realWorldConnection:
        "800 V EV inverters adopt wide-bandgap SiC MOSFETs for low high-voltage switching loss, while 65 W USB-C chargers adopt 650 V GaN FETs switching cleanly past 300 kHz inside pocket-sized cases.",
      prerequisites: "Chapter 1 switching loss vs. conduction loss and Course 02 MOSFET physics.",
    },
    prerequisiteBridge:
      "Connects Course 02's vertical drift-region MOSFET breakdown and gate capacitance C_ox directly into power-device Figures of Merit (R_DS(on)·Q_g), conduction loss, and switching overlap energy.",
    equationIds: ["PWR-SW-001"],
    labPredictionPrompt:
      "Compute total conduction plus switching overlap power loss in a 48 V, 10 A power MOSFET (R_DS(on) = 12 mΩ, t_r + t_f = 30 ns) operating at 200 kHz.",
    learningObjectives: [
      "Compare Power MOSFETs (fast majority-carrier, R_DS(on) ∝ V_BR^2.5), IGBTs (low-drop bipolar minority saturation for >600 V, slow tail current), SiC MOSFETs, and GaN HEMTs.",
      "Calculate RMS conduction loss P_cond = I_sw,rms² · R_DS(on) (noting R_DS(on) roughly doubles from 25 °C to 125 °C!).",
      "Estimate linear-ramp hard-switching overlap loss P_sw = ½ V_bus I_L (t_r + t_f) f_sw and gate-drive loss P_gate = Q_g V_gs f_sw.",
      "Explain why wide-bandgap SiC (3.26 eV) and GaN (3.4 eV) beat silicon by 10× in breakdown electric field.",
    ],
    foundationalConcepts: [
      "Silicon Breakdown Wall (R_DS(on) ∝ V_BR^2.5): blocking 600 V in silicon needs thick lightly doped drift layers (Course 02 Ch. 6), inflating R_DS(on) severely; wide-bandgap SiC/GaN tolerate 10× higher E_crit for ultra-thin low-R drift regions!",
      "Hard-Switching Overlap Loss (½ V_bus I_L (t_r + t_f) f_sw): scales linearly with switching frequency f_sw, capping silicon IGBT/MOSFET speed.",
      "GaN Zero Reverse Recovery (Q_rr = 0): lateral 2DEG GaN FETs lack an intrinsic p-n body diode, eliminating reverse-recovery Q_rr current spikes in half-bridges!",
    ],
    detailedTheory: [
      {
        heading: "Conduction Loss, Switching Overlap, and Gate Drive Power",
        body: "When a power MOSFET conducts RMS current I_rms, average channel heat equals P_cond = I_rms² R_DS(on)(T_j). During hard-switched turn-on and turn-off transitions over inductive loads, voltage and current cross in linear ramps of durations t_r and t_f, creating triangular energy pulses E_on + E_off ≈ ½ V_bus I_L (t_r + t_f). Multiplying by switching frequency f_sw yields P_sw = ½ V_bus I_L (t_r + t_f) f_sw, while charging gate charge Q_g to driver voltage V_gs adds P_gate = Q_g V_gs f_sw.",
        assumptions: "Piecewise-linear hard-switched inductive voltage/current transitions neglecting Coss and Q_rr spikes.",
      },
      {
        heading: "MOSFET vs. IGBT vs. Wide-Bandgap SiC/GaN",
        body: "Below ~200 V, Silicon Trench MOSFETs dominate with sub-milliohm R_DS(on) and nanosecond edges. Above ~600 V at <20 kHz (industrial motor drives), Silicon IGBTs inject minority holes into the drift layer to hold forward drop flat around ~1.5–2.0 V, yet suffer slow minority 'tail current' turn-off. Between 400 V and 1200 V at high frequency (EV traction, PFC, PD chargers), SiC and GaN achieve silicon-MOSFET speed with ultra-low R_DS(on)·Q_g Figure of Merit!",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 2.1 — Hard-switched inductive turn-on/turn-off V_DS × I_D triangular overlap power spikes vs. conduction I²R loss.",
    },
    equations: [
      {
        label: "MOSFET Conduction, Switching Overlap & Gate Drive Losses",
        latex: "P_{\\text{cond}} = I_{\\text{rms}}^2 R_{DS(\\text{on})}, \\qquad P_{\\text{sw}} = \\frac{1}{2} V_{\\text{bus}} I_L (t_r + t_f) f_{\\text{sw}}, \\qquad P_{\\text{gate}} = Q_g V_{gs} f_{\\text{sw}}",
        variables: [
          { symbol: "I_{\\text{rms}}", meaning: "RMS current flowing through MOSFET channel", unit: "A" },
          { symbol: "R_{DS(\\text{on})}", meaning: "Hot drain-source on-resistance", unit: "Ω" },
          { symbol: "t_r + t_f", meaning: "Combined switching voltage/current overlap time", unit: "s" },
          { symbol: "f_{\\text{sw}}", meaning: "PWM switching frequency", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Compute MOSFET conduction heat: P_cond = (8.0 A)² × 0.012 Ω = 0.768 W.",
      "Compute triangular hard-switching overlap loss: P_sw = 0.5 × 48.0 V × 10.0 A × 30×10⁻⁹ s × 200×10³ Hz.",
      "Sum P_cond + P_sw to inspect switching vs. conduction balance.",
    ],
    workedExample: {
      title: "200 kHz Power MOSFET Conduction vs. Switching Loss Breakdown",
      given: "A 100 V power MOSFET with hot R_DS(on) = 12.0 mΩ and combined transition time t_r + t_f = 30.0 ns switches V_bus = 48.0 V, load I_L = 10.0 A (RMS channel current I_rms = 8.00 A) at f_sw = 200 kHz.",
      required: "Conduction loss P_cond (W), switching overlap loss P_sw (W), and total MOSFET power loss.",
      formulaLatex: "P_{\\text{cond}} = 8.00^2 \\times 0.012, \\qquad P_{\\text{sw}} = 0.5 \\times 48.0 \\times 10.0 \\times 30\\times 10^{-9} \\times 200\\times 10^3",
      substitution: "P_cond = 64.0 × 0.012;  P_sw = 240.0 × (6.0 × 10⁻³)",
      calculation: "P_cond = 0.768 W;  P_sw = 1.440 W;  P_total = 0.768 + 1.440 = 2.208 W",
      finalAnswer: "P_cond = 0.77 W,  P_sw = 1.44 W,  Total MOSFET Loss = 2.21 W",
      interpretation:
        "At 200 kHz, switching overlap already accounts for 65% of total FET heat—showing why pushing frequency to 1 MHz demands faster GaN transitions or Zero-Voltage Soft Switching (ZVS)!",
    },
    applications: [
      "Dead-time control inserts a ~20–50 ns blanking gap so high-side and low-side bridge MOSFETs NEVER turn ON simultaneously (preventing catastrophic 'shoot-through' V_bus shorts!).",
      "Zero-Voltage Switching (ZVS) resonant converters discharge C_oss before turn-on, slashing P_sw down near zero at MHz frequencies.",
    ],
    commonMistakes: [
      "Evaluating P_cond using average current I_avg² R_DS(on) instead of RMS current I_rms² R_DS(on) (RMS current is always ≥ average current for pulsed switch waveforms!).",
      "Using 25 °C datasheet R_DS(on) instead of 100–125 °C hot R_DS(on) (roughly 1.5×–2× higher!).",
    ],
    summary: [
      "Power switch selection balances static I_rms² R_DS(on) conduction loss against frequency-proportional switching overlap and gate charge losses.",
      "Wide-bandgap SiC and GaN shatter silicon's high-voltage R_DS(on) and reverse-recovery ceilings.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch2-q1",
        type: "numerical",
        prompt: "A MOSFET carries a pulsed current of I_rms = 5.0 A through R_DS(on) = 20 mΩ. What is its DC conduction loss?",
        options: ["0.50 W", "0.10 W", "1.00 W"],
        correctIndex: 0,
        explanation: "P_cond = I_rms² · R_DS(on) = 25 × 0.020 = 0.50 W.",
        wrongReason: "Square RMS current before multiplying by resistance.",
        chapterRef: "ch-02-semiconductor-power-switching-devi",
      },
      {
        id: "pwr-ch2-q2",
        type: "conceptual",
        prompt: "Why do high-voltage >600 V silicon IGBTs suffer severe switching losses above ~30 kHz compared to SiC MOSFETs?",
        options: [
          "IGBTs rely on minority-carrier conductivity modulation whose stored holes take hundreds of nanoseconds to recombine ('tail current') during turn-off",
          "IGBTs have zero gate capacitance",
          "SiC cannot block >100 V",
        ],
        correctIndex: 0,
        explanation: "Minority-carrier tail current overlaps full DC bus voltage during turn-off, burning large E_off Joules per cycle.",
        wrongReason: "SiC MOSFETs are unipolar majority-carrier switches with zero minority tail current.",
        chapterRef: "ch-02-semiconductor-power-switching-devi",
      },
      {
        id: "pwr-ch2-q3",
        type: "mcq",
        prompt: "Why do synchronous bridge converters insert a brief ~20–50 ns 'Dead Time' between turning OFF one MOSFET and turning ON its complementary partner?",
        options: [
          "To prevent both high-side and low-side switches from conducting simultaneously and shorting V_bus straight to ground ('shoot-through')",
          "To double output voltage ripple",
          "To increase switching loss",
        ],
        correctIndex: 0,
        explanation: "Even a 10 ns overlap creates massive shoot-through current spikes across the DC link.",
        wrongReason: "Avoid excessive dead time too, because body-diode conduction during dead time adds extra loss!",
        chapterRef: "ch-02-semiconductor-power-switching-devi",
      },
      {
        id: "pwr-ch2-q4",
        type: "numerical",
        prompt: "If switching frequency f_sw doubles from 100 kHz to 200 kHz while keeping V_bus, I_L, and (t_r + t_f) fixed, how does switching loss P_sw change?",
        options: ["Doubles (2×)", "Quadruples (4×)", "Stays unchanged"],
        correctIndex: 0,
        explanation: "P_sw = E_sw_cycle · f_sw scales linearly with switching frequency f_sw.",
        wrongReason: "Gate loss P_gate = Q_g V_gs f_sw also scales linearly with f_sw.",
        chapterRef: "ch-02-semiconductor-power-switching-devi",
      },
      {
        id: "pwr-ch2-q5",
        type: "application",
        prompt: "What distinct advantage makes lateral GaN HEMTs exceptional for 48 V–650 V high-frequency half-bridges?",
        options: [
          "Ultra-low Q_g·R_DS(on) Figure of Merit AND zero parasitic p-n body diode reverse-recovery charge (Q_rr = 0)",
          "Highest thermal conductivity above diamond",
          "Lowest cost at 50 Hz",
        ],
        correctIndex: 0,
        explanation: "Eliminating Q_rr prevents violent reverse-recovery turn-on spikes in hard-switched totem-pole PFC and Class-D bridges.",
        wrongReason: "Silicon MOSFETs carry an intrinsic p-n body diode that injects minority Q_rr charges.",
        chapterRef: "ch-02-semiconductor-power-switching-devi",
      },
    ],
    references: [
      "Hart, D. W. Power Electronics.",
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 3 to convert AC mains into smooth or phase-controlled DC via Diode Bridges and Thyristor Rectifiers.",
  },
  {
    id: "ch-03-diode-and-controlled-rectifiers",
    number: 3,
    title: "Diode and Controlled Rectifiers",
    readingMinutes: 15,
    badgeTitle: "RECTIFIER & PFC ARCHITECT",
    introduction: {
      overview:
        "Before DC-DC converters can step down laptop or industrial rails, front-end rectifiers convert sinusoidal 50/60 Hz AC mains into unidirectional DC—either passively with Diode Bridges or actively via phase-triggered Thyristors (SCRs) and Power Factor Correction (PFC).",
      whyItMatters:
        "Naive diode bridge + giant bulk capacitor chargers draw narrow jagged current spikes strictly at sine peaks—wreaking terrible Total Harmonic Distortion (THD) and poor Power Factor (~0.5–0.6) on utility grids.",
      realWorldConnection:
        "All power supplies above 75 W in modern regions pair a full-wave diode bridge with an active Boost PFC front-end to force input current cleanly sinusoidal in phase with AC voltage (PF > 0.99).",
      prerequisites: "Course 02 Chapter 7 diode I-V behavior and AC RMS vs. peak amplitude.",
    },
    prerequisiteBridge:
      "Applies Course 02 diode rectification to high-power 1-phase/3-phase bridges, SCR phase-angle control V_dc(α), and AC Power Factor / THD metrics.",
    equationIds: ["PWR-RECT-001"],
    labPredictionPrompt:
      "Compare average unfiltered DC output voltage of a 120 V_rms full-wave bridge rectifier vs. a phase-controlled SCR bridge triggered at delay angle α = 60°.",
    learningObjectives: [
      "Compute average DC output V_dc = 2 V_m / π (unfiltered) and Peak Inverse Voltage (PIV = V_m) across a 4-diode Full-Wave Bridge.",
      "Size bulk capacitor C ≈ I_load / (2 f_line ΔV_ripple) for capacitor-filtered diode rectifiers.",
      "Calculate phase-controlled thyristor/SCR output V_dc(α) = (V_m / π)(1 + cos α) (half-controlled) or (2 V_m / π) cos α (fully controlled).",
      "Separate Displacement Power Factor (cos φ_1) from Distortion Power Factor (1 / √(1 + THD²)) to explain grid harmonic rules.",
    ],
    foundationalConcepts: [
      "Bridge Diode PIV Advantage: a 4-diode full-wave bridge subjects each reverse diode strictly to V_m (peak AC), whereas a center-tapped 2-diode rectifier stresses diodes to 2 V_m!",
      "SCR Thyristor Latching: once triggered by a gate pulse at firing angle α, an SCR conducts until AC current naturally crosses zero ('line commutation').",
      "True Power Factor (PF = (I_1,rms / I_rms) cos φ_1): harmonic distortion spikes bloat I_rms without delivering real average watts, forcing PF downward even when cos φ_1 = 1.0!",
    ],
    detailedTheory: [
      {
        heading: "Unfiltered and Capacitor-Filtered Diode Bridges",
        body: "Feeding peak sine voltage V_m = √2 V_rms into a 4-diode bridge flips negative half-cycles positive at frequency 2 f_line (120 Hz on 60 Hz mains). Averaging |V_m sin θ| over π yields V_dc = 2 V_m / π ≈ 0.6366 V_m (minus two diode drops ~1.4 V). Placing a large bulk capacitor C across the load holds DC near peak V_m while discharging slowly at slope I_load / C over ~half cycle 1/(2 f_line), giving ripple ΔV ≈ I_load / (2 f_line C)—yet drawing brief intense current pulses right near peaks.",
        assumptions: "Ideal lossless diodes with resistive or constant-current DC load.",
      },
      {
        heading: "Thyristor Phase Control and Power Factor",
        body: "Replacing two diodes in a bridge with SCRs (or all four for four-quadrant motor braking) delays conduction until firing angle α ∈ [0, π]. Integrating (1/π) ∫_α^π V_m sin θ dθ yields V_dc = (V_m / π)(1 + cos α) for half-controlled resistive bridges (or (2 V_m / π) cos α for continuous inductive current in fully controlled bridges). Note delaying α shifts fundamental current behind voltage (Displacement PF = cos(α/2) or cos α) while injecting low-frequency harmonics.",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 3.1 — Full-wave SCR phase-controlled bridge waveform delayed by firing angle α = 60° and filtered capacitor ripple.",
    },
    equations: [
      {
        label: "Full-Wave Bridge, SCR Phase Control & Capacitor Ripple",
        latex: "V_{dc,\\text{bridge}} = \\frac{2 V_m}{\\pi}, \\qquad V_{dc,\\text{half-SCR}}(\\alpha) = \\frac{V_m}{\\pi}(1 + \\cos\\alpha), \\qquad \\Delta V_{\\text{cap}} \\approx \\frac{I_{\\text{load}}}{2 f_{\\text{line}} C}",
        variables: [
          { symbol: "V_m", meaning: "Peak AC sinusoid voltage (√2 · V_rms)", unit: "V" },
          { symbol: "\\alpha", meaning: "SCR gate trigger delay angle", unit: "rad or deg" },
          { symbol: "f_{\\text{line}}", meaning: "AC mains frequency (50 or 60 Hz)", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Convert 120.0 V_rms mains to peak voltage V_m = 120.0 × √2 = 169.71 V.",
      "Evaluate ideal unfiltered full-wave bridge DC output 2 V_m / π = 108.04 V.",
      "Evaluate half-controlled SCR average at α = 60° (cos 60° = 0.50): (169.71 / π)(1 + 0.50) = 81.03 V.",
    ],
    workedExample: {
      title: "120 V_rms Full-Wave Diode vs. α = 60° Half-Controlled SCR Bridge",
      given: "AC supply V_rms = 120.0 V at f_line = 60.0 Hz (peak V_m = 169.7 V), neglecting diode forward voltage drops.",
      required: "Average unfiltered DC voltage V_dc for (A) full-wave diode bridge and (B) half-controlled SCR bridge triggered at α = 60°; plus bulk capacitor C for ΔV_cap ≤ 5.0 V at I_load = 2.0 A.",
      formulaLatex: "V_{dc,A} = \\frac{2(169.7)}{\\pi}, \\qquad V_{dc,B} = \\frac{169.7}{\\pi}(1 + \\cos 60^\\circ), \\qquad C \\approx \\frac{2.0}{2(60)(5.0)}",
      substitution: "V_dc,A = 339.42 / π;  V_dc,B = 54.02 × 1.50;  C = 2.0 / 600",
      calculation: "V_dc,A = 108.0 V;  V_dc,B = 81.0 V;  C = 3.33 × 10⁻³ F = 3,333 µF",
      finalAnswer: "Diode Bridge: 108.0 V,  SCR (α = 60°): 81.0 V,  Filter Cap C ≈ 3,333 µF",
      interpretation:
        "Delaying SCR trigger angle smooths DC voltage downward linearly via (1 + cos α) without resistive heat—while smoothing 60 Hz ripple passively demands bulky millifarad electrolytic capacitors.",
    },
    applications: [
      "3-Phase 6-Pulse Rectifiers overlap three phases cleanly so unfiltered DC stays high at 1.654 V_m (95.5% of peak!) with 360 Hz tiny ripple.",
      "Active Boost Power Factor Correction (PFC) shapes input line current into a clean 60 Hz sinusoid right behind the diode bridge, raising PF > 0.99.",
    ],
    commonMistakes: [
      "Plugging V_rms = 120 V directly into 2 V_m / π without multiplying by √2 first (getting 76.4 V instead of 108.0 V!).",
      "Assuming a resistive-load diode bridge with a capacitor outputs V_dc = 0.637 V_m (a smoothing capacitor charges up near PEAK V_m ≈ 169 V, NOT 108 V!).",
    ],
    summary: [
      "Full-wave bridges double ripple frequency to 2 f_line and halve diode PIV stress to V_m.",
      "Thyristor delay angle α regulates DC output smoothly while high-power supplies add active PFC to eliminate current harmonics.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch3-q1",
        type: "numerical",
        prompt: "If a 230 V_rms 50 Hz mains AC source (V_m = 325.3 V) feeds a 4-diode bridge with a large smoothing capacitor at light load, roughly what DC voltage builds on the capacitor?",
        options: ["~324 V (near V_m)", "~207 V", "~230 V"],
        correctIndex: 0,
        explanation: "Lightly loaded smoothing capacitors charge cleanly to V_m − 2 V_f ≈ 325.3 − 1.4 = 323.9 V!",
        wrongReason: "2 V_m / π = 207 V applies ONLY to an UNFILTERED purely resistive bridge without a smoothing capacitor.",
        chapterRef: "ch-03-diode-and-controlled-rectifiers",
      },
      {
        id: "pwr-ch3-q2",
        type: "conceptual",
        prompt: "Why does a simple diode bridge + large electrolytic capacitor charger exhibit terrible Power Factor (~0.55) even though there are NO big phase-shifting inductors?",
        options: [
          "Current flows ONLY in short narrow high-amplitude pulses near sine peaks, creating huge harmonic distortion (THD) that inflates I_rms without real watts",
          "Diodes reverse-bias the 60 Hz grid",
          "Capacitors block 120 Hz ripple",
        ],
        correctIndex: 0,
        explanation: "Distortion Power Factor = 1 / √(1 + THD²) drops sharply whenever narrow pulse currents replace clean sine waves.",
        wrongReason: "Power factor degrades from BOTH phase shift (displacement) AND harmonic spikes (distortion).",
        chapterRef: "ch-03-diode-and-controlled-rectifiers",
      },
      {
        id: "pwr-ch3-q3",
        type: "numerical",
        prompt: "What is the Peak Inverse Voltage (PIV) rating required across each diode in a 4-diode full-wave bridge fed by V_m = 170 V peak?",
        options: ["170 V (V_m)", "340 V (2 V_m)", "85 V"],
        correctIndex: 0,
        explanation: "Each non-conducting diode in a 4-diode bridge blocks strictly V_m (whereas 2-diode center-tapped transformers stress diodes to 2 V_m).",
        wrongReason: "Center-tapped 2-diode transformers double diode blocking stress to 2 V_m.",
        chapterRef: "ch-03-diode-and-controlled-rectifiers",
      },
      {
        id: "pwr-ch3-q4",
        type: "mcq",
        prompt: "In a fully controlled 4-SCR bridge feeding a highly inductive DC motor (continuous current), what happens when firing angle α exceeds 90° (e.g. α = 120°)?",
        options: [
          "Average DC voltage V_dc = (2 V_m / π) cos α turns NEGATIVE, allowing regenerative braking power to pump back into the AC mains!",
          "SCRs burn up immediately",
          "Output stays positive",
        ],
        correctIndex: 0,
        explanation: "With continuous positive motor current and negative average bridge voltage, power V_dc · I_dc flows backward (inverter mode).",
        wrongReason: "Inductive continuity keeps SCRs conducting past the zero crossing into the negative half-cycle.",
        chapterRef: "ch-03-diode-and-controlled-rectifiers",
      },
      {
        id: "pwr-ch3-q5",
        type: "application",
        prompt: "What circuit stage sits directly after the input diode bridge in a 300 W ATX PC power supply to enforce >0.99 Power Factor?",
        options: [
          "Active Boost Power Factor Correction (PFC) pre-regulator shaping input current proportional to instantaneous |V_ac(t)|",
          "Giant 10 mF 60 Hz filter capacitor alone",
          "Series 50 Ω resistor",
        ],
        correctIndex: 0,
        explanation: "Active Boost PFC regulates input current sinusoidally in phase with rectified mains while boosting bus up to ~380–400 V_dc.",
        wrongReason: "Giant capacitors directly after the bridge are the exact cause of poor PF!",
        chapterRef: "ch-03-diode-and-controlled-rectifiers",
      },
    ],
    references: [
      "Hart, D. W. Power Electronics.",
      "Mohan, N., Undeland, T. M., & Robbins, W. P. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 4 to establish the two universal steady-state switching laws: Volt-Second Balance and Charge Balance.",
  },
  {
    id: "ch-04-pwm-and-switching-fundamentals",
    number: 4,
    title: "PWM and Switching Fundamentals",
    readingMinutes: 15,
    badgeTitle: "VOLT-SECOND BALANCE ANALYST",
    introduction: {
      overview:
        "Pulse-Width Modulation (PWM) controls power smoothly without dissipative resistors by holding switching frequency f_sw = 1/T_s fixed while varying ON-time duty cycle D = t_on / T_s. Every periodic steady-state DC-DC topology follows directly from two conservation laws: Inductor Volt-Second Balance and Capacitor Charge Balance.",
      whyItMatters:
        "Memorizing dozens of converter formulas separately fails whenever parasitic diode drops or new converter topologies appear—applying Volt-Second Balance derives ANY topology's exact voltage conversion ratio in three lines!",
      realWorldConnection:
        "Every digital PWM controller IC compares an error-amplifier control voltage against a high-frequency sawtooth ramp to modulate duty cycle D smoothly every cycle.",
      prerequisites: "Course 05 Chapter 2 inductor v = L(di/dt) and capacitor i = C(dv/dt) laws.",
    },
    prerequisiteBridge:
      "Applies Course 05 Chapter 2 differential L/C laws under periodic switching steady state (x(0) = x(T_s)) to establish Inductor Volt-Second Balance and Capacitor Charge Balance.",
    equationIds: ["PWR-PWM-001"],
    labPredictionPrompt:
      "Solve for exact steady-state PWM duty cycle D if an inductor sees +12.0 V during ON interval D T_s and −6.0 V during OFF interval (1 − D) T_s.",
    learningObjectives: [
      "Define PWM Duty Cycle D = t_on / T_s and demonstrate how sawtooth/triangle carrier comparison generates PWM pulses.",
      "Derive Inductor Volt-Second Balance: ⟨v_L⟩ = (1/T_s) ∫₀^(T_s) v_L(t) dt = 0 in periodic steady state.",
      "Derive Capacitor Ampere-Second (Charge) Balance: ⟨i_C⟩ = (1/T_s) ∫₀^(T_s) i_C(t) dt = 0 in periodic steady state.",
      "Apply the Small-Ripple Approximation (assuming capacitor ripple Δv ≪ V_dc) to solve converter steady states cleanly.",
    ],
    foundationalConcepts: [
      "Inductor Volt-Second Balance (∫ v_L dt = 0): if average inductor voltage over one cycle weren't zero, inductor current i_L(T_s) − i_L(0) = (1/L) ∫ v_L dt would ramp upward or downward endlessly until saturation!",
      "Capacitor Charge Balance (∫ i_C dt = 0): if average capacitor current over one cycle weren't zero, capacitor voltage v_C(T_s) − v_C(0) = (1/C) ∫ i_C dt would drift continuously.",
      "Small-Ripple Approximation: practical LC filters keep output voltage ripple <1% of DC, letting engineers replace slightly curved v_out(t) with constant flat V_out inside steady-state equations!",
    ],
    detailedTheory: [
      {
        heading: "Periodic Steady State and Two Conservation Laws",
        body: "When a switched converter settles into periodic steady state at period T_s, every state variable returns identically to its starting value after one period: i_L(T_s) = i_L(0) and v_C(T_s) = v_C(0). Integrating v_L = L(di_L/dt) from 0 to T_s gives L[i_L(T_s) − i_L(0)] = 0 → ∫₀^(T_s) v_L(t) dt = 0! For constant switched levels V_L,on during D T_s and V_L,off during (1 − D) T_s, this reduces cleanly to V_L,on · D + V_L,off · (1 − D) = 0. Identically, capacitor current areas must balance: I_C,on · D + I_C,off · (1 − D) = 0.",
        assumptions: "Continuous Conduction Mode (CCM) periodic steady state with Small-Ripple Approximation.",
      },
      {
        heading: "PWM Modulation Gain and Nyquist Control Ceiling",
        body: "Comparing analog feedback error signal v_ctrl against a linear sawtooth ramp swinging 0 to V_ramp yields linear Duty Cycle D = v_ctrl / V_ramp (modulator gain K_PWM = 1 / V_ramp). Remember from Course 06 sampling theory: PWM switches update once per cycle T_s, bounding closed-loop control bandwidth safely below ~f_sw / 5 to f_sw / 10!",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 4.1 — Inductor voltage v_L(t) positive/negative area balance producing triangular steady-state current ripple ΔI_L.",
    },
    equations: [
      {
        label: "Inductor Volt-Second & Capacitor Charge Balance",
        latex: "\\int_0^{T_s} v_L(t)\\,dt = 0 \\implies V_{L,\\text{on}} D + V_{L,\\text{off}}(1 - D) = 0, \\qquad I_{C,\\text{on}} D + I_{C,\\text{off}}(1 - D) = 0",
        variables: [
          { symbol: "D", meaning: "Switch ON duty cycle (t_on / T_s)", unit: "dimensionless" },
          { symbol: "V_{L,\\text{on}}, V_{L,\\text{off}}", meaning: "Average inductor voltage during ON and OFF intervals", unit: "V" },
          { symbol: "I_{C,\\text{on}}, I_{C,\\text{off}}", meaning: "Average capacitor current during ON and OFF intervals", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Write net Volt-Second equation over one PWM cycle: (+12.0 V) D + (−6.0 V)(1 − D) = 0.",
      "Collect D terms: (12.0 + 6.0) D = 6.0 → 18.0 D = 6.0.",
      "Solve for exact steady-state duty cycle D = 1/3 (33.33%) and verify equal +4.0 V·s/s and −4.0 V·s/s normalized areas.",
    ],
    workedExample: {
      title: "Volt-Second Duty Cycle & Inductor Ripple Current Area Check",
      given: "In steady state at f_sw = 250 kHz (T_s = 4.00 µs), an L = 20.0 µH inductor sees +12.0 V during switch ON time (D T_s) and −6.0 V during switch OFF time ((1 − D) T_s).",
      required: "Steady-state duty cycle D, ON-time duration t_on (µs), and peak-to-peak inductor ripple current ΔI_L (A).",
      formulaLatex: "12.0\\,D - 6.0(1 - D) = 0, \\qquad \\Delta I_L = \\frac{V_{L,\\text{on}}\\,D\\,T_s}{L}",
      substitution: "18.0 D = 6.0 → D = 1/3 (0.3333);  t_on = 0.3333 × 4.00 µs = 1.333 µs",
      calculation: "ΔI_L = (12.0 V × 1.333×10⁻⁶ s) / (20.0×10⁻⁶ H) = 16.0 / 20.0 = 0.800 A",
      finalAnswer: "D = 33.3%,  t_on = 1.33 µs,  Peak-to-Peak Ripple ΔI_L = 0.80 A",
      interpretation:
        "Checking the OFF interval gives (−6.0 V × 2.667 µs) / 20 µH = −0.800 A downward ramp—returning inductor current identically to its starting value every single cycle!",
    },
    applications: [
      "Trailing-edge vs. Triangle-carrier Dual-Edge PWM determines harmonic phase noise and reduces ADC current-sampling jitter in motor drives.",
      "Dead-time volt-second distortion slightly lowers effective duty cycle D at high frequencies unless compensated by feedback.",
    ],
    commonMistakes: [
      "Applying Volt-Second Balance blindly with D and (1 − D) in Discontinuous Conduction Mode (DCM), where inductor current hits zero early so a third zero-voltage idle interval D_3 exists!",
      "Neglecting diode forward drop V_D during (1 − D) when calculating low-voltage (e.g. 1.2 V) Buck duty cycles.",
    ],
    summary: [
      "Inductor Volt-Second Balance and Capacitor Charge Balance are universal first-principles tools for solving steady-state switching converters.",
      "Equal positive and negative Volt-Second areas lock triangular inductor current cleanly in periodic steady state.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch4-q1",
        type: "numerical",
        prompt: "In steady state, an inductor experiences +15.0 V during D T_s and −5.0 V during (1 − D) T_s. What MUST duty cycle D equal?",
        options: ["0.25 (25%)", "0.33 (33%)", "0.75 (75%)"],
        correctIndex: 0,
        explanation: "15 D − 5(1 − D) = 0 → 20 D = 5 → D = 0.25 (25%).",
        wrongReason: "Set V_on · D + V_off · (1 − D) = 0.",
        chapterRef: "ch-04-pwm-and-switching-fundamentals",
      },
      {
        id: "pwr-ch4-q2",
        type: "conceptual",
        prompt: "What physical consequence occurs immediately if a converter's average inductor voltage ⟨v_L⟩ over a cycle stays +0.5 V instead of 0.0 V?",
        options: [
          "Inductor current climbs steadily upward cycle after cycle until core saturation or overcurrent trip",
          "Output voltage stabilizes immediately",
          "Capacitor ripple drops to zero",
        ],
        correctIndex: 0,
        explanation: "Nonzero average v_L means Δi_L per cycle is strictly positive, causing runaway current ramp.",
        wrongReason: "Steady periodic operation strictly requires zero net Volt-Seconds.",
        chapterRef: "ch-04-pwm-and-switching-fundamentals",
      },
      {
        id: "pwr-ch4-q3",
        type: "mcq",
        prompt: "In a PWM comparator comparing control voltage V_ctrl against a 0-to-5 V sawtooth ramp, what happens when V_ctrl rises from 1.5 V to 3.0 V?",
        options: [
          "Duty cycle D doubles from 30% to 60% at constant switching frequency",
          "Switching frequency doubles",
          "Duty cycle halves",
        ],
        correctIndex: 0,
        explanation: "D = V_ctrl / V_ramp = 3.0 / 5.0 = 0.60, while frequency stays locked to the sawtooth oscillator.",
        wrongReason: "PWM modulates pulse width D at fixed frequency.",
        chapterRef: "ch-04-pwm-and-switching-fundamentals",
      },
      {
        id: "pwr-ch4-q4",
        type: "conceptual",
        prompt: "What does the 'Small-Ripple Approximation' allow power engineers to assume safely when deriving DC conversion ratios?",
        options: [
          "Output capacitor voltage stays flat at DC value V_out during each microsecond cycle (ignoring <1% ripple inside v_L expressions)",
          "Inductor current ripple ΔI_L is zero",
          "Switch resistance is infinite",
        ],
        correctIndex: 0,
        explanation: "Neglecting tiny 10 mV capacitor ripple turns differential equations into trivial piecewise-constant linear ramps.",
        wrongReason: "Inductor current ripple ΔI_L is NOT zero—small-ripple applies to capacitor VOLTAGE!",
        chapterRef: "ch-04-pwm-and-switching-fundamentals",
      },
      {
        id: "pwr-ch4-q5",
        type: "application",
        prompt: "What average DC current flows through ANY output filter capacitor in steady state over one complete switching period?",
        options: ["0.000 A (by Capacitor Charge Balance)", "Equal to load current I_load", "Half of inductor current"],
        correctIndex: 0,
        explanation: "Since v_C(T_s) = v_C(0), net charge entering the capacitor per cycle equals zero—meaning ALL average DC load current comes strictly from the inductor/switch!",
        wrongReason: "Capacitors pass AC ripple current while blocking steady DC current.",
        chapterRef: "ch-04-pwm-and-switching-fundamentals",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 5 to apply Volt-Second Balance directly to the Buck step-down DC-DC converter.",
  },
  {
    id: "ch-05-buck-converter-operation",
    number: 5,
    title: "Buck Converter Operation",
    readingMinutes: 16,
    badgeTitle: "BUCK CONVERTER ARCHITECT",
    introduction: {
      overview:
        "The Buck converter is the workhorse step-down DC-DC topology powering virtually every modern processor, FPGA, and 12 V-to-5 V/3.3 V bus—chopping V_in at the high-side switch and smoothing pulses cleanly through an LC filter.",
      whyItMatters:
        "Understanding discontinuous input current pulsing (requiring tight input bypass caps) vs. continuous smooth output inductor current prevents ringing EMI and sizes inductors accurately for target current ripple.",
      realWorldConnection:
        "Multi-phase synchronous Buck VRMs deliver 200+ amperes at 0.85 V cleanly onto server CPU sockets using low-side synchronous MOSFETs instead of lossy Schottky diodes.",
      prerequisites: "Chapter 4 Inductor Volt-Second Balance and PWM fundamentals.",
    },
    prerequisiteBridge:
      "Applies Chapter 4's Volt-Second Balance directly to the Buck LC switch node to derive V_out = D V_in, inductor sizing L, and synchronous rectification.",
    equationIds: ["PWR-BUCK-001"],
    labPredictionPrompt:
      "Size the minimum inductance L (µH) for a 48 V → 12 V, 5.0 A Buck converter switching at 250 kHz to restrict peak-to-peak inductor ripple to 30% (1.50 A).",
    learningObjectives: [
      "Trace Buck switch-node current loops during ON interval (high-side FET ON) and OFF interval (freewheeling diode / low-side synchronous FET ON).",
      "Derive ideal CCM step-down ratio V_out = D · V_in and continuous average inductor current I_L = I_out.",
      "Size inductor L = (V_in − V_out) D / (ΔI_L f_sw) to hit a target 20%–40% ripple current ratio.",
      "Explain why Synchronous Buck (replacing the catch diode with a second low-R_DS(on) MOSFET) dramatically boosts low-V_out efficiency.",
    ],
    foundationalConcepts: [
      "CCM Step-Down Ratio (V_out = D V_in): ON volt-seconds (V_in − V_out) D = OFF volt-seconds V_out (1 − D) solves directly to V_out = D V_in!",
      "Pulsating Input Current vs. Smooth Output Current: high-side input current chops abruptly between 0 and I_L (demanding ultra-close low-ESL input ceramic caps!), whereas output inductor current stays continuous!",
      "Synchronous Rectification: at V_out = 1.0 V, a 0.5 V diode drop burns 33% of output power during (1 − D); swapping in a 3 mΩ synchronous MOSFET cuts that drop to millivolts!",
    ],
    detailedTheory: [
      {
        heading: "CCM Buck Derivation and Inductor Sizing",
        body: "When the high-side MOSFET closes (duration D T_s), switch node V_sw jumps to V_in, placing positive voltage V_L,on = V_in − V_out across inductor L and ramping current upward by ΔI_L = (V_in − V_out) D T_s / L. When the high-side opens (duration (1 − D) T_s), continuous inductor current forces V_sw negative until the catch diode (or synchronous low-side MOSFET) turns ON, clamping V_sw ≈ 0 and applying V_L,off = −V_out. Equating Volt-Seconds (V_in − V_out)D = V_out(1 − D) gives V_out = D V_in! Because average capacitor current is zero, average inductor current equals load current: I_L,avg = I_out.",
        assumptions: "Ideal Continuous Conduction Mode (CCM) with zero switch drops and Small-Ripple Approximation.",
      },
      {
        heading: "Synchronous Buck and Critical Loop Layout",
        body: "In low-voltage VRMs (e.g., 12 V → 1.0 V where D = 8.3%), the freewheeling diode conducts 91.7% of the cycle! Using a synchronous low-side MOSFET cuts conduction loss drastically (and keeps converter operation cleanly in CCM even down to zero load current unless diode-emulation is enabled for light-load pulse skipping). Crucially, the 'Hot Loop' formed by Input Capacitor + High-Side FET + Low-Side FET carries sharp discontinuous dI/dt edges—keep that physical PCB loop tiny!",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 5.1 — Synchronous Buck schematic showing pulsating input Hot Loop vs. continuous smooth output inductor current.",
    },
    equations: [
      {
        label: "Buck CCM Conversion Ratio & Inductor Sizing",
        latex: "V_{\\text{out}} = D\\,V_{\\text{in}}, \\qquad I_{L,\\text{avg}} = I_{\\text{out}}, \\qquad L = \\frac{(V_{\\text{in}} - V_{\\text{out}}) D}{\\Delta I_L\\,f_{\\text{sw}}}",
        variables: [
          { symbol: "D", meaning: "High-side switch duty cycle (V_out / V_in)", unit: "dimensionless" },
          { symbol: "\\Delta I_L", meaning: "Target peak-to-peak inductor ripple current", unit: "A" },
          { symbol: "L", meaning: "Buck filter inductance", unit: "H" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ideal duty cycle D = V_out / V_in = 12.0 / 48.0 = 0.25 (25.0%).",
      "Compute target 30% inductor ripple current: ΔI_L = 0.30 × 5.00 A = 1.50 A.",
      "Substitute (48.0 − 12.0) × 0.25 / (1.50 × 250×10³) to solve minimum inductance L.",
    ],
    workedExample: {
      title: "48 V-to-12 V Synchronous Buck Converter Inductor Design",
      given: "Design a 250 kHz CCM Buck converter stepping V_in = 48.0 V down to V_out = 12.0 V at I_out = 5.00 A, targeting peak-to-peak inductor ripple ΔI_L = 30% of load current (1.50 A).",
      required: "Duty cycle D, required inductance L (µH), and peak inductor current I_L,peak (A) for saturation rating.",
      formulaLatex: "D = \\frac{12.0}{48.0}, \\qquad L = \\frac{(48.0 - 12.0)(0.25)}{1.50 \\times 250\\times 10^3}",
      substitution: "D = 0.25;  Numerator = 36.0 × 0.25 = 9.00 V;  Denominator = 1.50 × 250,000 = 375,000",
      calculation: "L = 9.00 / 375,000 = 2.40 × 10⁻⁵ H = 24.0 µH;  I_L,peak = I_out + ΔI_L/2 = 5.00 + 0.75 = 5.75 A",
      finalAnswer: "D = 25.0%,  Inductor L = 24.0 µH,  Peak Current = 5.75 A",
      interpretation:
        "Selecting a 24 µH inductor rated safely >7 A saturation holds ripple cleanly at 1.5 A (min current = 5.0 − 0.75 = +4.25 A > 0, confirming solid CCM operation!).",
    },
    applications: [
      "Multi-phase interleaving staggers 4–12 parallel Buck phases by 360°/N so input/output ripple currents cancel cleanly while sharing 200+ A CPU loads.",
      "High-side N-channel Buck MOSFETs require a floating 'Bootstrap' capacitor + diode charge pump to drive gate V_G above V_in cleanly when switch node jumps to V_in.",
    ],
    commonMistakes: [
      "Rating an inductor strictly for average load current (5.0 A) instead of worst-case peak current I_out + ΔI_L/2 (plus overload margin!), causing sudden saturation and FET failure.",
      "Placing the input decoupling capacitor far from the high-side MOSFET drain—causing huge L_trace(dI/dt) voltage ringing spikes.",
    ],
    summary: [
      "Ideal CCM Buck converters step voltage down linearly as V_out = D V_in with continuous output inductor current I_L = I_out.",
      "Synchronous low-side MOSFETs replace catch diodes to achieve >93% efficiency at low processor voltages.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch5-q1",
        type: "numerical",
        prompt: "A Buck converter steps 20.0 V down to 5.0 V at I_out = 4.0 A with ripple ΔI_L = 1.0 A. What is its ideal CCM duty cycle D and minimum instantaneous inductor current?",
        options: ["D = 0.25, I_L,min = 3.5 A", "D = 0.25, I_L,min = 4.0 A", "D = 0.75, I_L,min = 3.5 A"],
        correctIndex: 0,
        explanation: "D = 5/20 = 0.25; I_L,min = I_out − ΔI_L/2 = 4.0 − 0.5 = 3.5 A.",
        wrongReason: "Inductor current triangle oscillates ±ΔI_L/2 symmetrically around I_out.",
        chapterRef: "ch-05-buck-converter-operation",
      },
      {
        id: "pwr-ch5-q2",
        type: "conceptual",
        prompt: "Why does a Buck converter require a very low-ESR, tightly placed INPUT ceramic capacitor right next to the high-side MOSFET?",
        options: [
          "Input current chops discontinuously between 0 and I_L every cycle, creating severe dI/dt EMI and ringing unless supplied locally",
          "Output inductor carries discontinuous current",
          "Input capacitor boosts voltage above V_in",
        ],
        correctIndex: 0,
        explanation: "Buck input current is pulsed square blocks, whereas Buck output current is smooth continuous triangles.",
        wrongReason: "Notice this is exact opposite of a Boost converter (where input is continuous and output is pulsed!).",
        chapterRef: "ch-05-buck-converter-operation",
      },
      {
        id: "pwr-ch5-q3",
        type: "mcq",
        prompt: "Why does a Synchronous Buck converter replace the freewheeling Schottky diode with a second controlled MOSFET?",
        options: [
          "Eliminates fixed ~0.4–0.7 V diode drop during (1 − D), slashing conduction loss dramatically at low output voltages like 1.0 V",
          "Increases output ripple",
          "Eliminates the inductor",
        ],
        correctIndex: 0,
        explanation: "At 1 V output, a 0.5 V diode drop burns ~30% of output power; a 3 mΩ FET drops just 30 mV at 10 A.",
        wrongReason: "Synchronous rectification is essential for sub-3.3 V high-current supplies.",
        chapterRef: "ch-05-buck-converter-operation",
      },
      {
        id: "pwr-ch5-q4",
        type: "conceptual",
        prompt: "What happens to a standard diode-rectified Buck converter if load current I_out drops below half the ripple current (I_out < ΔI_L / 2)?",
        options: [
          "Inductor current hits zero before the cycle ends, transitioning into Discontinuous Conduction Mode (DCM) where V_out > D V_in",
          "Output voltage collapses to 0 V",
          "Duty cycle jumps to 100%",
        ],
        correctIndex: 0,
        explanation: "A passive diode blocks negative reverse current, forcing DCM and raising unloaded voltage ratio unless feedback shrinks D.",
        wrongReason: "Synchronous Buck converters stay in Forced-CCM down to zero load unless programmed to skip pulses.",
        chapterRef: "ch-05-buck-converter-operation",
      },
      {
        id: "pwr-ch5-q5",
        type: "application",
        prompt: "If you double Buck switching frequency f_sw from 250 kHz to 500 kHz at fixed ΔI_L, how does required inductance L change?",
        options: ["Halves (L / 2)", "Doubles (2 L)", "Stays identical"],
        correctIndex: 0,
        explanation: "Smaller period T_s gives half the ON time for current to ramp, requiring half the inductance L.",
        wrongReason: "Higher f_sw shrinks passive L and C sizes at the expense of higher switching loss.",
        chapterRef: "ch-05-buck-converter-operation",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 6 to reverse the energy flow intuition and step DC voltage UPward using a Boost converter.",
  },
];
