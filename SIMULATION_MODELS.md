# VOLT FORGE — Educational Simulation Models

> **Scientific Transparency Notice:** All simulation engines in VOLT FORGE use **simplified, deterministic educational models** designed to build engineering intuition. They are **not** industrial TCAD, BSIM4, or SPICE signoff tools.

## 1. Silicon Foundry (`siliconFoundry.ts`)
- **Thermal Oxidation:** Deal-Grove-inspired square-root time growth scaled by an Arrhenius-like temperature factor: $t_{ox} \propto \sqrt{t} \cdot \exp((T - 800)/140)$ (clamped for visual clarity).
- **Photolithography & Etching:** 16-column discrete wafer profile. Positive photoresist dissolves where exposed; anisotropic RIE preserves vertical sidewalls while isotropic wet etch models edge undercut.
- **Ion Implantation:** Educational junction depth $X_j$ scales linearly with implant energy (keV) and furnace temperature; sheet resistance $R_s$ decreases inversely.

## 2. Semiconductor Device Lab (`devicePhysics.ts`)
- **MOSFET:** Level-1 Shichman-Hodges Square-Law model with temperature- and $t_{ox}$-adjusted threshold voltage $V_{th}$, oxide capacitance $C_{ox} = \varepsilon_{ox}/t_{ox}$, and channel-length modulation $\lambda$. Distinguishes `CUTOFF`, `LINEAR`, and `SATURATION` regions.
- **PN Junction Diode:** Shockley exponential equation $I = I_s (e^{V / n V_T} - 1)$ with thermal voltage $V_T = kT/q$, series resistance $R_s$ limiting, and an educational reverse breakdown knee.

## 3. Digital Logic Foundry (`digitalLogic.ts`)
- **Evaluation:** Directed-graph iterative Boolean propagation (up to `nodes.length + 2` passes) with cycle detection and automatic truth-table enumeration (up to 4 inputs).

## 4. VLSI Design Studio (`vlsiStudio.ts`)
- **Synthesis & STA:** Heuristic Verilog parser extracting ports, wires, combinational operators, and `always @(posedge clk)` flip-flops. Estimates area, wirelength, critical path delay, $F_{max}$, and dynamic power scaled by process node (180nm–7nm).

## 5. Analog Circuit Lab (`analogCircuit.ts`)
- **AC Phasor Analysis:** Closed-form steady-state transfer functions for RC Low-Pass, RC High-Pass, Series RLC ($f_0 = \frac{1}{2\pi\sqrt{LC}}$, $\zeta$, $Q$), and single-pole Inverting Op-Amp.

## 6. Signals & Systems (`signalsSystems.ts`)
- **Spectrum & Sampling:** 64-point real-valued Discrete Fourier Transform (DFT), Nyquist criterion check ($f_s \ge 2 f_{signal}$), folded alias frequency calculation, AM/FM modulation, and causal/symmetric moving-average denoising.

## 7. Memory Architecture (`memoryArchitecture.ts`)
- **Bit-Cells:** Compares 6T SRAM (`146 F^2`, static latch, fast access) vs 1T1C DRAM (`6 F^2`, capacitive storage, charge leakage & refresh requirement).

## 8. Chip Architect (`chipArchitect.ts`)
- **SoC PPA:** Aggregates die area ($\text{mm}^2$), node-scaled power ($\text{mW}$), peak throughput (GOPS), and thermal power density ($\text{W/mm}^2$) across 28nm–5nm nodes.

## 9. RF & Microwave (`rfMicrowave.ts`)
- **Transmission Lines & Cavities:** Lossless $\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$, VSWR, return loss $S_{11}$, quarter-wave transformer impedance inversion, and Lorentzian cavity $S_{21}$.

## 10. Antenna Engineering (`antennaEngineering.ts`)
- **Far-Field Patterns:** Analytical dipole/monopole $\sin\theta$, directional Yagi-Uda array factor, and microstrip patch broadside approximations.

## 11. Digital Communications (`digitalComm.ts`)
- **AWGN & BER:** Deterministic Box-Muller AWGN scatter around M-ary constellations and `erfc`-based theoretical bit-error-rate curves.

## 12. Electromagnetics (`electromagnetics.ts`)
- **Fields & Waves:** Coulomb radial $E$-field, Gauss flux, Faraday EMF $-N d\Phi_B/dt$, and lossless TEM plane-wave $E(z), H(z)$.

## 13. Power Electronics (`powerElectronics.ts`)
- **CCM Converters:** Steady-state Buck, Boost, Buck-Boost, and Inverter relations with MOSFET $R_{DS(on)}$ conduction and switching loss estimates.

## 14. Control Systems (`controlSystems.ts`)
- **Closed-Loop PID:** Discrete-time 2nd-order plant integration with overshoot, settling time, steady-state error, and phase margin estimates.

## 15. MEMS Engineering (`memsEngineering.ts`)
- **Microcantilevers:** Euler-Bernoulli first-mode resonant frequency, electrostatic pull-in voltage, and parallel-plate capacitive $\Delta C$.

## 16. Photonics & Optoelectronics (`photonicsOpto.ts`)
- **Bandgap & Waveguides:** $\lambda = 1240/E_g$, laser diode threshold $L$-$I$ curve, and Snell numerical aperture $\text{NA} = \sqrt{n_1^2 - n_2^2}$.

## 17. PCB & Electronic Packaging (`pcbPackaging.ts`)
- **Microstrip & Thermal:** IPC-2141-inspired characteristic impedance $Z_0$ and lumped thermal resistance $R_{th}$ with thermal-via reduction.

## 18. Digital Signal Processing (`dspLab.ts`)
- **FIR / IIR & Quantization:** Direct discrete convolution, Hamming-windowed sinc FIR, 1st-order IIR, and $\text{SQNR} = 6.02N + 1.76$ dB.

## 19. Quantum Electronics (`quantumElectronics.ts`)
- **Wells & Tunneling:** Square-well eigenvalues $E_n \propto n^2/L^2$, WKB barrier transmission $T(E)$, and staircase 2D density of states.

## 20. IC Testing & Reliability (`icTesting.ts`)
- **Yield & Electromigration:** Poisson yield $Y = e^{-D_0 A}$ and Black's equation electromigration MTTF.

