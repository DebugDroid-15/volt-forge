import { LabCategory, LabId } from "@/types/progression";

export interface LearnModule {
  labId: LabId;
  code: string;
  title: string;
  category: LabCategory;
  summary: string;
  keyEquations: string[];
  concepts: string[];
  labTip: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const LEARN_MODULES: LearnModule[] = [
  {
    labId: "silicon-foundry",
    code: "LAB-01",
    title: "Silicon Foundry & Wafer Fabrication",
    category: "Semiconductor & Microelectronics",
    summary:
      "Planar CMOS fabrication transforms a monocrystalline silicon wafer into layered transistors using thermal oxidation, photolithography, etching, ion implantation, and metallization.",
    keyEquations: [
      "t_ox ∝ √(time) · exp((T - 800) / 140)  [Simplified Deal-Grove]",
      "Junction Depth Xj increases with Implant Energy (keV)",
    ],
    concepts: [
      "RCA cleaning removes native oxide and organic particles before high-temp furnace steps.",
      "Positive photoresist becomes soluble where exposed to UV light through the photomask.",
      "Anisotropic RIE etching produces vertical sidewalls; isotropic wet etching undercuts edges.",
    ],
    labTip: "Always run Wafer Clean before Thermal Oxidation to avoid an 18% yield penalty.",
    quiz: {
      question: "What happens when positive photoresist is exposed to UV light?",
      options: [
        "Exposed regions become soluble and wash away in developer",
        "Exposed regions harden permanently into silicon dioxide",
        "Unexposed regions evaporate during spin coating",
      ],
      correctIndex: 0,
      explanation: "Positive photoresist weakens under UV exposure so the exposed pattern dissolves during development.",
    },
  },
  {
    labId: "device-physics",
    code: "LAB-02",
    title: "MOSFET & PN Junction Device Physics",
    category: "Semiconductor & Microelectronics",
    summary:
      "MOSFETs modulate drain-source current using a vertical electric field across a thin SiO2 gate dielectric to form an inversion channel.",
    keyEquations: [
      "Cutoff: Vgs < Vth  →  Id ≈ 0",
      "Linear: Id = μ·Cox·(W/L)·[(Vgs - Vth)·Vds - 0.5·Vds²]",
      "Saturation: Id = 0.5·μ·Cox·(W/L)·(Vgs - Vth)²·(1 + λ·Vds)",
    ],
    concepts: [
      "Reducing gate oxide thickness tox increases Cox = εox / tox, boosting transconductance.",
      "Channel pinch-off occurs at the drain end when Vds >= Vgs - Vth.",
      "A PN junction depletion width shrinks under forward bias and widens under reverse bias.",
    ],
    labTip: "In NMOS Saturation, verify that Vds >= Vgs - Vth and watch the channel taper near the drain.",
    quiz: {
      question: "Which condition places an enhancement NMOS transistor into Saturation?",
      options: [
        "Vgs < Vth",
        "Vgs > Vth and Vds < Vgs - Vth",
        "Vgs > Vth and Vds >= Vgs - Vth",
      ],
      correctIndex: 2,
      explanation: "Saturation occurs once the channel pinches off at the drain when Vds >= Vgs - Vth.",
    },
  },
  {
    labId: "digital-logic",
    code: "LAB-03",
    title: "Digital Logic & Boolean Synthesis",
    category: "Digital & Integrated Systems",
    summary:
      "Combinational logic gates (NAND, NOR, XOR, MUX) implement Boolean algebra, while Half Adders and Flip-Flops enable binary arithmetic and state storage.",
    keyEquations: [
      "Half Adder: SUM = A ⊕ B,  CARRY = A · B",
      "2:1 MUX: Y = (¬SEL · D0) + (SEL · D1)",
    ],
    concepts: [
      "NAND and NOR are functionally complete universal gates.",
      "Truth tables enumerate all 2^N input combinations for N binary inputs.",
    ],
    labTip: "Use the 2D PixiJS view to drag and wire gates, then switch to 3D to toggle inputs and watch pulse propagation.",
    quiz: {
      question: "In a Binary Half Adder, what are SUM and CARRY when A = 1 and B = 1?",
      options: ["SUM = 1, CARRY = 0", "SUM = 0, CARRY = 1", "SUM = 1, CARRY = 1"],
      correctIndex: 1,
      explanation: "1 + 1 in binary equals 10₂, so SUM = 0 and CARRY = 1.",
    },
  },
  {
    labId: "vlsi-studio",
    code: "LAB-04",
    title: "VLSI RTL Synthesis & Physical Design",
    category: "Digital & Integrated Systems",
    summary:
      "RTL-to-GDSII flows translate Verilog hardware descriptions into standard cells, floorplans, multi-layer metal routing, and static timing closure.",
    keyEquations: [
      "F_max = 1 / T_critical_path",
      "P_dyn ∝ C_total · Vdd² · f_clk",
    ],
    concepts: [
      "Shrinking process nodes (180nm → 7nm) reduces gate delay and cell area.",
      "Timing violations occur when the target clock period is shorter than critical-path delay.",
    ],
    labTip: "Isolate M1, M2, and M3 in the 3D view to inspect via connections and clock/power rails.",
    quiz: {
      question: "What causes a static timing violation in VLSI?",
      options: [
        "Target clock frequency exceeds the circuit's F_max",
        "Die utilization is below 90%",
        "There are too many I/O pads on the perimeter",
      ],
      correctIndex: 0,
      explanation: "If target clock period (1/f) is less than the critical-path propagation delay, setup timing fails.",
    },
  },
  {
    labId: "analog-circuit",
    code: "LAB-05",
    title: "Analog Filters, Resonance & Op-Amps",
    category: "Analog & Electronics",
    summary:
      "Passive RC/RLC networks shape frequency spectra via impedance phase shifts, while operational amplifiers provide feedback-controlled gain.",
    keyEquations: [
      "RC Cutoff: fc = 1 / (2π·R·C)",
      "RLC Resonance: f0 = 1 / (2π·√(L·C))",
      "Inverting Op-Amp DC Gain: Av = -Rf / R",
    ],
    concepts: [
      "At RLC series resonance, inductive and capacitive reactances cancel (XL = XC).",
      "Bode plots show magnitude in dB (20·log10|H|) across logarithmic frequency.",
    ],
    labTip: "Tune the signal frequency to f0 in RLC_SERIES mode to observe 0 dB bandpass transmission.",
    quiz: {
      question: "At the resonant frequency f0 of a series RLC circuit, what is true?",
      options: [
        "Inductive and capacitive reactances cancel out",
        "Capacitor impedance becomes infinite",
        "Circuit gain drops to -40 dB",
      ],
      correctIndex: 0,
      explanation: "At f0 = 1/(2π√LC), XL = XC, leaving pure resistance R.",
    },
  },
  {
    labId: "signals-systems",
    code: "LAB-06",
    title: "Fourier Analysis, Sampling & Modulation",
    category: "Signals & Communication",
    summary:
      "Continuous signals are analyzed in frequency via the Discrete Fourier Transform (DFT), sampled above the Nyquist rate, and modulated onto RF carriers.",
    keyEquations: [
      "Nyquist Criterion: fs >= 2 · f_max",
      "Aliased Frequency: f_alias = |f - k · fs|",
    ],
    concepts: [
      "Sampling below 2·f_max folds high frequencies into lower apparent frequencies (aliasing).",
      "AM varies carrier amplitude; FM varies instantaneous carrier frequency.",
    ],
    labTip: "Watch the 3D sampling stems turn red whenever fs drops below 2 × f_signal.",
    quiz: {
      question: "What minimum sampling rate fs avoids aliasing for a 15 Hz sine wave?",
      options: ["15 Hz", "30 Hz", "7.5 Hz"],
      correctIndex: 1,
      explanation: "The Nyquist rate is 2 × f_max = 30 Hz.",
    },
  },
  {
    labId: "memory-architecture",
    code: "LAB-07",
    title: "SRAM & DRAM Memory Arrays",
    category: "Digital & Integrated Systems",
    summary:
      "6T SRAM stores bits statically in cross-coupled inverters for fast caches, while 1T1C DRAM packs dense capacitive cells that require periodic refresh.",
    keyEquations: [
      "6T SRAM Area ≈ 146 F² (fast, static)",
      "1T1C DRAM Area ≈ 6 F² (dense, volatile capacitor)",
    ],
    concepts: [
      "Wordlines (WL) select a row of access transistors; Bitlines (BL) carry charge to sense amps.",
      "DRAM capacitors leak charge over time, shrinking sense margin until refreshed.",
    ],
    labTip: "Click any 3D memory cell to flip its stored bit and highlight its active WL/BL.",
    quiz: {
      question: "Why does 1T1C DRAM require periodic refresh cycles while 6T SRAM does not?",
      options: [
        "DRAM stores charge on a leaky capacitor rather than a powered latch",
        "SRAM has no access transistors",
        "DRAM operates only at 5 V",
      ],
      correctIndex: 0,
      explanation: "DRAM cell capacitors gradually discharge through leakage paths and must be sensed and rewritten.",
    },
  },
  {
    labId: "chip-architect",
    code: "LAB-08",
    title: "SoC Architecture & PPA Optimization",
    category: "Digital & Integrated Systems",
    summary:
      "System-on-Chip architects balance CPU cores, Tensor NPUs, caches, memory controllers, and SerDes I/O across area, power, and thermal density constraints.",
    keyEquations: [
      "Power Density = Total Power (W) / Die Area (mm²)",
      "Efficiency = Peak GOPS / Total Power (W)",
    ],
    concepts: [
      "Balanced SoCs pair compute blocks with on-die SRAM/L2 cache and off-chip memory I/O.",
      "Excessive power density (> 0.35 W/mm²) triggers thermal throttling penalties.",
    ],
    labTip: "Use Explode in 3D view to lift the heat-spreader lid and inspect the NoC crossbar.",
    quiz: {
      question: "Which metric measures thermal stress per unit silicon area?",
      options: ["GOPS/Watt", "Power Density (W/mm²)", "Clock Frequency (GHz)"],
      correctIndex: 1,
      explanation: "Power density (W/mm²) determines how much heat must be extracted per square millimeter of die.",
    },
  },
  {
    labId: "rf-microwave",
    code: "LAB-09",
    title: "RF Transmission Lines & Smith Charts",
    category: "Signals & Communication",
    summary:
      "At microwave frequencies, trace lengths matter: impedance mismatches reflect power back toward the source, creating standing waves measured by VSWR and S11.",
    keyEquations: [
      "Γ = (ZL - Z0) / (ZL + Z0)",
      "VSWR = (1 + |Γ|) / (1 - |Γ|)",
      "Quarter-Wave Match: Z_match = √(Z0 · RL)",
    ],
    concepts: [
      "A perfect 50 Ω match yields Γ = 0, VSWR = 1.0, and S11 → -∞ dB.",
      "Quarter-wave transformers match real load impedances at their design frequency.",
    ],
    labTip: "Enable the Quarter-Wave Transformer on a 100 Ω load near 2.4 GHz to flatten the standing wave.",
    quiz: {
      question: "What is the VSWR of a perfectly matched 50 Ω transmission line?",
      options: ["0.0", "1.0", "2.0"],
      correctIndex: 1,
      explanation: "When Γ = 0, VSWR = (1 + 0)/(1 - 0) = 1.0.",
    },
  },
  {
    labId: "antenna-engineering",
    code: "LAB-10",
    title: "Antennas & Radiation Patterns",
    category: "Signals & Communication",
    summary:
      "Antennas convert guided RF currents into radiated electromagnetic waves with geometry-dependent directivity, gain, polarization, and bandwidth.",
    keyEquations: [
      "Half-Wave Dipole: L ≈ 0.5 · λ,  Directivity ≈ 2.15 dBi",
      "Gain (dBi) = Directivity (dBi) - Losses",
    ],
    concepts: [
      "Dipoles radiate omnidirectionally in the azimuth plane (toroidal pattern).",
      "Yagi-Uda parasitic directors focus energy into a narrow high-gain forward beam.",
    ],
    labTip: "Add Yagi directors in 3D view to watch the forward directional cone sharpen.",
    quiz: {
      question: "How do director elements affect a Yagi-Uda antenna?",
      options: [
        "They narrow the beamwidth and increase forward gain",
        "They convert linear polarization to circular",
        "They eliminate the need for a driven element",
      ],
      correctIndex: 0,
      explanation: "Parasitic directors couple energy forward, raising directivity and narrowing the main lobe.",
    },
  },
  {
    labId: "digital-comm",
    code: "LAB-11",
    title: "Digital Modulation & AWGN Channels",
    category: "Signals & Communication",
    summary:
      "Digital transmitters map bits onto amplitude, frequency, or phase constellations (BPSK, QPSK, 16-QAM), trading spectral efficiency against noise immunity.",
    keyEquations: [
      "16-QAM carries 4 bits/symbol; QPSK carries 2 bits/symbol",
      "BER decreases exponentially with Eb/N0",
    ],
    concepts: [
      "Higher-order QAM packs more bits per Hz but has tighter symbol spacing, requiring higher Eb/N0.",
      "AWGN scatters received I/Q points in a 2D Gaussian cloud around ideal constellation states.",
    ],
    labTip: "Compare QPSK vs 16-QAM at Eb/N0 = 8 dB in 3D to see symbol clouds overlap.",
    quiz: {
      question: "How many bits per symbol does 16-QAM transmit?",
      options: ["2 bits/symbol", "4 bits/symbol", "16 bits/symbol"],
      correctIndex: 1,
      explanation: "log2(16) = 4 bits per symbol.",
    },
  },
  {
    labId: "electromagnetics",
    code: "LAB-12",
    title: "Maxwell's Equations & EM Waves",
    category: "Electromagnetics & Automation",
    summary:
      "Time-varying magnetic flux induces electric fields (Faraday's law), and coupled orthogonal E and H fields propagate as transverse electromagnetic waves.",
    keyEquations: [
      "Coulomb: E = k·Q / r²",
      "Faraday: EMF = -N · dΦB/dt",
      "TEM Wave: λ = c / f",
    ],
    concepts: [
      "Electric field lines radiate outward from positive charges and inward toward negative charges.",
      "In free space, E and H fields oscillate perpendicular to each other and to propagation.",
    ],
    labTip: "Switch to WAVE_PROPAGATION in 3D to inspect the orthogonal red E(z) and blue H(z) waves.",
    quiz: {
      question: "In a TEM plane wave, how are the E-field, H-field, and propagation direction oriented?",
      options: [
        "All three are parallel",
        "Mutually perpendicular (orthogonal)",
        "E and H are parallel, perpendicular to propagation",
      ],
      correctIndex: 1,
      explanation: "Transverse Electromagnetic (TEM) waves have E ⊥ H and both perpendicular to wave travel.",
    },
  },
  {
    labId: "power-electronics",
    code: "LAB-13",
    title: "Switch-Mode Power Converters",
    category: "Analog & Electronics",
    summary:
      "Buck, Boost, and Buck-Boost converters use high-frequency MOSFET switching and LC filtering to step DC voltages up or down with high efficiency.",
    keyEquations: [
      "Buck: Vout = D · Vin",
      "Boost: Vout = Vin / (1 - D)",
      "Ripple: ΔIL = (VL · D) / (L · f_sw)",
    ],
    concepts: [
      "Increasing switching frequency or inductance lowers inductor current ripple ΔIL.",
      "Switching losses scale with f_sw, creating an efficiency vs size trade-off.",
    ],
    labTip: "Set Duty Cycle D = 0.50 on BUCK (24 V) to regulate 12 V output.",
    quiz: {
      question: "What is the ideal output voltage of a Buck converter with Vin = 24 V and D = 0.5?",
      options: ["48 V", "12 V", "6 V"],
      correctIndex: 1,
      explanation: "In CCM, Buck Vout = D × Vin = 0.5 × 24 V = 12 V.",
    },
  },
  {
    labId: "control-systems",
    code: "LAB-14",
    title: "PID Feedback & Stability Margins",
    category: "Electromagnetics & Automation",
    summary:
      "Closed-loop PID controllers combine proportional, integral, and derivative action to track setpoints, eliminate steady-state error, and damp oscillations.",
    keyEquations: [
      "u(t) = Kp·e(t) + Ki·∫e(τ)dτ + Kd·de/dt",
    ],
    concepts: [
      "Kp speeds up rise time but excessive Kp causes overshoot and oscillation.",
      "Ki eliminates steady-state error; Kd adds damping and improves phase margin.",
    ],
    labTip: "Watch the 3D servo arm settle onto the green setpoint bar as you increase Kd.",
    quiz: {
      question: "Which PID term primarily eliminates steady-state step error?",
      options: ["Proportional (Kp)", "Integral (Ki)", "Derivative (Kd)"],
      correctIndex: 1,
      explanation: "Integral action accumulates residual error over time until steady-state error reaches zero.",
    },
  },
  {
    labId: "mems-engineering",
    code: "LAB-15",
    title: "MEMS Microcantilevers & Sensors",
    category: "Semiconductor & Microelectronics",
    summary:
      "Micro-Electro-Mechanical Systems (MEMS) etch suspended silicon beams and comb structures that convert acceleration or voltage into capacitive deflection.",
    keyEquations: [
      "f0 ∝ (t / L²) · √(E / ρ)",
      "C = ε0 · A / (gap - Δz)",
    ],
    concepts: [
      "Shorter, thicker silicon beams have much higher resonant frequencies.",
      "Exceeding the electrostatic pull-in voltage collapses the beam onto the bottom electrode.",
    ],
    labTip: "Shorten beam length below 110 µm to push f0 above 40 kHz.",
    quiz: {
      question: "What happens if electrostatic bias exceeds the MEMS pull-in voltage?",
      options: [
        "The beam snaps down onto the substrate electrode",
        "Resonant frequency doubles",
        "Capacitance drops to zero",
      ],
      correctIndex: 0,
      explanation: "Beyond pull-in (~1/3 of initial gap), electrostatic force overcomes mechanical spring restoring force.",
    },
  },
  {
    labId: "photonics-opto",
    code: "LAB-16",
    title: "Photonics, LEDs & Laser Diodes",
    category: "Semiconductor & Microelectronics",
    summary:
      "Direct-bandgap semiconductors emit photons with wavelength determined by Eg, while optical waveguides confine light via total internal reflection.",
    keyEquations: [
      "λ (nm) ≈ 1240 / Eg (eV)",
      "NA = √(n1² - n2²)",
    ],
    concepts: [
      "Wider bandgaps (e.g. GaN ~ 2.7 eV) emit shorter blue/cyan wavelengths.",
      "Laser diodes require drive current above threshold Ith before stimulated emission dominates.",
    ],
    labTip: "Raise Bandgap Eg >= 2.5 eV in 3D to shift the emitter and photon beam to blue/cyan.",
    quiz: {
      question: "Approximately what wavelength corresponds to a 2.5 eV semiconductor bandgap?",
      options: ["496 nm (Cyan/Blue)", "950 nm (Infrared)", "650 nm (Red)"],
      correctIndex: 0,
      explanation: "λ ≈ 1240 / 2.5 = 496 nm.",
    },
  },
  {
    labId: "pcb-packaging",
    code: "LAB-17",
    title: "Multilayer PCB & Thermal Packaging",
    category: "Analog & Electronics",
    summary:
      "High-speed PCBs control trace impedance using trace geometry and dielectric height, while thermal vias conduct heat from IC packages into copper planes.",
    keyEquations: [
      "Z0 ≈ (87 / √(εr + 1.41)) · ln(5.98·h / (0.8·w + t))",
      "Tj = Ta + P · Rth",
    ],
    concepts: [
      "Wider traces or thinner dielectrics lower microstrip characteristic impedance Z0.",
      "Adding thermal vias lowers package-to-ambient thermal resistance Rth.",
    ],
    labTip: "Use Explode in 3D view to inspect the 4-layer or 6-layer copper and FR-4 stackup.",
    quiz: {
      question: "How does widening a microstrip trace affect its characteristic impedance Z0?",
      options: ["Z0 decreases", "Z0 increases", "Z0 stays constant"],
      correctIndex: 0,
      explanation: "Wider traces have higher capacitance to the reference plane, lowering Z0 = √(L/C).",
    },
  },
  {
    labId: "dsp-lab",
    code: "LAB-18",
    title: "Digital Signal Processing & Filtering",
    category: "Signals & Communication",
    summary:
      "Discrete-time DSP systems convolve quantized samples with windowed FIR or recursive IIR kernels to sculpt frequency spectra.",
    keyEquations: [
      "SQNR ≈ 6.02·N + 1.76 dB  (N = ADC bits)",
      "y[n] = Σ h[k] · x[n - k]",
    ],
    concepts: [
      "Each extra ADC bit adds ~6.02 dB of signal-to-quantization-noise ratio.",
      "Hamming windows reduce spectral sidelobes compared to rectangular truncation.",
    ],
    labTip: "Compare grey input stems vs amber filtered stems in the 3D discrete-time view.",
    quiz: {
      question: "How much SQNR improvement does each additional ADC quantization bit provide?",
      options: ["~1.5 dB", "~6.02 dB", "~20 dB"],
      correctIndex: 1,
      explanation: "Each bit doubles quantization levels, adding 20·log10(2) ≈ 6.02 dB.",
    },
  },
  {
    labId: "quantum-electronics",
    code: "LAB-19",
    title: "Quantum Wells & Barrier Tunneling",
    category: "Semiconductor & Microelectronics",
    summary:
      "At nanometer scales, carrier confinement quantizes energy into discrete subbands and allows electrons to tunnel through thin potential barriers.",
    keyEquations: [
      "En ∝ n² / L²  (1D Quantum Well)",
      "T(E) ≈ exp(-2 · κ · b)  [WKB Tunneling]",
    ],
    concepts: [
      "Narrowing well width L raises the ground-state energy E1 rapidly (1/L² scaling).",
      "Tunneling probability decays exponentially with barrier width b.",
    ],
    labTip: "Shrink Well Width below 4 nm or Barrier Width below 1.2 nm to observe confinement and tunneling.",
    quiz: {
      question: "If quantum well width L is halved, how does ground-state energy E1 change?",
      options: ["It halves", "It doubles", "It increases by 4x"],
      correctIndex: 2,
      explanation: "Because En ∝ 1/L², halving L increases E1 by a factor of 4.",
    },
  },
  {
    labId: "ic-testing",
    code: "LAB-20",
    title: "Wafer Probing, Yield & Reliability",
    category: "Semiconductor & Microelectronics",
    summary:
      "Post-fab testing screens dies via IDDQ leakage and speed binning, while burn-in and Black's equation predict long-term electromigration lifetime.",
    keyEquations: [
      "Yield ≈ exp(-D0 · A)",
      "MTTF ∝ J^(-n) · exp(Ea / (kB · T))  [Black's Law]",
    ],
    concepts: [
      "Higher defect density D0 or larger die area A exponentially lowers wafer yield.",
      "High current density J and elevated temperature accelerate copper/aluminium electromigration.",
    ],
    labTip: "Click individual 3D probed dies on the wafer chuck to inspect their IDDQ current and temperature.",
    quiz: {
      question: "According to Black's equation, what most strongly extends electromigration MTTF?",
      options: [
        "Lowering current density J and operating temperature T",
        "Increasing operating temperature T",
        "Increasing defect density D0",
      ],
      correctIndex: 0,
      explanation: "Lower current density and cooler operating temperatures dramatically slow metal atom migration.",
    },
  },
];
