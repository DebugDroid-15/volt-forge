import { Mission } from "@/types/progression";

export const MISSIONS: Mission[] = [
  // LAB 1: SILICON FOUNDRY (3 complete missions)
  {
    id: "fab-m1-oxide",
    labId: "silicon-foundry",
    order: 1,
    title: "Mission 1.1: Gate Oxide Growth",
    brief:
      "Clean a bare P-type silicon wafer and grow a thermal SiO2 dielectric layer at least 25 nm thick without incurring a contamination yield penalty.",
    xpReward: 120,
    creditReward: 80,
    objectives: [
      {
        id: "obj-clean",
        description: "Perform RCA Wafer Clean before oxidation",
        hint: "Click 'Wafer Clean' first so native contaminants do not reduce yield.",
      },
      {
        id: "obj-ox",
        description: "Grow at least 25 nm of thermal SiO2",
        hint: "Set Temperature >= 950 C and Duration >= 20 min, then click 'Thermal Oxidation'.",
      },
    ],
  },
  {
    id: "fab-m2-litho",
    labId: "silicon-foundry",
    order: 2,
    title: "Mission 1.2: Polysilicon Gate Patterning",
    brief:
      "Deposit polysilicon over your oxide, coat photoresist, expose the 'gate-center' mask with zero misalignment, and etch the gate stack.",
    xpReward: 160,
    creditReward: 100,
    objectives: [
      {
        id: "obj-poly",
        description: "Form a SiO2 + Polysilicon gate stack",
        hint: "Run 'Deposit Polysilicon' after Thermal Oxidation.",
      },
      {
        id: "obj-etch",
        description: "Pattern & etch using 'gate-center' mask",
        hint: "Coat Photoresist -> select 'gate-center' mask -> Photolithography -> Etch.",
      },
    ],
  },
  {
    id: "fab-m3-cmos-implant",
    labId: "silicon-foundry",
    order: 3,
    title: "Mission 1.3: Source/Drain Doping & Metallization",
    brief:
      "Implant N+ source/drain regions around the gate stack and sputter Al/Cu metallization contacts to complete a functional transistor wafer.",
    xpReward: 200,
    creditReward: 140,
    objectives: [
      {
        id: "obj-dope",
        description: "Implant Source/Drain dopants",
        hint: "Select N-type dopant and click 'Ion Implantation' after patterning the gate.",
      },
      {
        id: "obj-metal",
        description: "Deposit Al/Cu Metallization contacts",
        hint: "Run 'Metallization' to wire the source, gate, and drain terminals.",
      },
    ],
  },

  // LAB 2: SEMICONDUCTOR DEVICE LAB (3 complete missions)
  {
    id: "dev-m1-cutoff-to-sat",
    labId: "device-physics",
    order: 1,
    title: "Mission 2.1: Channel Inversion & Saturation",
    brief:
      "Configure an NMOS transistor, sweep VGS above threshold to form an inversion channel, and push VDS into the SATURATION regime (ID >= 2.0 mA).",
    xpReward: 130,
    creditReward: 90,
    objectives: [
      {
        id: "obj-sat",
        description: "Enter SATURATION operating region in NMOS mode",
        hint: "Set VGS > Vth (e.g. 3.0 V) and VDS >= VGS - Vth (e.g. 3.5 V).",
      },
      {
        id: "obj-id",
        description: "Achieve Drain Current ID >= 2.0 mA",
        hint: "Increase VGS or W/L ratio (Width um) until ID reaches 2.0 mA.",
      },
    ],
  },
  {
    id: "dev-m2-linear-triode",
    labId: "device-physics",
    order: 2,
    title: "Mission 2.2: Linear (Triode) Switch Regime",
    brief:
      "Bias the NMOS in the LINEAR regime where the transistor behaves like a voltage-controlled resistor (VGS > Vth and 0.2 V <= VDS < VGS - Vth).",
    xpReward: 150,
    creditReward: 100,
    objectives: [
      {
        id: "obj-lin",
        description: "Operate in LINEAR region with VDS >= 0.3 V",
        hint: "Set VGS = 3.5 V and VDS = 0.8 V so VDS < Vov.",
      },
    ],
  },
  {
    id: "dev-m3-pmos-scaling",
    labId: "device-physics",
    order: 3,
    title: "Mission 2.3: PMOS & Gate Oxide Scaling",
    brief:
      "Switch to PMOS, reduce gate oxide thickness below 6 nm to boost oxide capacitance Cox, and verify saturation conduction.",
    xpReward: 190,
    creditReward: 130,
    objectives: [
      {
        id: "obj-pmos",
        description: "Select PMOS and set Oxide Thickness <= 6 nm",
        hint: "Switch transistor type to PMOS and slide Oxide Thickness to 4-6 nm.",
      },
      {
        id: "obj-pmos-sat",
        description: "Drive PMOS into SATURATION with negative VGS",
        hint: "Set VGS to -3.0 V and VDS to 3.5 V.",
      },
    ],
  },

  // LAB 3: DIGITAL LOGIC FOUNDRY (3 complete missions)
  {
    id: "dig-m1-nand-verify",
    labId: "digital-logic",
    order: 1,
    title: "Mission 3.1: Universal Gate Verification",
    brief:
      "Construct or load a 2-input NAND circuit, drive both inputs HIGH (1, 1), and verify the output drops LOW (0) while inspecting the truth table.",
    xpReward: 120,
    creditReward: 80,
    objectives: [
      {
        id: "obj-nand",
        description: "Have a NAND gate wired to an OUTPUT indicator",
        hint: "The default workspace starts with a NAND gate, or click 'Reset NAND'.",
      },
      {
        id: "obj-nand-11",
        description: "Set both inputs HIGH and observe OUTPUT = 0",
        hint: "Click input nodes A and B to toggle both to 1.",
      },
    ],
  },
  {
    id: "dig-m2-half-adder",
    labId: "digital-logic",
    order: 2,
    title: "Mission 3.2: Binary Half Adder",
    brief:
      "Build or load a Half Adder (XOR for SUM, AND for CARRY) and demonstrate binary addition 1 + 1 = 10 (SUM=0, CARRY=1).",
    xpReward: 170,
    creditReward: 120,
    objectives: [
      {
        id: "obj-ha-struct",
        description: "Circuit contains XOR and AND gates with 2+ outputs",
        hint: "Use the 'Half Adder' preset or wire XOR + AND from inputs A and B.",
      },
      {
        id: "obj-ha-11",
        description: "Demonstrate 1 + 1 (SUM = 0, CARRY = 1)",
        hint: "Toggle both A and B to 1 and verify SUM=0, CARRY=1.",
      },
    ],
  },
  {
    id: "dig-m3-mux",
    labId: "digital-logic",
    order: 3,
    title: "Mission 3.3: 2:1 Multiplexer Routing",
    brief:
      "Configure a 2:1 Multiplexer circuit and switch the SEL line HIGH so input D1 routes directly to output Y.",
    xpReward: 180,
    creditReward: 120,
    objectives: [
      {
        id: "obj-mux",
        description: "Use a MUX2 block routed to an OUTPUT node",
        hint: "Load the '2:1 MUX' preset or add a MUX2 gate from the palette.",
      },
      {
        id: "obj-mux-sel",
        description: "Set SEL = 1, D1 = 1, D0 = 0 so Y = 1",
        hint: "Toggle D0=0, D1=1, and SEL=1.",
      },
    ],
  },

  // LAB 4-8 MISSIONS
  {
    id: "vlsi-m1-synth",
    labId: "vlsi-studio",
    order: 1,
    title: "Mission 4.1: Clean Timing Closure",
    brief: "Synthesize a Verilog design at 28 nm or smaller with zero timing violations.",
    xpReward: 180,
    creditReward: 120,
    objectives: [
      {
        id: "obj-vlsi-node",
        description: "Target 28 nm or 7 nm process node with 0 timing warnings",
        hint: "Select 28nm or 7nm and keep Target Clock <= Fmax.",
      },
    ],
  },
  {
    id: "analog-m1-resonance",
    labId: "analog-circuit",
    order: 1,
    title: "Mission 5.1: RLC Bandpass Resonance",
    brief: "Tune a series RLC circuit so the signal frequency matches resonance (|gain| > -1 dB).",
    xpReward: 150,
    creditReward: 100,
    objectives: [
      {
        id: "obj-rlc",
        description: "Select RLC_SERIES and achieve gain >= -1 dB",
        hint: "Adjust Signal Frequency toward the displayed Resonant Frequency f0.",
      },
    ],
  },
  {
    id: "sig-m1-nyquist",
    labId: "signals-systems",
    order: 1,
    title: "Mission 6.1: Nyquist Anti-Aliasing",
    brief: "Eliminate aliasing in Sampling mode by raising fs above 2 * f_signal.",
    xpReward: 150,
    creditReward: 100,
    objectives: [
      {
        id: "obj-nyq",
        description: "Run SAMPLING mode with zero aliasing",
        hint: "Set Sampling Freq (fs) >= 2x Signal Freq.",
      },
    ],
  },
  {
    id: "mem-m1-dram-refresh",
    labId: "memory-architecture",
    order: 1,
    title: "Mission 7.1: DRAM Refresh Cycle",
    brief: "Simulate DRAM charge decay and trigger a Refresh Cycle to restore sense margin.",
    xpReward: 150,
    creditReward: 100,
    objectives: [
      {
        id: "obj-dram",
        description: "Switch to DRAM_1T1C and execute a Refresh All operation",
        hint: "Select 1T1C DRAM, click 'Simulate Leakage', then click 'Refresh Array'.",
      },
    ],
  },
  {
    id: "chip-m1-soc",
    labId: "chip-architect",
    order: 1,
    title: "Mission 8.1: Balanced SoC Tape-Out",
    brief: "Assemble a complete SoC with Compute, Memory, I/O, and PLL achieving Score >= 85.",
    xpReward: 250,
    creditReward: 200,
    objectives: [
      {
        id: "obj-soc",
        description: "Reach Architecture Score >= 85 with Compute, Memory, and I/O blocks",
        hint: "Place at least one CPU/NPU, one Cache/SRAM, one MemCtrl/SerDes, and a PLL.",
      },
    ],
  },

  // LAB 09: RF & MICROWAVE ENGINEERING (3 missions)
  {
    id: "rf-m1-match",
    labId: "rf-microwave",
    order: 1,
    title: "Mission 9.1: 50-Ohm Impedance Match",
    brief: "Match the load impedance to Z0 = 50 Ohm so VSWR <= 1.25 and Return Loss S11 <= -18 dB.",
    xpReward: 150,
    creditReward: 110,
    objectives: [
      {
        id: "obj-rf-vswr",
        description: "Achieve VSWR <= 1.25 on the transmission line",
        hint: "Set Z0 = 50 Ohm and tune Load Resistance RL near 50 Ohm (with low reactance).",
      },
    ],
  },
  {
    id: "rf-m2-qwave",
    labId: "rf-microwave",
    order: 2,
    title: "Mission 9.2: Quarter-Wave Transformer",
    brief: "Enable the quarter-wave matching section for a 100-Ohm load to suppress reflections.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-rf-qwave",
        description: "Enable Quarter-Wave Match with Return Loss <= -20 dB",
        hint: "Toggle 'Quarter-Wave Transformer' ON and set Frequency near 2.4 GHz.",
      },
    ],
  },
  {
    id: "rf-m3-cavity",
    labId: "rf-microwave",
    order: 3,
    title: "Mission 9.3: Microwave Resonator Peak",
    brief: "Tune the microwave frequency to the waveguide cavity resonance (S21 >= -1.5 dB).",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-rf-s21",
        description: "Achieve S21 transmission >= -1.5 dB",
        hint: "Sweep Frequency to match the cavity resonant frequency (2.4 GHz).",
      },
    ],
  },

  // LAB 10: ANTENNA ENGINEERING (3 missions)
  {
    id: "ant-m1-dipole",
    labId: "antenna-engineering",
    order: 1,
    title: "Mission 10.1: Half-Wave Dipole Resonance",
    brief: "Tune a Dipole antenna at 2.4 GHz so S11 <= -15 dB and observe its toroidal radiation pattern.",
    xpReward: 150,
    creditReward: 110,
    objectives: [
      {
        id: "obj-ant-dip",
        description: "Select DIPOLE with S11 <= -15 dB",
        hint: "Select DIPOLE and set length factor near 0.50 lambda.",
      },
    ],
  },
  {
    id: "ant-m2-yagi",
    labId: "antenna-engineering",
    order: 2,
    title: "Mission 10.2: High-Gain Yagi-Uda Beam",
    brief: "Configure a Yagi-Uda directional array achieving Gain >= 9.0 dBi.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-ant-yagi",
        description: "Select YAGI_UDA and achieve Gain >= 9.0 dBi",
        hint: "Switch to YAGI_UDA and increase director elements to >= 4.",
      },
    ],
  },
  {
    id: "ant-m3-patch",
    labId: "antenna-engineering",
    order: 3,
    title: "Mission 10.3: Microstrip Patch Antenna",
    brief: "Configure a Microstrip Patch antenna with broadside gain >= 6.0 dBi.",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-ant-patch",
        description: "Select PATCH with Gain >= 6.0 dBi",
        hint: "Select PATCH and keep length factor near 0.50 lambda.",
      },
    ],
  },

  // LAB 11: DIGITAL COMMUNICATION SYSTEMS (3 missions)
  {
    id: "comm-m1-qpsk",
    labId: "digital-comm",
    order: 1,
    title: "Mission 11.1: QPSK Constellation Lock",
    brief: "Transmit QPSK over an AWGN channel with Eb/N0 >= 10 dB and verify BER < 0.005.",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-comm-qpsk",
        description: "Select QPSK with Eb/N0 >= 10 dB and BER < 0.005",
        hint: "Choose QPSK and raise Eb/N0 slider to 10 dB or higher.",
      },
    ],
  },
  {
    id: "comm-m2-16qam",
    labId: "digital-comm",
    order: 2,
    title: "Mission 11.2: High-Throughput 16-QAM",
    brief: "Switch to 16-QAM (4 bits/symbol) and achieve clean constellation separation (Eb/N0 >= 14 dB).",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-comm-qam",
        description: "Select QAM16 with Eb/N0 >= 14 dB",
        hint: "Select QAM16 and increase Eb/N0 to >= 14 dB.",
      },
    ],
  },
  {
    id: "comm-m3-fsk",
    labId: "digital-comm",
    order: 3,
    title: "Mission 11.3: FSK Channel Robustness",
    brief: "Test BFSK modulation under moderate noise (Eb/N0 <= 8 dB) and observe symbol error rate.",
    xpReward: 170,
    creditReward: 120,
    objectives: [
      {
        id: "obj-comm-fsk",
        description: "Select FSK with Eb/N0 between 4 dB and 8 dB",
        hint: "Switch modulation to FSK and set Eb/N0 to 6 dB.",
      },
    ],
  },

  // LAB 12: ELECTROMAGNETICS (3 missions)
  {
    id: "em-m1-coulomb",
    labId: "electromagnetics",
    order: 1,
    title: "Mission 12.1: Electric Field & Gauss Flux",
    brief: "Set a positive test charge >= 6 nC in ELECTROSTATICS mode to map radial E-field intensity.",
    xpReward: 140,
    creditReward: 100,
    objectives: [
      {
        id: "obj-em-charge",
        description: "Set Charge Q >= 6 nC in ELECTROSTATICS mode",
        hint: "Select ELECTROSTATICS and raise Charge Q to >= 6 nC.",
      },
    ],
  },
  {
    id: "em-m2-faraday",
    labId: "electromagnetics",
    order: 2,
    title: "Mission 12.2: Faraday's Law Induction",
    brief: "Increase coil turns and flux rate in FARADAY mode to induce >= 2.0 V peak EMF.",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-em-emf",
        description: "Induce Peak EMF >= 2.0 V in FARADAY mode",
        hint: "Select FARADAY and increase Coil Turns N or Magnetic Field B.",
      },
    ],
  },
  {
    id: "em-m3-wave",
    labId: "electromagnetics",
    order: 3,
    title: "Mission 12.3: Orthogonal TEM Wave",
    brief: "Inspect Maxwell's transverse E x H wave in WAVE_PROPAGATION mode at frequency >= 2.0 GHz.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-em-wave",
        description: "Run WAVE_PROPAGATION at Frequency >= 2.0 GHz",
        hint: "Select WAVE_PROPAGATION and set Frequency >= 2.0 GHz.",
      },
    ],
  },

  // LAB 13: POWER ELECTRONICS (3 missions)
  {
    id: "pwr-m1-buck",
    labId: "power-electronics",
    order: 1,
    title: "Mission 13.1: Buck Step-Down Regulation",
    brief: "Configure a Buck converter (Vin = 24 V) to regulate Vout near 12 V with efficiency >= 90%.",
    xpReward: 150,
    creditReward: 110,
    objectives: [
      {
        id: "obj-pwr-buck",
        description: "BUCK topology with 11V <= Vout <= 13V and Efficiency >= 90%",
        hint: "Set Duty Cycle D = 0.50 on BUCK topology.",
      },
    ],
  },
  {
    id: "pwr-m2-boost",
    labId: "power-electronics",
    order: 2,
    title: "Mission 13.2: Boost Step-Up Conversion",
    brief: "Switch to BOOST topology and step up output voltage above 40 V.",
    xpReward: 170,
    creditReward: 130,
    objectives: [
      {
        id: "obj-pwr-boost",
        description: "BOOST topology achieving Vout >= 40 V",
        hint: "Select BOOST and raise Duty Cycle D >= 0.45.",
      },
    ],
  },
  {
    id: "pwr-m3-ripple",
    labId: "power-electronics",
    order: 3,
    title: "Mission 13.3: Low-Ripple High-Frequency Switching",
    brief: "Reduce inductor current ripple below 0.6 A by increasing switching frequency or inductance.",
    xpReward: 180,
    creditReward: 140,
    objectives: [
      {
        id: "obj-pwr-rip",
        description: "Achieve Inductor Ripple <= 0.6 A",
        hint: "Increase Switching Frequency >= 100 kHz or Inductance >= 200 uH.",
      },
    ],
  },

  // LAB 14: CONTROL SYSTEMS (3 missions)
  {
    id: "ctrl-m1-pid",
    labId: "control-systems",
    order: 1,
    title: "Mission 14.1: Fast Damped Step Response",
    brief: "Tune Kp, Ki, Kd so overshoot is <= 12% and steady-state error <= 0.05.",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-ctrl-os",
        description: "Overshoot <= 12% and Steady-State Error <= 0.05",
        hint: "Increase Kd to add damping while keeping Kp and Ki balanced.",
      },
    ],
  },
  {
    id: "ctrl-m2-zero-err",
    labId: "control-systems",
    order: 2,
    title: "Mission 14.2: Integral Error Elimination",
    brief: "Use integral action (Ki > 0.5) to eliminate steady-state error below 0.02.",
    xpReward: 170,
    creditReward: 130,
    objectives: [
      {
        id: "obj-ctrl-sse",
        description: "Enable Ki >= 0.5 and reach Steady-State Error <= 0.02",
        hint: "Set Ki between 0.8 and 2.5 with sufficient Kd stability.",
      },
    ],
  },
  {
    id: "ctrl-m3-margin",
    labId: "control-systems",
    order: 3,
    title: "Mission 14.3: Robust Phase Margin",
    brief: "Achieve a closed-loop Phase Margin >= 45 degrees for robust stability.",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-ctrl-pm",
        description: "Achieve Phase Margin >= 45 deg",
        hint: "Lower Kp slightly or raise Kd to increase phase margin.",
      },
    ],
  },

  // LAB 15: MEMS ENGINEERING (3 missions)
  {
    id: "mems-m1-cantilever",
    labId: "mems-engineering",
    order: 1,
    title: "Mission 15.1: Resonant Microcantilever",
    brief: "Size a silicon microcantilever to achieve resonant frequency f0 >= 40 kHz.",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-mems-freq",
        description: "Achieve Resonant Frequency f0 >= 40 kHz",
        hint: "Reduce cantilever length or increase thickness.",
      },
    ],
  },
  {
    id: "mems-m2-accel",
    labId: "mems-engineering",
    order: 2,
    title: "Mission 15.2: Capacitive Accelerometer",
    brief: "Apply >= 5 g acceleration in ACCELEROMETER mode and measure capacitance shift >= 15 fF.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-mems-cap",
        description: "ACCELEROMETER mode with Delta-C >= 15 fF",
        hint: "Switch to ACCELEROMETER and raise Acceleration >= 5 g.",
      },
    ],
  },
  {
    id: "mems-m3-pullin",
    labId: "mems-engineering",
    order: 3,
    title: "Mission 15.3: Electrostatic Actuation",
    brief: "Actuate the MEMS beam with >= 10 V bias without triggering pull-in collapse.",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-mems-bias",
        description: "Drive Bias Voltage >= 10 V with Pull-In Safe status",
        hint: "Set Bias Voltage to 10–15 V and keep gap >= 2.0 um.",
      },
    ],
  },

  // LAB 16: PHOTONICS & OPTOELECTRONICS (3 missions)
  {
    id: "pho-m1-led",
    labId: "photonics-opto",
    order: 1,
    title: "Mission 16.1: Cyan/Blue Bandgap Emission",
    brief: "Tune the semiconductor bandgap Eg >= 2.5 eV in LED mode to emit blue/cyan photons (< 500 nm).",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-pho-blue",
        description: "Emit wavelength <= 500 nm in LED mode",
        hint: "Set Bandgap Eg >= 2.5 eV.",
      },
    ],
  },
  {
    id: "pho-m2-laser",
    labId: "photonics-opto",
    order: 2,
    title: "Mission 16.2: Laser Diode Lasing Threshold",
    brief: "Drive the Laser Diode above threshold current (I >= 25 mA) to achieve >= 8 mW optical output.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-pho-laser",
        description: "LASER_DIODE mode with Optical Power >= 8 mW",
        hint: "Select LASER_DIODE and raise Drive Current >= 30 mA.",
      },
    ],
  },
  {
    id: "pho-m3-waveguide",
    labId: "photonics-opto",
    order: 3,
    title: "Mission 16.3: High-Confinement Waveguide",
    brief: "Configure an optical waveguide with Numerical Aperture NA >= 0.45.",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-pho-na",
        description: "Achieve Waveguide Numerical Aperture >= 0.45",
        hint: "Select WAVEGUIDE and increase Core Index n1 >= 1.55.",
      },
    ],
  },

  // LAB 17: PCB & ELECTRONIC PACKAGING (3 missions)
  {
    id: "pcb-m1-50ohm",
    labId: "pcb-packaging",
    order: 1,
    title: "Mission 17.1: 50-Ohm Microstrip Trace",
    brief: "Tune trace width and dielectric height so microstrip impedance Z0 is between 47 and 53 Ohm.",
    xpReward: 150,
    creditReward: 110,
    objectives: [
      {
        id: "obj-pcb-z0",
        description: "Achieve Microstrip Z0 in [47, 53] Ohm",
        hint: "Adjust Trace Width and Dielectric Height (e.g. w=0.30 mm, h=0.18 mm).",
      },
    ],
  },
  {
    id: "pcb-m2-multilayer",
    labId: "pcb-packaging",
    order: 2,
    title: "Mission 17.2: 6-Layer High-Density Stackup",
    brief: "Upgrade the board to 6 layers with >= 4 thermal vias to reduce package temperature.",
    xpReward: 170,
    creditReward: 130,
    objectives: [
      {
        id: "obj-pcb-layers",
        description: "Set 6 Layers and Thermal Vias >= 4",
        hint: "Select 6 Layers and slide Thermal Vias >= 4.",
      },
    ],
  },
  {
    id: "pcb-m3-thermal",
    labId: "pcb-packaging",
    order: 3,
    title: "Mission 17.3: Thermal Reliability Check",
    brief: "Keep junction temperature <= 75 C while dissipating >= 2.5 W.",
    xpReward: 190,
    creditReward: 140,
    objectives: [
      {
        id: "obj-pcb-temp",
        description: "Power >= 2.5 W with Junction Temp <= 75 C",
        hint: "Set Power = 2.5 W and increase Thermal Vias >= 8.",
      },
    ],
  },

  // LAB 18: DIGITAL SIGNAL PROCESSING (3 missions)
  {
    id: "dsp-m1-fir",
    labId: "dsp-lab",
    order: 1,
    title: "Mission 18.1: Windowed FIR Low-Pass",
    brief: "Apply a Hamming-windowed FIR filter (>= 11 taps) to attenuate high-frequency interference.",
    xpReward: 160,
    creditReward: 120,
    objectives: [
      {
        id: "obj-dsp-fir",
        description: "Select FIR_HAMMING with Tap Count >= 11",
        hint: "Select FIR_HAMMING and set Filter Taps >= 11.",
      },
    ],
  },
  {
    id: "dsp-m2-quant",
    labId: "dsp-lab",
    order: 2,
    title: "Mission 18.2: High-Resolution ADC Quantization",
    brief: "Increase ADC quantization bit depth >= 10 bits to push SQNR above 60 dB.",
    xpReward: 170,
    creditReward: 130,
    objectives: [
      {
        id: "obj-dsp-sqnr",
        description: "Achieve SQNR >= 60 dB",
        hint: "Raise Quantization Bits slider to 10 or 12 bits.",
      },
    ],
  },
  {
    id: "dsp-m3-iir",
    labId: "dsp-lab",
    order: 3,
    title: "Mission 18.3: Recursive IIR Smoothing",
    brief: "Switch to IIR_EXPONENTIAL mode and tune cutoff below 0.25 normalized frequency.",
    xpReward: 180,
    creditReward: 130,
    objectives: [
      {
        id: "obj-dsp-iir",
        description: "Run IIR_EXPONENTIAL with Cutoff <= 0.25",
        hint: "Select IIR_EXPONENTIAL and lower Cutoff Frequency <= 0.25.",
      },
    ],
  },

  // LAB 19: QUANTUM ELECTRONICS (3 missions)
  {
    id: "qnt-m1-well",
    labId: "quantum-electronics",
    order: 1,
    title: "Mission 19.1: Quantum Confinement Scaling",
    brief: "Shrink the quantum well width below 4.0 nm to raise ground-state energy E1 >= 0.15 eV.",
    xpReward: 180,
    creditReward: 140,
    objectives: [
      {
        id: "obj-qnt-well",
        description: "Well Width <= 4.0 nm and Ground State E1 >= 0.15 eV",
        hint: "Slide Well Width down to 2.5–3.5 nm.",
      },
    ],
  },
  {
    id: "qnt-m2-tunnel",
    labId: "quantum-electronics",
    order: 2,
    title: "Mission 19.2: Barrier Quantum Tunneling",
    brief: "Achieve measurable tunneling transmission (T >= 10%) through a thin potential barrier.",
    xpReward: 200,
    creditReward: 150,
    objectives: [
      {
        id: "obj-qnt-tun",
        description: "Achieve Tunneling Probability T >= 10%",
        hint: "Reduce Barrier Width <= 1.2 nm or raise Electron Energy closer to Barrier Height.",
      },
    ],
  },
  {
    id: "qnt-m3-dos",
    labId: "quantum-electronics",
    order: 3,
    title: "Mission 19.3: 2D Quantum Well Density of States",
    brief: "Inspect the staircase 2D Density of States with >= 3 bound subbands.",
    xpReward: 210,
    creditReward: 160,
    objectives: [
      {
        id: "obj-qnt-sub",
        description: "Configure Well Width >= 6.0 nm and Barrier >= 1.2 eV",
        hint: "Widen the well to 6–8 nm with Barrier Height >= 1.2 eV.",
      },
    ],
  },

  // LAB 20: IC TESTING & RELIABILITY (3 missions)
  {
    id: "tst-m1-yield",
    labId: "ic-testing",
    order: 1,
    title: "Mission 20.1: Wafer Probe Yield Audit",
    brief: "Run wafer probing with defect density <= 0.15 /cm² to achieve Die Yield >= 80%.",
    xpReward: 180,
    creditReward: 140,
    objectives: [
      {
        id: "obj-tst-yield",
        description: "Achieve Wafer Die Yield >= 80%",
        hint: "Lower Defect Density <= 0.15 /cm².",
      },
    ],
  },
  {
    id: "tst-m2-em",
    labId: "ic-testing",
    order: 2,
    title: "Mission 20.2: Electromigration Lifetime",
    brief: "Keep interconnect current density low enough to achieve MTTF >= 100,000 hours.",
    xpReward: 200,
    creditReward: 150,
    objectives: [
      {
        id: "obj-tst-mttf",
        description: "Achieve Electromigration MTTF >= 100,000 hrs",
        hint: "Keep Current Density J <= 0.8 MA/cm² and Operating Temp <= 360 K.",
      },
    ],
  },
  {
    id: "tst-m3-burnin",
    labId: "ic-testing",
    order: 3,
    title: "Mission 20.3: Burn-In Thermal Screening",
    brief: "Execute a Burn-In Stress Test to screen infant-mortality defects and verify active bins.",
    xpReward: 220,
    creditReward: 160,
    objectives: [
      {
        id: "obj-tst-burn",
        description: "Run Burn-In Stress Screen on the wafer",
        hint: "Click 'Run Burn-In Screen' in the IC Testing controls.",
      },
    ],
  },
];
