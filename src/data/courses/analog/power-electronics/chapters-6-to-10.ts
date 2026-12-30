import { ChapterContent } from "@/types/learning";

export const POWER_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-boost-converter-operation",
    number: 6,
    title: "Boost Converter Operation",
    readingMinutes: 16,
    badgeTitle: "BOOST TOPOLOGY ARCHITECT",
    introduction: {
      overview:
        "Placing the inductor directly at the input source and shunting the MOSFET switch to ground turns a Buck upside-down into a Boost step-up converter—storing magnetic energy while the switch closes and releasing inductor kickback in series with V_in to push V_out = V_in / (1 − D) higher than V_in.",
      whyItMatters:
        "Boosting a single 3.7 V lithium battery up to 12 V or 400 V EV buses magnifies input inductor current by 1 / (1 − D)—meaning parasitic winding DCR caps practical Boost gain around ~5×–6×.",
      realWorldConnection:
        "Active Boost PFC AC front-ends, OLED smartphone display drivers (3.7 V → 18 V), and solar PV MPPT optimizers rely on CCM/DCM Boost stages.",
      prerequisites: "Chapter 4 Volt-Second and Charge Balance, and Chapter 5 Buck contrast.",
    },
    prerequisiteBridge:
      "Inverts Chapter 5's Buck switch/inductor placement using Chapter 4's Volt-Second Balance to derive step-up gain 1/(1 − D), elevated input current I_L = I_out/(1 − D), and output diode/cap ripple.",
    equationIds: ["PWR-BOOST-001"],
    labPredictionPrompt:
      "Compute the duty cycle D, average inductor current I_L, and ripple ΔI_L when boosting 12.0 V up to 36.0 V at 2.00 A load using L = 30 µH at 200 kHz.",
    learningObjectives: [
      "Derive CCM Boost gain V_out / V_in = 1 / (1 − D) via Inductor Volt-Second Balance.",
      "Derive average input/inductor current I_L = I_out / (1 − D) via Capacitor Charge Balance (and energy conservation).",
      "Explain why parasitic inductor/switch resistance R_L prevents a Boost converter from reaching infinite voltage as D → 1.",
      "Contrast Boost continuous input current vs. pulsating output diode current (requiring low-ESR output caps!) and identify the Right-Half-Plane Zero (RHPZ) stability challenge.",
    ],
    foundationalConcepts: [
      "CCM Step-Up Gain (V_out = V_in / (1 − D)): ON interval applies +V_in across L; OFF interval applies +(V_in − V_out) across L → V_in D + (V_in − V_out)(1 − D) = 0 → V_out = V_in / (1 − D).",
      "Input Current Amplification (I_L = I_out / (1 − D)): stepping voltage up 3× forces input inductor current 3× higher than load current—inflating I_L² R_DCR copper losses quadratically!",
      "Right-Half-Plane Zero (RHPZ): when load steps suddenly up, raising D momentarily starves the output diode (because the inductor spends MORE time charging to ground before dumping to C_out!)—initially dipping V_out before climbing, limiting closed-loop crossover bandwidth!",
    ],
    detailedTheory: [
      {
        heading: "Boost Volt-Second Balance and Parasitic Collapse",
        body: "When the low-side MOSFET closes (duration D T_s), input V_in ramps current straight through L to ground while the output diode reverse-biases (C_out alone feeds I_out!). When the switch opens (duration (1 − D) T_s), inductor voltage flips polarity cleanly to add atop V_in, forward-biasing the diode into C_out + load with v_L = V_in − V_out. Ideal Volt-Second Balance gives V_out = V_in / (1 − D). Including series inductor resistance R_L lowers actual gain to [1/(1 − D)] / [1 + R_L / ((1 − D)² R_load)]—so pushing D > 0.85 crashes efficiency and collapses output voltage!",
        assumptions: "Ideal CCM Boost operation with negligible switch drops and Small-Ripple Approximation.",
      },
      {
        heading: "Pulsating Output Current and Boost Stability",
        body: "Unlike Buck converters where the inductor feeds the load continuously, a Boost converter chops current delivered to C_out discontinuously (0 during D T_s, I_L during (1 − D) T_s). Thus Boost output capacitors suffer large RMS ripple current stress and require very low ESR! Moreover, because increasing D temporarily cuts diode off-time delivery before I_L finishes ramping up, Boost voltage loops exhibit a non-minimum-phase Right-Half-Plane Zero at f_RHPZ = R_load (1 − D)² / (2π L), forcing conservative slow loop compensation.",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 6.1 — Boost converter topology highlighting continuous input inductor current vs. pulsed output diode current.",
    },
    equations: [
      {
        label: "Boost CCM Conversion Ratio, Inductor Current & Ripple",
        latex: "\\frac{V_{\\text{out}}}{V_{\\text{in}}} = \\frac{1}{1 - D}, \\qquad I_{L,\\text{avg}} = \\frac{I_{\\text{out}}}{1 - D}, \\qquad \\Delta I_L = \\frac{V_{\\text{in}}\\,D}{L\\,f_{\\text{sw}}}",
        variables: [
          { symbol: "D", meaning: "Low-side MOSFET duty cycle (0 < D < 1)", unit: "dimensionless" },
          { symbol: "I_{L,\\text{avg}}", meaning: "Average continuous input/inductor current", unit: "A" },
          { symbol: "\\Delta I_L", meaning: "Peak-to-peak inductor current ripple", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Solve duty cycle from step-up ratio: 1 − D = V_in / V_out = 12.0 / 36.0 = 1/3 → D = 2/3 (66.7%).",
      "Compute continuous input inductor current I_L,avg = I_out / (1 − D) = 2.00 / (1/3) = 6.00 A.",
      "Compute inductor ripple ΔI_L = (12.0 V × 0.6667) / (30×10⁻⁶ H × 200×10³ Hz) = 1.33 A.",
    ],
    workedExample: {
      title: "12 V-to-36 V CCM Boost Converter Design Analysis",
      given: "A 200 kHz CCM Boost converter steps V_in = 12.0 V up to V_out = 36.0 V delivering I_out = 2.00 A (72.0 W) using L = 30.0 µH.",
      required: "Duty cycle D, average inductor current I_L,avg (A), peak-to-peak ripple ΔI_L (A), and peak diode/switch current.",
      formulaLatex: "1 - D = \\frac{12.0}{36.0}, \\qquad I_{L,\\text{avg}} = \\frac{2.00}{1 - D}, \\qquad \\Delta I_L = \\frac{12.0\\,D}{30\\times 10^{-6} \\cdot 200\\times 10^3}",
      substitution: "D = 0.6667;  I_L,avg = 2.00 / 0.3333;  ΔI_L = 8.00 / 6.00",
      calculation: "D = 66.7%;  I_L,avg = 6.00 A;  ΔI_L = 1.333 A;  I_L,peak = 6.00 + 0.667 = 6.67 A",
      finalAnswer: "D = 66.7%,  I_L,avg = 6.00 A,  ΔI_L = 1.33 A,  Peak Switch Current = 6.67 A",
      interpretation:
        "Even though load draws only 2 A, the input inductor and MOSFET carry 6.0 A average (6.67 A peak!) and the diode/MOSFET must withstand full 36 V blocking stress.",
    },
    applications: [
      "Note a Boost converter CANNOT protect against an output short circuit to ground using its main MOSFET alone—because V_in feeds straight through L and the forward diode directly into the short!",
      "LED constant-current Boost drivers regulate string current cleanly across stacked forward diode drops.",
    ],
    commonMistakes: [
      "Assuming a Boost converter can safely step 5 V up to 100 V (D = 0.95) in a single non-isolated stage (parasitic DCR and switching overlap collapse real gain well before D = 0.9!).",
      "Selecting output diode/FET voltage ratings for V_in (12 V) instead of V_out (36 V + ringing!).",
    ],
    summary: [
      "Ideal CCM Boost converters step voltage upward as V_in / (1 − D) while drawing continuous input current I_out / (1 − D).",
      "Output capacitors experience pulsed diode current, and RHPZ dynamics restrict Boost feedback loop bandwidth.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch6-q1",
        type: "numerical",
        prompt: "An ideal CCM Boost converter runs from V_in = 5.0 V at duty cycle D = 0.60 supplying 1.0 A at the output. Find V_out and average input inductor current I_L.",
        options: ["V_out = 12.5 V, I_L = 2.50 A", "V_out = 8.33 V, I_L = 1.00 A", "V_out = 3.0 V, I_L = 0.40 A"],
        correctIndex: 0,
        explanation: "V_out = 5.0 / (1 − 0.60) = 12.5 V; I_L = 1.0 / 0.40 = 2.50 A (check power: 5 V × 2.5 A = 12.5 W = 12.5 V × 1 A!).",
        wrongReason: "Divide both V_in and I_out by (1 − D) = 0.40.",
        chapterRef: "ch-06-boost-converter-operation",
      },
      {
        id: "pwr-ch6-q2",
        type: "conceptual",
        prompt: "Why does a real Boost converter's output voltage CRASH downward instead of climbing toward infinity as duty cycle D approaches 0.95–0.99?",
        options: [
          "Inductor and switch series resistances burn huge I_L² R losses as input current I_out/(1 − D) explodes toward infinity",
          "Capacitors short out above D = 0.9",
          "Switch stops turning off",
        ],
        correctIndex: 0,
        explanation: "Copper resistance loss scales as 1/(1 − D)² relative to load power, collapsing gain above ~D = 0.85.",
        wrongReason: "Use isolated transformer topologies (Flyback/Forward) whenever voltage boost exceeds ~5×.",
        chapterRef: "ch-06-boost-converter-operation",
      },
      {
        id: "pwr-ch6-q3",
        type: "mcq",
        prompt: "Why is a plain Boost converter unable to stop an output short-circuit fault merely by turning its low-side MOSFET completely OFF (D = 0)?",
        options: [
          "A continuous DC path exists straight from V_in through the inductor and forward-biased output diode directly into the shorted output",
          "The MOSFET stays shorted when V_GS = 0",
          "Inductors block short circuits forever",
        ],
        correctIndex: 0,
        explanation: "Unlike a Buck (whose series high-side FET opens the input path), a Boost lacks a series input disconnect switch unless an extra load-disconnect FET is added.",
        wrongReason: "Trace the DC path when the low-side Boost switch stays open.",
        chapterRef: "ch-06-boost-converter-operation",
      },
      {
        id: "pwr-ch6-q4",
        type: "conceptual",
        prompt: "What causes the troublesome Right-Half-Plane Zero (RHPZ) in CCM Boost control loops?",
        options: [
          "Commanding a sudden higher D immediately lengthens switch-ON time to ground, temporarily stealing diode current away from the output before inductor current finishes ramping up",
          "Output capacitor ESR is negative",
          "Input voltage reverses polarity",
        ],
        correctIndex: 0,
        explanation: "Initial inverse step dip adds −90° phase lag at +20 dB/dec, limiting safe crossover frequency below ~f_RHPZ / 4.",
        wrongReason: "RHPZ exists physically in Boost and Buck-Boost topologies operating in CCM (absent in Buck and DCM!).",
        chapterRef: "ch-06-boost-converter-operation",
      },
      {
        id: "pwr-ch6-q5",
        type: "application",
        prompt: "Which terminal of a Boost converter experiences smooth continuous triangular current vs. sharp discontinuous current pulses?",
        options: [
          "Input sees continuous smooth current; Output capacitor/diode sees sharp discontinuous pulses",
          "Output sees continuous current; Input sees pulses",
          "Both see pulses",
        ],
        correctIndex: 0,
        explanation: "L sits at the input port cleanly, while the switching diode chops current into C_out.",
        wrongReason: "Compare input vs. output inductor placement against the Buck converter.",
        chapterRef: "ch-06-boost-converter-operation",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 7 to unify step-down and step-up capabilities inside Buck-Boost, SEPIC, and Flyback converters.",
  },
  {
    id: "ch-07-buck-boost-converter",
    number: 7,
    title: "Buck-Boost Converter",
    readingMinutes: 15,
    badgeTitle: "BUCK-BOOST & FLYBACK ENGINEER",
    introduction: {
      overview:
        "When an input battery spans BOTH above and below the target rail (e.g., 2.7 V–4.2 V Li-ion powering a 3.3 V bus, or 9 V–16 V automotive battery powering 12 V), neither pure Buck nor pure Boost works alone. The Buck-Boost family steps cleanly BOTH up and down—and replacing its inductor with a coupled winding yields the universal Flyback isolated power supply!",
      whyItMatters:
        "Buck-Boost converters subject switches to the SUM of input and output voltages (V_in + |V_out|) and pull pulsating currents on BOTH ports—trade-offs every battery/adapter architect must budget.",
      realWorldConnection:
        "Nearly every smartphone wall charger and USB-C adapter under ~100 W runs as a Flyback (isolated Buck-Boost) converter, while battery-powered IoT nodes use non-inverting 4-switch Buck-Boost controllers.",
      prerequisites: "Chapter 5 Buck and Chapter 6 Boost Volt-Second derivation.",
    },
    prerequisiteBridge:
      "Unifies Chapters 5 and 6 into step-up/down D/(1 − D) conversion, quantifying combined V_in + |V_out| voltage stress and bridging directly to isolated Flyback transformers.",
    equationIds: ["PWR-BB-001"],
    labPredictionPrompt:
      "Calculate duty cycle D, average inductor current I_L, and peak MOSFET blocking voltage for an inverting Buck-Boost generating −18.0 V at 1.50 A from a +12.0 V rail.",
    learningObjectives: [
      "Derive inverting CCM Buck-Boost conversion ratio V_out = −V_in · D / (1 − D) via Volt-Second Balance.",
      "Identify step-down (D < 0.5) vs. step-up (D > 0.5) operating regimes and compute I_L = I_out / (1 − D) = I_in + |I_out|.",
      "Calculate combined switch/diode voltage stress V_sw,max = V_in + |V_out|.",
      "Compare Inverting Buck-Boost, Non-Inverting 4-Switch Buck-Boost, SEPIC, and Transformer-Isolated Flyback topologies.",
    ],
    foundationalConcepts: [
      "Pure Energy-Transfer Buffer: unlike Buck or Boost (where V_in feeds energy directly into the load during one sub-interval!), an inverting Buck-Boost stores 100% of energy in L during D T_s and releases 100% into C_out during (1 − D) T_s!",
      "Summed Current & Voltage Stress: because all energy detours through L, average inductor current equals I_in + |I_out| = I_out / (1 − D), and both MOSFET and diode must block V_in + |V_out|!",
      "Flyback = Coupled-Inductor Buck-Boost: splitting the single inductor core into two isolated primary/secondary windings with turns ratio N_p : N_s yields galvanic safety isolation and V_out = V_in (N_s/N_p) [D / (1 − D)].",
    ],
    detailedTheory: [
      {
        heading: "Inverting Buck-Boost Derivation and Stress Metrics",
        body: "Putting the MOSFET in series with V_in, inductor L shunted to ground, and diode pointing backward from C_out to the switch node creates an Inverting Buck-Boost. During ON time D T_s, v_L = +V_in while the diode blocks V_in − V_out = V_in + |V_out| (remember V_out < 0!). During OFF time (1 − D) T_s, inductor current swings out through the diode, clamping v_L = V_out = −|V_out| while the MOSFET blocks V_in + |V_out|. Volt-Second Balance V_in D − |V_out|(1 − D) = 0 yields |V_out| = V_in [D / (1 − D)]!",
        assumptions: "Ideal CCM inverting Buck-Boost with Small-Ripple Approximation.",
      },
      {
        heading: "Non-Inverting 4-Switch Buck-Boost, SEPIC, and Flyback",
        body: "Need positive +3.3 V instead of −3.3 V? A 4-switch H-bridge around one inductor operates smoothly as a Buck when V_in > V_out, a Boost when V_in < V_out, or Buck-Boost right across the crossover—achieving 96%+ efficiency cleanly! Alternatively, SEPIC adds a coupling capacitor so input current stays smooth and polarity stays positive. Finally, winding a secondary coil onto the Buck-Boost inductor creates the Flyback converter—allowing 400 V DC rectified mains to safely drop down to an isolated 5 V / 20 V USB-C output!",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 7.1 — Inverting Buck-Boost converter illustrating indirect L energy transfer and V_in + |V_out| switch blocking stress.",
    },
    equations: [
      {
        label: "Inverting Buck-Boost Conversion Ratio, Inductor Current & Voltage Stress",
        latex: "\\frac{V_{\\text{out}}}{V_{\\text{in}}} = -\\frac{D}{1 - D}, \\qquad I_{L,\\text{avg}} = \\frac{I_{\\text{out}}}{1 - D} = I_{\\text{in}} + I_{\\text{out}}, \\qquad V_{\\text{sw,max}} = V_{\\text{in}} + |V_{\\text{out}}|",
        variables: [
          { symbol: "D", meaning: "Series MOSFET duty cycle (<0.5 step-down, >0.5 step-up)", unit: "dimensionless" },
          { symbol: "I_{L,\\text{avg}}", meaning: "Average inductor current (exceeds both I_in and I_out!)", unit: "A" },
          { symbol: "V_{\\text{sw,max}}", meaning: "Peak MOSFET & diode blocking voltage", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Set |V_out| / V_in = 18.0 / 12.0 = 1.50 = D / (1 − D) → 1.50 − 1.50 D = D → 2.50 D = 1.50 → D = 0.60.",
      "Compute average inductor current I_L,avg = I_out / (1 − D) = 1.50 / 0.40 = 3.75 A (verify: I_in = P/V_in = 27 W / 12 V = 2.25 A, and 2.25 + 1.50 = 3.75 A!).",
      "Sum V_in + |V_out| = 12.0 + 18.0 = 30.0 V for minimum switch/diode voltage rating.",
    ],
    workedExample: {
      title: "+12 V to −18 V Inverting Buck-Boost Sizing & Stress Check",
      given: "An inverting CCM Buck-Boost supplies V_out = −18.0 V at I_out = 1.50 A (27.0 W) from V_in = +12.0 V.",
      required: "Duty cycle D, average input current I_in, average inductor current I_L,avg, and switch/diode voltage stress V_sw,max.",
      formulaLatex: "\\frac{18.0}{12.0} = \\frac{D}{1 - D}, \\qquad I_{L,\\text{avg}} = \\frac{1.50}{1 - D}, \\qquad V_{\\text{sw,max}} = 12.0 + 18.0",
      substitution: "1.50(1 − D) = D → D = 1.50 / 2.50;  I_in = 27.0 / 12.0",
      calculation: "D = 0.600 (60.0%);  I_in = 2.25 A;  I_L,avg = 1.50 / 0.40 = 3.75 A;  V_sw,max = 30.0 V",
      finalAnswer: "D = 60.0%,  I_in = 2.25 A,  I_L,avg = 3.75 A,  Switch Stress = 30.0 V",
      interpretation:
        "Notice inductor current 3.75 A equals the exact sum of input (2.25 A) and output (1.50 A) currents, and components must survive 30 V+ (select 40 V–60 V rated FETs/diodes with ringing margin).",
    },
    applications: [
      "Negative −5 V / −15 V split analog op-amp rails are generated directly on +5 V USB boards via compact inverting Buck-Boost ICs.",
      "4-Switch Non-Inverting Buck-Boost ICs power USB-PD PPS outputs spanning 3.3 V–21 V cleanly from variable 5 V–20 V packs.",
    ],
    commonMistakes: [
      "Rating Buck-Boost FETs only for V_in (12 V) or |V_out| (18 V) instead of their SUM V_in + |V_out| (30 V)!",
      "Forgetting that BOTH input AND output currents are pulsating discontinuous blocks in a standard inverting Buck-Boost—demanding tight ceramic bypasses on both sides.",
    ],
    summary: [
      "Inverting Buck-Boost scales magnitude by D/(1 − D) across step-down (D < 0.5) and step-up (D > 0.5) at higher V_in + |V_out| switch stress.",
      "Replacing the inductor with a coupled core turns Buck-Boost directly into the isolated Flyback offline power supply.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch7-q1",
        type: "numerical",
        prompt: "What duty cycle D makes an ideal inverting Buck-Boost output −10.0 V from a +10.0 V input (1:1 magnitude)?",
        options: ["0.50 (50%)", "0.33 (33%)", "0.67 (67%)"],
        correctIndex: 0,
        explanation: "D / (1 − D) = 1.0 → D = 0.50.",
        wrongReason: "50% duty cycle is the exact crossover between step-down (< 0.5) and step-up (> 0.5).",
        chapterRef: "ch-07-buck-boost-converter",
      },
      {
        id: "pwr-ch7-q2",
        type: "numerical",
        prompt: "In a +24 V to −48 V inverting Buck-Boost, what minimum DC blocking voltage must the MOSFET and output diode withstand (ignoring ringing)?",
        options: ["72 V", "48 V", "24 V"],
        correctIndex: 0,
        explanation: "V_sw,max = V_in + |V_out| = 24 + 48 = 72 V.",
        wrongReason: "Always add input and output magnitudes for Buck-Boost blocking stress.",
        chapterRef: "ch-07-buck-boost-converter",
      },
      {
        id: "pwr-ch7-q3",
        type: "conceptual",
        prompt: "How does an isolated Flyback converter (universal in phone chargers) relate topologically to the non-isolated Buck-Boost converter?",
        options: [
          "A Flyback IS a Buck-Boost whose inductor core carries a secondary winding (turns ratio N_s/N_p) for galvanic safety isolation and stepped voltage scaling",
          "A Flyback is a linear LDO",
          "A Flyback operates only at 60 Hz",
        ],
        correctIndex: 0,
        explanation: "Energy still stores in the coupled transformer's magnetizing inductance during ON time and dumps out the secondary diode during OFF time.",
        wrongReason: "Notice a Flyback 'transformer' is really a coupled inductor storing energy, unlike a Forward converter!",
        chapterRef: "ch-07-buck-boost-converter",
      },
      {
        id: "pwr-ch7-q4",
        type: "mcq",
        prompt: "Which topology steps voltage BOTH up and down with POSITIVE non-inverted polarity using just one inductor and 4 MOSFETs (two half-bridges)?",
        options: ["4-Switch Non-Inverting Buck-Boost", "Standard 1-FET Buck", "Half-wave diode rectifier"],
        correctIndex: 0,
        explanation: "Driving input half-bridge and output half-bridge synchronously handles V_in > V_out, V_in ≈ V_out, and V_in < V_out at peak efficiency.",
        wrongReason: "4-switch Buck-Boost avoids negative voltage inversion and doubles component utilization cleanly.",
        chapterRef: "ch-07-buck-boost-converter",
      },
      {
        id: "pwr-ch7-q5",
        type: "application",
        prompt: "If an inverting Buck-Boost draws I_in = 3.0 A average and delivers I_out = 2.0 A to the load, what is the average DC current flowing inside its inductor?",
        options: ["5.0 A (I_in + I_out)", "3.0 A", "2.0 A"],
        correctIndex: 0,
        explanation: "Since I_in = D · I_L and I_out = (1 − D) · I_L, summing them directly gives I_L = I_in + I_out = 5.0 A!",
        wrongReason: "All input and output currents share the single inductor across complementary sub-intervals.",
        chapterRef: "ch-07-buck-boost-converter",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 8 to synthesize variable-frequency AC sine waveforms from DC battery buses using Full-Bridge and 3-Phase Inverters.",
  },
  {
    id: "ch-08-dc-ac-inverters",
    number: 8,
    title: "DC-AC Inverters",
    readingMinutes: 16,
    badgeTitle: "SPWM INVERTER ARCHITECT",
    introduction: {
      overview:
        "Converting fixed DC battery or solar-array voltage into variable-amplitude, variable-frequency clean AC waveforms requires H-Bridge (single-phase) or 3-leg (three-phase) switch networks driven by Sinusoidal Pulse-Width Modulation (SPWM).",
      whyItMatters:
        "Raw square-wave inverters inject massive 3rd/5th/7th harmonics that overheat AC induction motors; SPWM pushes switching harmonics way up to multi-kHz carrier sidebands around f_sw where tiny LC filters erase them effortlessly.",
      realWorldConnection:
        "Every EV traction drive (400 V/800 V DC → 3-phase variable-Hz AC), grid-tie solar microinverter, and uninterruptible power supply (UPS) relies on SPWM or Space-Vector PWM (SVPWM).",
      prerequisites: "Chapter 4 PWM fundamentals and Course 06 Chapter 6 Fourier harmonics.",
    },
    prerequisiteBridge:
      "Combines Course 06 Chapter 6 Fourier harmonic spectra with Chapter 4 PWM bridges to synthesize clean Sinusoidal PWM AC waveforms (V_1,rms = m_a V_dc / √2).",
    equationIds: ["PWR-INV-001"],
    labPredictionPrompt:
      "Calculate the fundamental AC RMS output voltage of a 400 V DC full-bridge SPWM inverter modulated at amplitude index m_a = 0.85, and contrast unipolar vs. bipolar PWM.",
    learningObjectives: [
      "Analyze single-phase Full-Bridge (H-Bridge) square-wave inverter output V_1,rms = (4 V_dc) / (π √2) ≈ 0.900 V_dc and its high harmonic distortion.",
      "Apply Sinusoidal PWM (SPWM) comparing sine reference v_ref against triangle carrier v_tri at amplitude modulation index m_a = V_ref,pk / V_tri,pk ≤ 1.",
      "Compute linear-region fundamental AC RMS output V_1,rms = m_a V_dc / √2 (single-phase full-bridge) and explain unipolar doubling of effective ripple frequency to 2 f_sw.",
      "Explain 3-phase 6-switch inverter line-to-line SPWM amplitude limits and Space-Vector PWM (+15.5% DC bus utilization boost via third-harmonic injection).",
    ],
    foundationalConcepts: [
      "Amplitude Modulation Index (m_a ≤ 1): ratio of desired AC sine reference peak to triangle carrier peak; for m_a ≤ 1, fundamental AC peak equals m_a V_dc linearly with zero low-order harmonics!",
      "Harmonic Pushing by SPWM: instead of 180 Hz / 300 Hz harmonics (hard to filter!), SPWM clusters switching energy strictly around high carrier frequency f_sw ± k f_1 (or 2 f_sw under unipolar switching!).",
      "3-Phase SVPWM Boost: injecting a shared zero-sequence 3rd-harmonic (or Space-Vector centering) cancels between line-to-line motor windings while lifting peak linear line-to-line voltage by 2/√3 = +15.5%!",
    ],
    detailedTheory: [
      {
        heading: "Square-Wave vs. Sinusoidal PWM Full-Bridge Inverters",
        body: "Toggling an H-bridge diagonally at 60 Hz outputs a ±V_dc square wave whose Fourier series (Course 06 Ch. 6) yields fundamental peak (4/π)V_dc ≈ 1.273 V_dc (0.900 V_dc RMS)—accompanied by huge 33% 3rd harmonic (180 Hz) and 20% 5th harmonic (300 Hz)! By contrast, comparing a slow 60 Hz sine reference m_a sin(ω_1 t) against a fast 20 kHz triangle carrier modulates local average pulse width smoothly every 50 µs. In the linear region (0 ≤ m_a ≤ 1), fundamental AC peak equals V_1,pk = m_a V_dc (RMS V_1,rms = m_a V_dc / √2) with zero harmonics below f_sw − 2 f_1!",
        assumptions: "Ideal full-bridge DC-AC inverter operating in linear SPWM regime (m_a ≤ 1, m_f = f_sw/f_1 ≫ 1).",
      },
      {
        heading: "Bipolar vs. Unipolar Switching and 3-Phase SVPWM",
        body: "In Bipolar SPWM, diagonal switch pairs alternate together between +V_dc and −V_dc (2 V_dc peak-to-peak ripple at f_sw). In Unipolar SPWM, the two H-bridge legs compare +v_ref and −v_ref separately, producing three clean output levels (+V_dc, 0, −V_dc) that halve voltage step swing to V_dc and DOUBLE effective filter ripple frequency to 2 f_sw—cutting output inductor size by 4×! In 3-phase inverters, Space-Vector PWM achieves peak linear line-to-line voltage V_LL,rms = (V_dc / √2) ≈ 0.707 V_dc vs. plain SPWM's (√3 / 2√2) V_dc ≈ 0.612 V_dc.",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 8.1 — Full-bridge H-bridge DC-AC inverter generating 3-level Unipolar SPWM waveform around 60 Hz fundamental.",
    },
    equations: [
      {
        label: "Full-Bridge SPWM Fundamental Output & Square-Wave Limit",
        latex: "V_{1,\\text{pk}} = m_a V_{dc}, \\qquad V_{1,\\text{rms}} = \\frac{m_a V_{dc}}{\\sqrt{2}} \\;(m_a \\le 1), \\qquad V_{1,\\text{sq,rms}} = \\frac{4 V_{dc}}{\\pi\\sqrt{2}} \\approx 0.900\\,V_{dc}",
        variables: [
          { symbol: "m_a", meaning: "Amplitude modulation index (V_ref,pk / V_tri,pk ≤ 1)", unit: "dimensionless" },
          { symbol: "V_{dc}", meaning: "DC input bus voltage", unit: "V" },
          { symbol: "V_{1,\\text{rms}}", meaning: "Fundamental AC output RMS voltage", unit: "V_rms" },
        ],
      },
    ],
    derivationSteps: [
      "Verify linear SPWM regime m_a = 0.85 ≤ 1.0 (zero overmodulation clipping).",
      "Multiply modulation index by DC bus V_dc = 400 V for fundamental peak AC amplitude: 0.85 × 400 = 340.0 V_pk.",
      "Divide peak amplitude by √2 to obtain fundamental RMS AC output voltage 240.4 V_rms.",
    ],
    workedExample: {
      title: "400 V Solar Bus Full-Bridge SPWM Grid-Tie Output Calculation",
      given: "A single-phase H-bridge solar inverter operates from a V_dc = 400 V bus using 20 kHz Unipolar SPWM at amplitude modulation index m_a = 0.85 (60 Hz fundamental).",
      required: "Fundamental peak voltage V_1,pk, RMS output voltage V_1,rms, and lowest dominant switching harmonic frequency cluster.",
      formulaLatex: "V_{1,\\text{pk}} = 0.85 \\times 400, \\qquad V_{1,\\text{rms}} = \\frac{V_{1,\\text{pk}}}{\\sqrt{2}}",
      substitution: "V_1,pk = 340.0 V;  V_1,rms = 340.0 / 1.4142",
      calculation: "V_1,rms = 240.4 V_rms;  Unipolar harmonic cluster centers at 2 f_sw = 40.0 kHz (sidebands 40 kHz ± 60 Hz)",
      finalAnswer: "V_1,pk = 340 V,  V_1,rms = 240.4 V_rms,  First Harmonics near 40 kHz",
      interpretation:
        "Running unipolar SPWM at m_a = 0.85 directly synthesizes clean 240 V_rms AC power whose lowest switching harmonics sit way up at 40 kHz—requiring only tiny microhenry output chokes to meet <2% grid THD.",
    },
    applications: [
      "Variable Frequency Drives (VFDs) scale BOTH frequency f_1 and modulation m_a proportionally (constant V/f) to spin AC motors smoothly from 0 RPM without magnetic core saturation.",
      "Grid-tie solar inverters require V_dc > √2 V_grid,rms (~350–400 V for 240 V_rms AC) so m_a stays safely ≤ 1 without distorting into overmodulation.",
    ],
    commonMistakes: [
      "Attempting to output 240 V_rms (339 V_pk) from a 300 V_dc bus in linear SPWM (impossible—m_a > 1 enters overmodulation, injecting low-order 3rd/5th/7th harmonics!).",
      "Forgetting √2 when converting SPWM peak m_a V_dc into RMS voltage.",
    ],
    summary: [
      "SPWM synthesizes clean variable AC voltages linearly up to V_1,pk = m_a V_dc (m_a ≤ 1) while pushing switching harmonics to multiples of f_sw.",
      "Unipolar 3-level switching doubles effective ripple frequency to 2 f_sw, while 3-phase SVPWM lifts bus utilization +15.5%.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch8-q1",
        type: "numerical",
        prompt: "What is the MAXIMUM linear-region (m_a = 1.0) fundamental RMS AC voltage a single-phase full-bridge SPWM inverter can output from a 200 V DC bus?",
        options: ["141.4 V_rms", "180.0 V_rms", "200.0 V_rms"],
        correctIndex: 0,
        explanation: "V_1,rms,max = (1.0 × 200) / √2 = 141.4 V_rms (180 V_rms requires full distorted square-wave switching!).",
        wrongReason: "Linear SPWM peak cannot exceed V_dc without overmodulation distortion.",
        chapterRef: "ch-08-dc-ac-inverters",
      },
      {
        id: "pwr-ch8-q2",
        type: "conceptual",
        prompt: "What major filtering advantage does Unipolar SPWM offer over Bipolar SPWM in a single-phase H-bridge inverter?",
        options: [
          "Halves voltage step height (V_dc instead of 2 V_dc) AND doubles effective output harmonic frequency to 2 f_sw, shrinking LC filter size ~4×",
          "Eliminates two MOSFETs",
          "Requires zero dead time",
        ],
        correctIndex: 0,
        explanation: "Three-level (+V_dc, 0, −V_dc) unipolar switching cancels odd carrier multiples at f_sw cleanly.",
        wrongReason: "Both still use 4 switches, yet unipolar phase-shifting cuts ripple drastically.",
        chapterRef: "ch-08-dc-ac-inverters",
      },
      {
        id: "pwr-ch8-q3",
        type: "mcq",
        prompt: "In an EV 3-phase traction inverter, why does Space-Vector PWM (SVPWM) deliver 15.5% higher motor voltage than plain sinusoidal PWM before overmodulating?",
        options: [
          "Centers pulses symmetrically by adding a shared zero-sequence 3rd-harmonic common-mode shift that cancels identically across motor line-to-line phases",
          "Boosts battery voltage via an extra inductor",
          "Shorts one phase permanently",
        ],
        correctIndex: 0,
        explanation: "Common-mode 3rd-harmonic saddle shapes flatten phase peaks, letting line-to-line fundamental grow by 2/√3 = 1.1547×.",
        wrongReason: "Zero-sequence voltages cancel cleanly across balanced floating 3-phase Y/Δ loads.",
        chapterRef: "ch-08-dc-ac-inverters",
      },
      {
        id: "pwr-ch8-q4",
        type: "conceptual",
        prompt: "What happens to output waveform quality if you push SPWM modulation index m_a past 1.0 (e.g., m_a = 1.3)?",
        options: [
          "Overmodulation flattens sine peaks toward a square wave, re-introducing strong low-order 3rd/5th/7th harmonics",
          "Output stays pure harmonic-free sine",
          "Frequency doubles",
        ],
        correctIndex: 0,
        explanation: "Once v_ref exceeds v_tri peak, PWM saturates to 0% or 100% duty during peaks, breaking linearity.",
        wrongReason: "Keep m_a ≤ 1.0 whenever clean low-THD output is required.",
        chapterRef: "ch-08-dc-ac-inverters",
      },
      {
        id: "pwr-ch8-q5",
        type: "application",
        prompt: "To feed a 120 V_rms (170 V_pk) North American grid cleanly with linear SPWM (m_a ≤ 0.90), what minimum DC link voltage V_dc is needed?",
        options: ["~189 V_dc (or ~200 V_dc with margin)", "120 V_dc", "85 V_dc"],
        correctIndex: 0,
        explanation: "V_dc ≥ V_1,pk / m_a = 170 / 0.90 = 188.9 V_dc (this is why 120 V inverters need a front-end Boost stage from 12 V/48 V batteries!).",
        wrongReason: "DC bus must always exceed AC PEAK voltage (√2 × V_rms), not merely RMS.",
        chapterRef: "ch-08-dc-ac-inverters",
      },
    ],
    references: [
      "Hart, D. W. Power Electronics.",
      "Mohan, N., Undeland, T. M., & Robbins, W. P. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 9 to compute output capacitor voltage ripple (including ESR!), core losses, and overall converter efficiency.",
  },
  {
    id: "ch-09-ripple-losses-and-efficiency",
    number: 9,
    title: "Ripple, Losses and Efficiency",
    readingMinutes: 16,
    badgeTitle: "CONVERTER LOSS & RIPPLE ENGINEER",
    introduction: {
      overview:
        "Ideal converter equations predict 100% efficiency and zero output ripple. Real power supplies must budget capacitive + ESR output ripple budgets carefully and account for every milliwatt across MOSFETs, inductor copper/core losses, and controller bias to guarantee >92% efficiency.",
      whyItMatters:
        "At high switching frequencies, Equivalent Series Resistance (ESR) of electrolytic capacitors often dominates output voltage ripple far more than pure capacitance C—while magnetic hysteresis + eddy core losses eat efficiency even at light loads.",
      realWorldConnection:
        "Server VRM datasheets publish 'Efficiency vs. Load Current' curves peaking around 30%–50% load where fixed switching/core losses balance quadratic I²R conduction losses.",
      prerequisites: "Chapter 2 FET losses and Chapter 5 Buck triangular inductor ripple.",
    },
    prerequisiteBridge:
      "Combines Chapter 2 switch losses with Chapter 5 Buck ripple ΔI_L to derive exact Buck capacitor voltage ripple (ΔV_C + ΔV_ESR) and complete efficiency accounting.",
    equationIds: ["PWR-EFF-001"],
    labPredictionPrompt:
      "Determine whether pure capacitance (47 µF) or capacitor ESR (5.0 mΩ) dominates output ripple in a 250 kHz Buck converter with ΔI_L = 1.50 A.",
    learningObjectives: [
      "Derive Buck output capacitor capacitive ripple ΔV_C = ΔI_L / (8 f_sw C) by integrating triangular ripple area over half a cycle.",
      "Add real capacitor Equivalent Series Resistance ripple ΔV_ESR = ΔI_L · ESR cleanly.",
      "Partition total SMPS power loss into Load-Independent fixed losses (switching, gate drive, core hysteresis/eddy, IC bias) and Load-Dependent I²R losses (FET R_DS(on), inductor DCR).",
      "Compute overall efficiency η = P_out / (P_out + ∑ P_loss) and identify where peak efficiency occurs.",
    ],
    foundationalConcepts: [
      "Buck Capacitive Ripple (ΔI_L / (8 f_sw C)): integrating the positive triangle of height ΔI_L/2 over width T_s/2 yields stored charge ΔQ = ½ (T_s/2)(ΔI_L/2) = ΔI_L T_s / 8 → ΔV_C = ΔI_L / (8 f_sw C)!",
      "ESR Ripple Dominance: multiplying triangular ΔI_L directly by capacitor ESR creates an in-phase triangle ΔV_ESR = ΔI_L · ESR—which frequently exceeds ΔV_C in electrolytic caps!",
      "Peak Efficiency Sweet Spot: at tiny loads, fixed core + switching + gate losses hurt η; at heavy loads, quadratic I²R copper/FET losses hurt η—efficiency peaks where Fixed Losses ≈ Conduction Losses!",
    ],
    detailedTheory: [
      {
        heading: "Capacitive vs. ESR Output Voltage Ripple",
        body: "Recall from Chapter 4 that average capacitor current is zero, so the entire triangular AC inductor ripple (±ΔI_L/2) flows cleanly into output capacitor C_out. Because the positive half-cycle triangle spans base T_s/2 and peak height ΔI_L/2, total charge pumped into C_out equals ΔQ = ½ (T_s/2)(ΔI_L/2) = ΔI_L / (8 f_sw), producing 90°-lagging parabolic capacitive voltage ripple ΔV_C = ΔI_L / (8 f_sw C). Simultaneously, real capacitor ESR generates linear triangular voltage drop ΔV_ESR = ΔI_L · ESR. Total worst-case peak-to-peak ripple stays bounded cleanly by ΔV_C + ΔV_ESR (or exact vector/peak sum).",
        assumptions: "Buck converter in CCM with negligible ESL ringing above f_sw.",
      },
      {
        heading: "Complete Efficiency Loss Breakdown",
        body: "Total SMPS loss sums: (1) MOSFET conduction P_cond = I_rms² R_DS(on); (2) Inductor winding copper loss I_out² R_DCR; (3) Magnetic ferrite Core Loss (Steinmetz empirical law P_core ∝ f_sw^α B_ac^β); (4) Hard-switching overlap + Q_rr + C_oss loss; (5) Gate-drive & IC quiescent power. Overall efficiency η = P_out / (P_out + P_loss,total).",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 9.1 — Triangular inductor ripple charging C_out (ΔQ = ΔI_L / (8 f_sw)) alongside in-phase ESR voltage drop.",
    },
    equations: [
      {
        label: "Buck Output Ripple & Total SMPS Efficiency",
        latex: "\\Delta V_C = \\frac{\\Delta I_L}{8\\,f_{\\text{sw}}\\,C}, \\qquad \\Delta V_{\\text{ESR}} = \\Delta I_L \\cdot \\text{ESR}, \\qquad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{out}} + P_{\\text{loss,total}}}",
        variables: [
          { symbol: "\\Delta V_C, \\Delta V_{\\text{ESR}}", meaning: "Capacitive and ESR peak-to-peak ripple components", unit: "V (mV)" },
          { symbol: "C, \\text{ESR}", meaning: "Output capacitance and effective series resistance", unit: "F, Ω" },
          { symbol: "\\eta", meaning: "Total converter efficiency", unit: "fraction (%)" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate Buck capacitive ripple ΔV_C = 1.50 / (8 × 250×10³ × 47×10⁻⁶) = 1.50 / 94.0 = 15.96 mV.",
      "Evaluate ESR ripple ΔV_ESR = 1.50 A × 0.005 Ω = 7.50 mV and add worst-case bound 23.5 mV.",
      "Divide P_out = 60.0 W by P_in = 60.0 + 3.80 = 63.80 W to compute efficiency η.",
    ],
    workedExample: {
      title: "250 kHz Buck Output Ripple Budget & Efficiency Calculation",
      given: "Continuing Chapter 5's 48 V → 12 V, 5.0 A (P_out = 60.0 W) Buck converter (f_sw = 250 kHz, ΔI_L = 1.50 A) filtered by C_out = 47.0 µF MLCC bank with ESR = 5.00 mΩ. Total measured losses sum to P_loss = 3.80 W.",
      required: "Capacitive ripple ΔV_C (mV), ESR ripple ΔV_ESR (mV), upper-bound total ripple, and overall efficiency η (%).",
      formulaLatex: "\\Delta V_C = \\frac{1.50}{8(250\\times 10^3)(47\\times 10^{-6})}, \\qquad \\Delta V_{\\text{ESR}} = 1.50 \\times 0.005, \\qquad \\eta = \\frac{60.0}{60.0 + 3.80}",
      substitution: "8 × 250×10³ × 47×10⁻⁶ = 94.0;  ΔV_ESR = 7.50 mV;  P_in = 63.80 W",
      calculation: "ΔV_C = 15.96 mV;  ΔV_ESR = 7.50 mV;  Bound ≤ 23.46 mV (0.20% of 12 V!);  η = 60.0 / 63.80 = 94.04%",
      finalAnswer: "ΔV_C = 16.0 mV,  ΔV_ESR = 7.5 mV (≤ 23.5 mV total),  Efficiency = 94.0%",
      interpretation:
        "Low-ESR ceramic MLCCs keep total ripple under 0.2% of 12 V cleanly—whereas an old 100 mΩ aluminum electrolytic cap would spike ΔV_ESR to 150 mV even at 1,000 µF!",
    },
    applications: [
      "Pulse-Frequency Modulation (PFM / Burst Mode) turns off switching clocks completely during light sleep loads, skipping cycles to keep >85% efficiency down at milliamps.",
      "Boost/Buck-Boost output ripple is MUCH larger: ΔV_C,boost = I_out D / (f_sw C) because C_out supplies full I_out alone during switch-ON!",
    ],
    commonMistakes: [
      "Using Buck ripple formula ΔI_L/(8 f_sw C) on a Boost converter (Boost output cap carries pulsed diode current, producing much higher ΔV = I_out D / (f_sw C)!).",
      "Ignoring DC-bias derating of Class-II X5R/X7R MLCC ceramic capacitors (a 10 µF/16 V MLCC can lose 60% of capacitance at 12 V DC bias!).",
    ],
    summary: [
      "Buck output ripple combines capacitive integration ΔI_L/(8 f_sw C) with resistive ΔI_L · ESR.",
      "Peak converter efficiency occurs where fixed frequency/core losses balance load-dependent I²R conduction losses.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch9-q1",
        type: "numerical",
        prompt: "A Buck converter has ΔI_L = 2.0 A, f_sw = 500 kHz, and output capacitor C = 25 µF (ideal ESR = 0). What is peak-to-peak capacitive ripple ΔV_C?",
        options: ["20.0 mV", "160 mV", "40.0 mV"],
        correctIndex: 0,
        explanation: "ΔV_C = 2.0 / (8 × 500×10³ × 25×10⁻⁶) = 2.0 / 100 = 0.020 V = 20.0 mV.",
        wrongReason: "Remember the factor of 8 in the denominator for triangular Buck ripple.",
        chapterRef: "ch-09-ripple-losses-and-efficiency",
      },
      {
        id: "pwr-ch9-q2",
        type: "conceptual",
        prompt: "Why does replacing a 47 µF ceramic capacitor (ESR = 4 mΩ) with a HUGE 1,000 µF aluminum electrolytic capacitor (ESR = 80 mΩ) often make Buck output ripple WORSE?",
        options: [
          "ESR ripple ΔI_L · ESR jumps 20× larger, completely swamping the tiny capacitive ripple savings",
          "Electrolytic capacitors block DC voltage",
          "Bigger C increases inductor ΔI_L",
        ],
        correctIndex: 0,
        explanation: "With ΔI_L = 1.5 A, 80 mΩ ESR alone generates 120 mV of sawtooth ripple!",
        wrongReason: "Low ESR (MLCC/polymer) matters even more than huge microfarads at >100 kHz.",
        chapterRef: "ch-09-ripple-losses-and-efficiency",
      },
      {
        id: "pwr-ch9-q3",
        type: "mcq",
        prompt: "Why does a fixed-frequency CCM Buck converter's efficiency curve drop sharply at very light 1% loads?",
        options: [
          "Fixed switching, gate-drive, and magnetic core losses stay nonzero even as useful P_out shrinks toward zero",
          "Inductor copper DCR triples at light load",
          "Duty cycle drops to zero",
        ],
        correctIndex: 0,
        explanation: "η = P_out / (P_out + P_fixed + I²R); as P_out → 0, constant P_fixed drags η → 0 unless PFM pulse-skipping engages.",
        wrongReason: "Light-load efficiency is dominated by fixed switching/gate/core losses.",
        chapterRef: "ch-09-ripple-losses-and-efficiency",
      },
      {
        id: "pwr-ch9-q4",
        type: "numerical",
        prompt: "A DC-DC converter outputs 100 W at 92.0% efficiency. How many Watts of heat must its thermal system dissipate?",
        options: ["8.70 W", "8.00 W", "9.20 W"],
        correctIndex: 0,
        explanation: "P_in = 100 / 0.92 = 108.70 W → P_loss = P_in − P_out = 8.70 W!",
        wrongReason: "Divide P_out by η (not multiply P_out by (1 − η)!) to get exact P_in first.",
        chapterRef: "ch-09-ripple-losses-and-efficiency",
      },
      {
        id: "pwr-ch9-q5",
        type: "application",
        prompt: "What subtle ceramic capacitor trap causes unexpected high output ripple in compact 12 V Buck designs?",
        options: [
          "Class-II X5R/X7R MLCC capacitance drops sharply (30%–70% loss!) under high DC bias voltage",
          "MLCCs melt above 5 V",
          "MLCCs turn inductive at DC",
        ],
        correctIndex: 0,
        explanation: "Ferroelectric BaTiO₃ permittivity saturates under high electric field V_dc / t_dielectric, shrinking effective C dramatically!",
        wrongReason: "Always check manufacturer DC-bias curves rather than nominal 0 V datasheet C.",
        chapterRef: "ch-09-ripple-losses-and-efficiency",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 10 to complete Power Electronics with CCM/DCM boundary design and heatsink thermal management.",
  },
  {
    id: "ch-10-thermal-management-and-power-conv",
    number: 10,
    title: "Thermal Management and Power Converter Design",
    readingMinutes: 15,
    badgeTitle: "POWER THERMAL ARCHITECT",
    introduction: {
      overview:
        "Complete power converter engineering integrates electrical CCM/DCM boundary sizing, PCB copper thermal-via heat spreading, and junction-to-ambient thermal resistance networks (R_θJC + R_θCS + R_θSA) so power semiconductors stay safely below T_j,max = 125–150 °C even at maximum ambient temperature.",
      whyItMatters:
        "Remember MOSFET R_DS(on) has a positive temperature coefficient—if a poor heatsink lets T_j climb, R_DS(on) rises, raising I²R heat further in an electro-thermal positive feedback loop!",
      realWorldConnection:
        "Automotive 48 V / 400 V converters qualify against 85 °C–105 °C under-hood ambient specs using insulated metal substrates (IMS), exposed thermal pads, and derated heatsink R_θSA margins.",
      prerequisites: "Chapter 9 efficiency/losses and Course 08 Chapter 8 thermal Ohm's Law.",
    },
    prerequisiteBridge:
      "Applies Course 08 Chapter 8 thermal resistance networks (avoiding duplicate derivation) specifically to Chapter 9 power MOSFET losses, thermal runaway, and CCM/DCM boundary verification.",
    equationIds: ["PWR-THERM-001"],
    labPredictionPrompt:
      "Size the maximum allowed heatsink thermal resistance R_θSA (°C/W) for a Buck MOSFET dissipating 4.20 W at 50 °C ambient without exceeding T_j = 125 °C (R_θJC = 1.2, R_θCS = 0.8 °C/W).",
    learningObjectives: [
      "Determine the exact CCM/DCM critical load boundary I_crit = ΔI_L / 2 for converter inductor selection.",
      "Size heatsink thermal resistance R_θSA ≤ [(T_j,max − T_amb) / P_loss] − R_θJC − R_θCS.",
      "Design PCB copper thermal planes and thermal via arrays for SMD QFN/DPAK power packages without external heatsinks.",
      "Execute complete end-to-end DC-DC converter specification checklist (D, L, C_out, FET ratings, Efficiency, and Thermal Budget).",
    ],
    foundationalConcepts: [
      "CCM/DCM Boundary (I_crit = ΔI_L / 2): when DC load drops below half peak-to-peak inductor ripple, diode current hits zero mid-cycle.",
      "Series Thermal Chain (R_θJA = R_θJC + R_θCS + R_θSA): Junction-to-Case (silicon to tab), Case-to-Sink (thermal grease/sil-pad), and Sink-to-Ambient (finned aluminum + airflow).",
      "Positive Tempco Self-Balancing vs. Runaway: parallel MOSFETs share current cleanly because the hotter FET raises R_DS(on) and pushes current to cooler neighbors—yet total un-cooled heat can still trigger thermal runaway!",
    ],
    detailedTheory: [
      {
        heading: "CCM/DCM Boundary and Component Derating",
        body: "Before freezing inductor value L, verify minimum continuous load current I_out,min ≥ ΔI_L / 2 if continuous-mode operation is required (or embrace DCM intentionally at light loads). Always derate MOSFET V_DS ≥ 1.3–1.5 × V_max to absorb switch-node parasitic L·dI/dt ringing, and derate inductor saturation current I_sat ≥ 1.3 × I_peak.",
        assumptions: "1D steady-state thermal resistance chain at maximum worst-case enclosure ambient T_amb.",
      },
      {
        heading: "Heatsink Sizing and SMD PCB Thermal Spreading",
        body: "Given total dissipated power P_loss inside a power MOSFET (or IC) and max allowed junction temperature T_j,max (commonly derated to 125 °C below absolute 150 °C silicon rating), total allowed thermal resistance is R_θJA,max = (T_j,max − T_amb) / P_loss. Subtracting fixed package R_θJC and mounting pad R_θCS leaves maximum allowable heatsink R_θSA! For surface-mount QFNs lacking bolted heatsinks, heavy 2 oz copper ground planes stitched top-to-bottom by dense ~0.3 mm thermal vias pull R_θJA down from ~60 °C/W toward ~20–25 °C/W.",
      },
    ],
    diagram: {
      kind: "power-buck",
      caption: "Figure 10.1 — Power MOSFET junction-to-ambient thermal resistance chain (R_θJC + R_θCS + R_θSA) and SMD thermal via array.",
    },
    equations: [
      {
        label: "CCM/DCM Boundary & Heatsink Thermal Budget",
        latex: "I_{\\text{crit}} = \\frac{\\Delta I_L}{2}, \\qquad R_{\\theta SA,\\max} = \\frac{T_{j,\\max} - T_{\\text{amb}}}{P_{\\text{loss}}} - R_{\\theta JC} - R_{\\theta CS}",
        variables: [
          { symbol: "I_{\\text{crit}}", meaning: "Minimum load current sustaining CCM operation", unit: "A" },
          { symbol: "R_{\\theta JC}, R_{\\theta CS}", meaning: "Junction-to-Case and Case-to-Heatsink thermal resistances", unit: "°C/W" },
          { symbol: "R_{\\theta SA,\\max}", meaning: "Maximum allowable heatsink-to-ambient thermal resistance", unit: "°C/W" },
        ],
      },
    ],
    derivationSteps: [
      "Compute maximum allowable total junction-to-ambient resistance: (125.0 − 50.0) / 4.20 = 17.86 °C/W.",
      "Subtract internal package R_θJC = 1.20 °C/W and thermal pad R_θCS = 0.80 °C/W.",
      "Verify required heatsink rating R_θSA ≤ 15.86 °C/W.",
    ],
    workedExample: {
      title: "Power MOSFET Heatsink Sizing & CCM Boundary Check",
      given: "A synchronous Buck MOSFET dissipates P_loss = 4.20 W inside a T_amb = 50.0 °C industrial cabinet. Package R_θJC = 1.20 °C/W, silicone pad R_θCS = 0.80 °C/W, max design junction spec T_j,max = 125.0 °C. Inductor ripple ΔI_L = 1.50 A.",
      required: "Maximum permissible heatsink R_θSA (°C/W) and minimum CCM load current I_crit (A).",
      formulaLatex: "R_{\\theta SA,\\max} = \\frac{125.0 - 50.0}{4.20} - 1.20 - 0.80, \\qquad I_{\\text{crit}} = \\frac{1.50}{2}",
      substitution: "R_θJA,max = 75.0 / 4.20 = 17.86 °C/W;  Fixed = 1.20 + 0.80 = 2.00 °C/W",
      calculation: "R_θSA,max = 17.86 − 2.00 = 15.86 °C/W;  I_crit = 0.75 A",
      finalAnswer: "Heatsink R_θSA ≤ 15.9 °C/W,  CCM Threshold I_crit = 0.75 A",
      interpretation:
        "Picking a compact clip-on extruded heatsink rated at 10–12 °C/W keeps junction temperature cleanly around ~100–108 °C with healthy thermal margin.",
    },
    applications: [
      "Forced airflow (fan m/s) cuts R_θSA by 2×–4× compared to stagnant natural convection.",
      "Tenting/plugging thermal vias properly prevents solder paste from wicking away down open holes during reflow soldering!",
    ],
    commonMistakes: [
      "Using datasheet 'R_θJA = 40 °C/W' measured on a huge 4-layer 2 oz JEDEC test board while laying out a tiny 1-layer board with zero copper spread (real R_θJA jumps past 100 °C/W!).",
      "Forgetting to include R_θCS (silicone insulator pad resistance) when electrically isolating a TO-220 drain tab from a grounded heatsink.",
    ],
    summary: [
      "Robust converter design sizes L/C for CCM/ripple margins, derates peak voltages/currents, and budgets R_θJC + R_θCS + R_θSA below T_j,max.",
      "Heavy copper planes and thermal vias extend SMD thermal performance without bulky bolted heatsinks.",
    ],
    knowledgeCheck: [
      {
        id: "pwr-ch10-q1",
        type: "numerical",
        prompt: "If a TO-220 transistor dissipates 10.0 W with R_θJC = 1.5 °C/W, R_θCS = 0.5 °C/W, and heatsink R_θSA = 6.0 °C/W in 40 °C air, what is junction temperature T_j?",
        options: ["120.0 °C", "100.0 °C", "80.0 °C"],
        correctIndex: 0,
        explanation: "R_θJA = 1.5 + 0.5 + 6.0 = 8.0 °C/W → T_j = 40 + (10 × 8.0) = 120.0 °C.",
        wrongReason: "Sum ALL three series thermal resistances before multiplying by P_loss.",
        chapterRef: "ch-10-thermal-management-and-power-conv",
      },
      {
        id: "pwr-ch10-q2",
        type: "numerical",
        prompt: "A diode-rectified Buck converter runs with peak-to-peak inductor ripple ΔI_L = 1.80 A. Below what DC load current I_out does it enter Discontinuous Conduction Mode (DCM)?",
        options: ["0.90 A", "1.80 A", "0.45 A"],
        correctIndex: 0,
        explanation: "I_crit = ΔI_L / 2 = 1.80 / 2 = 0.90 A.",
        wrongReason: "Inductor current hits 0 A right when average current equals half peak-to-peak ripple.",
        chapterRef: "ch-10-thermal-management-and-power-conv",
      },
      {
        id: "pwr-ch10-q3",
        type: "conceptual",
        prompt: "Why do Power MOSFETs share current SAFELY when wired directly in parallel, whereas BJTs risk destructive thermal hogging?",
        options: [
          "MOSFET R_DS(on) increases with rising temperature (positive tempco), naturally pushing excess current toward cooler parallel neighbors",
          "MOSFETs conduct zero heat",
          "BJTs have infinite R_DS(on)",
        ],
        correctIndex: 0,
        explanation: "Positive temperature coefficient creates automatic negative feedback balancing current across parallel MOSFETs.",
        wrongReason: "Conversely, BJT V_BE drops with heat—drawing MORE current as it gets hotter until burning out!",
        chapterRef: "ch-10-thermal-management-and-power-conv",
      },
      {
        id: "pwr-ch10-q4",
        type: "mcq",
        prompt: "Why must a TO-220 Buck MOSFET mounted onto a grounded metal chassis include a thin thermally conductive mica/silicone insulator pad?",
        options: [
          "Because the metal TO-220 back tab is connected electrically straight to the high-voltage Drain!",
          "To block heat from leaving the transistor",
          "To increase capacitance",
        ],
        correctIndex: 0,
        explanation: "Without an insulating thermal pad, bolting the drain tab onto a grounded heatsink shorts V_in/V_sw straight to ground!",
        wrongReason: "Always check electrical tab connection before bolting packages onto shared heatsinks.",
        chapterRef: "ch-10-thermal-management-and-power-conv",
      },
      {
        id: "pwr-ch10-q5",
        type: "application",
        prompt: "How do engineers cool a surface-mount QFN power IC without attaching a top heatsink?",
        options: [
          "Solder its bottom exposed thermal pad directly onto wide 2 oz copper planes stitched with dense arrays of thermal vias to bottom copper layers",
          "Leave bottom pad floating on solder mask",
          "Surround the chip with air gaps",
        ],
        correctIndex: 0,
        explanation: "Vertical plated copper thermal vias conduct heat directly through low-conductivity FR-4 fiberglass down to outer spreading planes.",
        wrongReason: "FR-4 epoxy itself is a poor thermal conductor (~0.3 W/m·K vs. copper ~400 W/m·K!).",
        chapterRef: "ch-10-thermal-management-and-power-conv",
      },
    ],
    references: [
      "Erickson, R. W., & Maksimovic, D. Fundamentals of Power Electronics.",
      "Hart, D. W. Power Electronics.",
    ],
    furtherExploration:
      "Continue to LAB-13 Power Electronics to adjust PWM duty cycle, inductance, and load interactively in 2D/3D and inspect switching waveforms and efficiency.",
  },
];
