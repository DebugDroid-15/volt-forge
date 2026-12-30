import { EquationVariable } from "@/types/learning";
import { LabId } from "@/types/progression";

export interface FormulaRecord {
  equationId: string;
  topic: string;
  latex: string;
  primaryCourse: LabId;
  primaryChapter: number;
  variables: EquationVariable[];
  assumptions: string;
  downstreamUses: string[];
}

export const FORMULA_REGISTRY: Record<string, FormulaRecord> = {
  "FAB-CRYSTAL-001": {
    equationId: "FAB-CRYSTAL-001",
    topic: "Diamond-Cubic Silicon Volumetric Atomic Density",
    latex: "N_{Si} = \\frac{8}{a^3}",
    primaryCourse: "silicon-foundry",
    primaryChapter: 2,
    variables: [
      { symbol: "N_Si", meaning: "Atoms per unit volume", unit: "m⁻³ (or cm⁻³)" },
      { symbol: "a", meaning: "Silicon lattice constant (0.5431 nm)", unit: "m" },
    ],
    assumptions: "Defect-free monocrystalline diamond-cubic silicon at 300 K.",
    downstreamUses: ["LAB-02 doping fractions", "LAB-15 MEMS crystal elasticity"],
  },
  "FAB-OX-001": {
    equationId: "FAB-OX-001",
    topic: "Deal-Grove Thermal Oxidation Quadratic Equation",
    latex: "x_o^2 + A x_o = B (t + \\tau)",
    primaryCourse: "silicon-foundry",
    primaryChapter: 4,
    variables: [
      { symbol: "x_o", meaning: "Total SiO2 thickness", unit: "µm (or m)" },
      { symbol: "B", meaning: "Parabolic rate constant", unit: "µm²/h" },
      { symbol: "B/A", meaning: "Linear rate constant", unit: "µm/h" },
      { symbol: "t, τ", meaning: "Oxidation time and initial-oxide time offset", unit: "h" },
    ],
    assumptions: "One-dimensional planar silicon surface, steady oxidant supply; less accurate for ultra-thin dry oxides (< 20 nm).",
    downstreamUses: ["LAB-02 gate oxide Cox"],
  },
  "FAB-LITHO-001": {
    equationId: "FAB-LITHO-001",
    topic: "Rayleigh Photolithographic Resolution & Depth of Focus",
    latex: "R = k_1 \\frac{\\lambda}{\\text{NA}}, \\quad \\text{DOF} = k_2 \\frac{\\lambda}{\\text{NA}^2}",
    primaryCourse: "silicon-foundry",
    primaryChapter: 6,
    variables: [
      { symbol: "R", meaning: "Minimum resolvable half-pitch", unit: "m (or nm)" },
      { symbol: "λ", meaning: "Exposure illumination wavelength", unit: "m (or nm)" },
      { symbol: "NA", meaning: "Projection lens numerical aperture (n sin θ)", unit: "dimensionless" },
      { symbol: "k1, k2", meaning: "Process-dependent optical factors", unit: "dimensionless" },
    ],
    assumptions: "Diffraction-limited projection lithography.",
    downstreamUses: ["LAB-04 minimum gate length scaling"],
  },
  "FAB-ETCH-001": {
    equationId: "FAB-ETCH-001",
    topic: "Etch Selectivity & Anisotropy",
    latex: "S_{f/m} = \\frac{R_f}{R_m}, \\quad A_f = 1 - \\frac{R_L}{R_V}",
    primaryCourse: "silicon-foundry",
    primaryChapter: 7,
    variables: [
      { symbol: "S_f/m", meaning: "Selectivity of target film over mask", unit: "dimensionless" },
      { symbol: "R_f, R_m", meaning: "Vertical etch rates of film and mask", unit: "nm/min" },
      { symbol: "A_f", meaning: "Degree of anisotropy (1 = vertical, 0 = isotropic)", unit: "dimensionless" },
      { symbol: "R_L, R_V", meaning: "Lateral undercut rate and vertical etch rate", unit: "nm/min" },
    ],
    assumptions: "Uniform plasma or chemical flux without severe microloading.",
    downstreamUses: ["LAB-15 MEMS deep RIE"],
  },
  "FAB-IMP-001": {
    equationId: "FAB-IMP-001",
    topic: "Gaussian Ion Implantation Depth Profile",
    latex: "N(x) = \\frac{Q_0}{\\sqrt{2\\pi}\\,\\Delta R_p} \\exp\\left(-\\frac{(x - R_p)^2}{2\\,\\Delta R_p^2}\\right)",
    primaryCourse: "silicon-foundry",
    primaryChapter: 8,
    variables: [
      { symbol: "N(x)", meaning: "Dopant concentration at depth x", unit: "cm⁻³ (or m⁻³)" },
      { symbol: "Q_0", meaning: "Implanted areal dose", unit: "cm⁻²" },
      { symbol: "R_p, ΔR_p", meaning: "Projected range and longitudinal straggle", unit: "cm (or nm)" },
    ],
    assumptions: "Amorphous target approximation (ignores crystal channeling tails).",
    downstreamUses: ["LAB-02 junction doping concentration"],
  },
  "FAB-METAL-001": {
    equationId: "FAB-METAL-001",
    topic: "Interconnect Sheet & Line Resistance",
    latex: "R_{line} = \\rho \\frac{L}{W \\cdot t} = R_s \\frac{L}{W}",
    primaryCourse: "silicon-foundry",
    primaryChapter: 9,
    variables: [
      { symbol: "R_line", meaning: "Metal interconnect resistance", unit: "Ω" },
      { symbol: "ρ", meaning: "Bulk metal electrical resistivity", unit: "Ω·m" },
      { symbol: "R_s", meaning: "Sheet resistance (ρ/t)", unit: "Ω/□" },
      { symbol: "L, W, t", meaning: "Conductor length, width, and thickness", unit: "m" },
    ],
    assumptions: "Uniform rectangular cross-section; neglects surface/grain-boundary scattering below ~20 nm.",
    downstreamUses: ["LAB-04 RC wire delay", "LAB-08 IR drop"],
  },
  "SEMI-FERMI-001": {
    equationId: "SEMI-FERMI-001",
    topic: "Fermi-Dirac Electron Occupation Probability",
    latex: "f(E) = \\frac{1}{1 + \\exp\\left(\\frac{E - E_F}{k_B T}\\right)}",
    primaryCourse: "device-physics",
    primaryChapter: 2,
    variables: [
      { symbol: "f(E)", meaning: "Probability an energy state E is occupied", unit: "dimensionless" },
      { symbol: "E, E_F", meaning: "State energy and Fermi energy", unit: "J (or eV)" },
      { symbol: "k_B, T", meaning: "Boltzmann constant and absolute temperature", unit: "J/K, K" },
    ],
    assumptions: "Thermal equilibrium across the electron ensemble.",
    downstreamUses: ["LAB-16 quasi-Fermi levels", "LAB-19 quantum state occupancy"],
  },
  "SEMI-CARRIER-001": {
    equationId: "SEMI-CARRIER-001",
    topic: "Mass-Action Law & Non-Degenerate Carrier Concentrations",
    latex: "n p = n_i^2, \\quad n = n_i \\exp\\left(\\frac{E_F - E_i}{k_B T}\\right)",
    primaryCourse: "device-physics",
    primaryChapter: 4,
    variables: [
      { symbol: "n, p", meaning: "Electron and hole concentrations", unit: "m⁻³ (customary cm⁻³)" },
      { symbol: "n_i", meaning: "Intrinsic carrier concentration", unit: "m⁻³ (customary cm⁻³)" },
      { symbol: "E_F - E_i", meaning: "Fermi-level displacement from intrinsic level", unit: "eV" },
    ],
    assumptions: "Non-degenerate doping (|E_F - E_c,v| > 3 k_B T) in thermal equilibrium.",
    downstreamUses: ["LAB-02 PN built-in potential", "LAB-02 MOS threshold voltage"],
  },
  "SEMI-DRIFT-001": {
    equationId: "SEMI-DRIFT-001",
    topic: "Drift-Diffusion Current Density & Einstein Relation",
    latex: "J_n = q \\mu_n n \\mathcal{E} + q D_n \\frac{dn}{dx}, \\quad \\frac{D_n}{\\mu_n} = \\frac{k_B T}{q} = V_T",
    primaryCourse: "device-physics",
    primaryChapter: 5,
    variables: [
      { symbol: "J_n", meaning: "Electron current density", unit: "A/m² (customary A/cm²)" },
      { symbol: "μ_n, D_n", meaning: "Electron mobility and diffusivity", unit: "m²/(V·s), m²/s" },
      { symbol: "ℰ", meaning: "Electric field", unit: "V/m" },
      { symbol: "V_T", meaning: "Thermal voltage (~25.85 mV at 300 K)", unit: "V" },
    ],
    assumptions: "Low-field constant mobility, non-degenerate Maxwell-Boltzmann statistics.",
    downstreamUses: ["LAB-02 Shockley diode", "LAB-16 photodiode transport"],
  },
  "SEMI-PN-001": {
    equationId: "SEMI-PN-001",
    topic: "Abrupt PN Junction Built-In Potential & Depletion Width",
    latex: "V_{bi} = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right), \\quad W = \\sqrt{\\frac{2 \\varepsilon_s}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)(V_{bi} - V_A)}",
    primaryCourse: "device-physics",
    primaryChapter: 6,
    variables: [
      { symbol: "V_bi", meaning: "Built-in junction potential", unit: "V" },
      { symbol: "W", meaning: "Total depletion region width", unit: "m" },
      { symbol: "N_A, N_D", meaning: "Acceptor and donor doping concentrations", unit: "m⁻³ (customary cm⁻³)" },
      { symbol: "V_A", meaning: "Applied forward (+) or reverse (-) bias", unit: "V" },
    ],
    assumptions: "Step (abrupt) metallurgical junction and full depletion approximation.",
    downstreamUses: ["LAB-02 Diode", "LAB-16 PIN photodiode"],
  },
  "SEMI-DIODE-001": {
    equationId: "SEMI-DIODE-001",
    topic: "Shockley Ideal Diode Equation",
    latex: "I_D = I_S \\left(\\exp\\left(\\frac{V_D}{n V_T}\\right) - 1\\right)",
    primaryCourse: "device-physics",
    primaryChapter: 7,
    variables: [
      { symbol: "I_D, I_S", meaning: "Diode terminal and reverse saturation currents", unit: "A" },
      { symbol: "V_D", meaning: "Junction voltage", unit: "V" },
      { symbol: "n", meaning: "Ideality factor (1 to 2)", unit: "dimensionless" },
    ],
    assumptions: "Low-level injection across quasi-neutral regions; neglects high-current series resistance and breakdown.",
    downstreamUses: ["LAB-13 diode rectifiers", "LAB-16 LED forward bias"],
  },
  "SEMI-MOS-001": {
    equationId: "SEMI-MOS-001",
    topic: "Long-Channel MOSFET Square-Law Model",
    latex: "I_D = \\mu C_{ox} \\frac{W}{L} \\left[(V_{GS}-V_{th})V_{DS} - \\frac{1}{2}V_{DS}^2\\right]\\;(\\text{Linear}), \\quad I_D = \\frac{1}{2}\\mu C_{ox}\\frac{W}{L}(V_{GS}-V_{th})^2(1+\\lambda V_{DS})\\;(\\text{Sat})",
    primaryCourse: "device-physics",
    primaryChapter: 10,
    variables: [
      { symbol: "I_D", meaning: "Drain current", unit: "A" },
      { symbol: "C_ox", meaning: "Gate oxide capacitance per unit area (ε_ox / t_ox)", unit: "F/m²" },
      { symbol: "V_GS, V_DS, V_th", meaning: "Gate-source, drain-source, and threshold voltages", unit: "V" },
      { symbol: "λ", meaning: "Channel-length modulation parameter", unit: "V⁻¹" },
    ],
    assumptions: "Gradual-channel approximation, constant mobility, strong inversion.",
    downstreamUses: ["LAB-04 CMOS delay", "LAB-07 SRAM cell stability"],
  },
};
