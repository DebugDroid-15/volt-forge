import { ChapterContent } from "@/types/learning";

export const CHIP_ARCHITECT_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-soc-integration",
    number: 6,
    title: "SoC Integration",
    readingMinutes: 15,
    badgeTitle: "SOC & CHIPLET INTEGRATOR",
    introduction: {
      overview:
        "Connecting independently designed IP blocks onto one physical silicon system requires careful clock-domain resets, unified interrupt/register maps, DFT scan/BIST hooks, and increasingly—partitioning huge reticle-limit monolithic dies into high-yield Chiplets.",
      whyItMatters:
        "As SoC die areas climb above 400–800 mm², defect-density yield collapses catastrophically on monolithic silicon while reticle field limits cap maximum die size; chiplet disaggregation restores wafer economics.",
      realWorldConnection:
        "Modern server and AI processors (AMD EPYC, Intel Ponte Vecchio, Apple M Ultra) stitch smaller 5 nm compute chiplets onto cheaper I/O dies across UCIe silicon interposers.",
      prerequisites: "Course 01 Chapter 10 Poisson yield and Chapter 5 NoC communication.",
    },
    prerequisiteBridge:
      "Applies Course 01 Chapter 10 yield laws and Course 03 Chapter 10 CDC synchronization directly to monolithic vs. chiplet SoC system assembly.",
    equationIds: ["SOC-CHIPLET-001"],
    labPredictionPrompt:
      "Compare Poisson good-die wafer yield when building a 400 mm² processor as one giant monolithic die vs. four 100 mm² chiplets at defect density D_0 = 0.20 /cm².",
    learningObjectives: [
      "Architect SoC clocking (PLLs, glitch-free clock muxes, reset sequencing) and unified memory-mapped register fabrics.",
      "Design hierarchical Design-for-Test (DFT) wrappers (IEEE 1500/1687 IJTAG) isolating IP scan chains.",
      "Quantify monolithic vs. multi-chiplet yield advantage using Poisson/Murphy wafer yield models.",
      "Evaluate UCIe / silicon-interposer packaging trade-offs (known-good-die testing, bump pitch, cross-die latency).",
    ],
    foundationalConcepts: [
      "Exponential Die-Area Yield Collapse: because Poisson yield obeys exp(−D_0 · A), splitting one giant die into N smaller chiplets raises per-die survival nonlinearly so defective 100 mm² pieces are discarded cheaply before assembly.",
      "Reset Synchronization Tree: reset assertion may occur asynchronously to save hung state, yet reset RELEASE MUST synchronize cleanly to each target domain's clock edge to prevent half-reset FSM corruption.",
      "Known-Good-Die (KGD) Screening: chiplet assembly requires probing bare chiplets accurately BEFORE bonding onto interposers so one bad chiplet doesn't ruin three healthy siblings.",
    ],
    detailedTheory: [
      {
        heading: "Clock/Reset Architecture and Hierarchical DFT Integration",
        body: "An SoC houses tens of independent PLL domains, power islands, and low-frequency always-on oscillators. Every asynchronous boundary uses Course 03 2-FF CDC synchronizers or async Gray-coded FIFOs, while reset controllers sequence power-good signals strictly: stabilize power → start clocks → assert reset → release reset synchronously per clock domain! Meanwhile, IEEE 1500 core wrappers allow ATE wafer testers to test each IP cleanly in isolation.",
        assumptions: "Uniform random fatal defect density D_0 across wafer area; negligible interposer bonding failure for baseline comparison.",
      },
      {
        heading: "Chiplet Disaggregation and Wafer Yield Recovery",
        body: "Photolithography stepper reticles physically cap single-die area around ~858 mm². Even below that ceiling, at defect density D_0 = 0.20 defects/cm² (0.002 /mm²), a 400 mm² monolithic die suffers exp(−0.80) = 44.9% yield (over half the wafer scrapped—and remember huge dies also fit far fewer DPW around circular edges!). Partitioning compute into 100 mm² chiplets jumps individual silicon yield to exp(−0.20) = 81.9% while allowing analog I/O PHYs to stay on cheaper mature nodes instead of paying 3 nm wafer cost.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 6.1 — Multi-chiplet SoC assembly over passive silicon interposer vs. reticle-bound monolithic die.",
    },
    equations: [
      {
        label: "Monolithic vs. Chiplet Poisson Silicon Yield",
        latex: "Y_{\\text{mono}} = \\exp(-D_0 A_{\\text{total}}), \\qquad Y_{\\text{chiplet}} = \\exp(-D_0 A_{\\text{sub}}), \\qquad A_{\\text{sub}} = \\frac{A_{\\text{total}}}{N}",
        variables: [
          { symbol: "D_0", meaning: "Effective fatal manufacturing defect density", unit: "cm⁻² (or mm⁻²)" },
          { symbol: "A_{\\text{total}}, A_{\\text{sub}}", meaning: "Monolithic die area and individual chiplet area", unit: "cm² (or mm²)" },
          { symbol: "N", meaning: "Number of equal chiplets replacing monolithic die", unit: "chiplets" },
        ],
      },
    ],
    derivationSteps: [
      "Convert defect density D_0 = 0.20 cm⁻² cleanly to mm⁻² (0.20 / 100 = 0.0020 defects/mm²).",
      "Compute monolithic yield Y_mono = exp(−0.0020 × 400).",
      "Divide into 4 × 100 mm² chiplets and evaluate Y_chiplet = exp(−0.0020 × 100) to compare good-silicon ratio.",
    ],
    workedExample: {
      title: "Monolithic 400 mm² SoC vs. 4-Chiplet Wafer Yield Gain",
      given: "Total compute logic requires A_total = 400 mm² silicon on an advanced node with D_0 = 0.20 defects/cm² (0.0020 /mm²). Option A: single 400 mm² monolithic die. Option B: four 100 mm² chiplets.",
      required: "Monolithic die yield Y_mono vs. single-chiplet yield Y_chiplet and relative increase in usable functional compute area per wafer.",
      formulaLatex: "Y_{\\text{mono}} = e^{-0.002 \\times 400}, \\qquad Y_{\\text{chiplet}} = e^{-0.002 \\times 100}",
      substitution: "Y_mono = exp(−0.80);  Y_chiplet = exp(−0.20)",
      calculation: "Y_mono = 0.4493 (44.9%);  Y_chiplet = 0.8187 (81.9%);  Yield Gain = 81.9 / 44.9 = 1.82× more functional silicon per wafer!",
      finalAnswer: "Monolithic: 44.9%,  100 mm² Chiplet: 81.9% (+82% more good silicon/wafer)",
      interpretation:
        "Beyond saving 82% more silicon from defect scrap (plus better wafer-edge packing), chiplets enable 1,600 mm²+ multi-reticle systems impossible on single photomasks.",
    },
    applications: [
      "UCIe (Universal Chiplet Interconnect Express) standardizes die-to-die PHY lanes reaching >1 TB/s/mm shoreline density at <0.5 pJ/bit.",
      "Active-low asynchronous reset assert + synchronous deassert (`reset_sync` 2-FF bridge) ensures clean FSM startup across unrelated PLL domains.",
    ],
    commonMistakes: [
      "Releasing an asynchronous reset simultaneously to 1,000 flip-flops without synchronous deassertion—causing random half-started FSMs due to reset-recovery metastability!",
      "Forgetting to include die-to-die PHY shoreline area and interposer packaging cost when weighing chiplet break-even points.",
    ],
    summary: [
      "Clean SoC integration demands unified register maps, synchronized reset-release bridges, and hierarchical DFT isolation.",
      "Chiplet disaggregation overcomes lithography reticle ceilings and rescues wafer yield exponentially via exp(−D_0 A_sub).",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch6-q1",
        type: "numerical",
        prompt: "If a 600 mm² monolithic GPU has Poisson yield 30.1% (D_0 A = 1.20), what is individual chiplet yield when split into 4 equal 150 mm² chiplets (D_0 A_sub = 0.30)?",
        options: ["74.1%", "120%", "54.9%"],
        correctIndex: 0,
        explanation: "Y_chiplet = exp(−0.30) = 0.7408 = 74.1%.",
        wrongReason: "Take exp(−1.20 / 4), do not multiply 30.1% by 4.",
        chapterRef: "ch-06-soc-integration",
      },
      {
        id: "soc-ch6-q2",
        type: "conceptual",
        prompt: "Why MUST an asynchronous SoC reset signal be DEASSERTED (released) synchronously to each destination clock domain?",
        options: [
          "Releasing reset right near a rising clock edge violates reset-recovery timing, leaving some FFs stuck in reset while neighbors start running",
          "To lower transistor threshold voltage",
          "Asynchronous release melts metal vias",
        ],
        correctIndex: 0,
        explanation: "Half-released state machines jump immediately into corrupted invalid states unless reset release clears synchronously cleanly between clock edges.",
        wrongReason: "Asserting reset asynchronously works even if clocks are stopped; releasing reset must sync to running clocks.",
        chapterRef: "ch-06-soc-integration",
      },
      {
        id: "soc-ch6-q3",
        type: "mcq",
        prompt: "What happens if an entire 4-chiplet interposer package is assembled using UNTESTED raw silicon dies (missing Known-Good-Die testing)?",
        options: [
          "Compound package yield plummets to (Y_chiplet)⁴—scrapping 3 healthy dies whenever 1 sibling fails!",
          "Good chiplets heal broken chiplets via UCIe",
          "Package yield equals 100%",
        ],
        correctIndex: 0,
        explanation: "Pre-bond KGD wafer probing screens out defective chiplets BEFORE mounting so final package yield stays near assembly yield (~98%).",
        wrongReason: "At Y = 0.80, (0.80)⁴ = 41% if untested vs. ~98% with KGD sorting!",
        chapterRef: "ch-06-soc-integration",
      },
      {
        id: "soc-ch6-q4",
        type: "conceptual",
        prompt: "Why do chiplet architectures commonly keep PCIe/DDR/USB analog PHYs on a cheaper 12 nm or 6 nm I/O die while pushing CPU/NPU compute to 3 nm?",
        options: [
          "Analog I/O transistors and ESD pads barely shrink at 3 nm yet cost vastly more per mm², so splitting nodes cuts BOM cost drastically",
          "3 nm silicon cannot conduct I/O signals",
          "12 nm transistors switch faster than 3 nm",
        ],
        correctIndex: 0,
        explanation: "High-voltage analog I/O interfaces don't scale cleanly with Dennard density, making mature-node I/O dies highly economical.",
        wrongReason: "Heterogeneous node mixing optimizes cost per mm² for both logic and analog.",
        chapterRef: "ch-06-soc-integration",
      },
      {
        id: "soc-ch6-q5",
        type: "application",
        prompt: "Why is maximum single-chip monolithic silicon die area physically capped near ~858 mm² even if wafer diameter is 300 mm?",
        options: [
          "Standard ASML EUV/DUV scanner reticle exposure field measures ~26 mm × 33 mm",
          "Wafer diameters are smaller than 30 mm",
          "Copper wires stop working past 858 mm²",
        ],
        correctIndex: 0,
        explanation: "Optical reticle field size imposes a hard physical boundary (~26 × 33 mm = 858 mm²) unless multi-chiplet packaging or reticle stitching is used.",
        wrongReason: "Check lithography scanner field limits from Course 01.",
        chapterRef: "ch-06-soc-integration",
      },
    ],
    references: [
      "Liao, H., et al. Chiplet Packaging and UCIe Interconnect Architectures.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 7 to lay out macro blocks, shoreline I/Os, and flip-chip area-array C4 bump grids during SoC floorplanning.",
  },
  {
    id: "ch-07-physical-floorplanning",
    number: 7,
    title: "Physical Floorplanning",
    readingMinutes: 15,
    badgeTitle: "SOC DIE & BUMP ARCHITECT",
    introduction: {
      overview:
        "Full-chip SoC floorplanning moves up one level from single-block standard-cell placement: budgeting area across dozens of heterogeneous subsystems, placing high-speed SerDes/DDR PHYs along package-accessible die edges, and sizing C4 flip-chip bump arrays to escape massive power and I/O currents.",
      whyItMatters:
        "Putting a high-bandwidth memory controller on the far north edge while its DDR5 PHY sits south forces gigabytes of wires across the entire die—burning routing tracks, timing margins, and Watts.",
      realWorldConnection:
        "High-power SoCs replace perimeter wire-bonds (capped at ~300–500 pins and high inductance) with full-area flip-chip C4 solder bump matrices carrying 5,000+ power and signal connections directly above transistors.",
      prerequisites: "Course 04 Chapter 8 single-block floorplanning and Chapter 5 NoC grid.",
    },
    prerequisiteBridge:
      "Builds upon Course 04 Chapter 8 core utilization (avoiding repetition of single-macro rules) to architect chip-wide subsystem affinity, shoreline PHY placement, and flip-chip C4 bump arrays.",
    equationIds: ["SOC-BUMP-001"],
    labPredictionPrompt:
      "Calculate how many total C4 solder bumps fit on a 10.5 mm × 10.5 mm flip-chip array at 150 µm pitch and check current per VDD bump under a 90 A SoC load.",
    learningObjectives: [
      "Compare Wire-Bond perimeter packaging (pad-limited die edges) against Flip-Chip area-array C4 solder bumps.",
      "Calculate maximum area-array bump count N_bumps = (W_array / p) · (H_array / p) and per-bump current stress I_bump.",
      "Optimize SoC Top-Level Affinity: placing Memory Controllers next to DDR PHYs, L2/SLC slices beside Compute tiles, and isolating noisy digital switching away from sensitive PLLs.",
      "Identify Core-Limited vs. Pad-Limited die boundaries and shoreline SerDes bandwidth density.",
    ],
    foundationalConcepts: [
      "Core-Limited vs. Pad-Limited Dies: high-pin-count low-logic chips bloat die size just to fit perimeter I/O pads ('pad-limited'); flip-chip distributes bumps overhead across the full die area.",
      "Shoreline Edge Budget: high-speed SerDes/DDR/PCIe PHYs demand direct unobstructed die perimeter ('beachfront') to exit onto package substrates with minimal trace loss.",
      "C4 Solder Bump Electromigration Ceiling: individual micro-bumps or C4 balls carry strict maximum DC current specs (~100–250 mA/bump) before voiding/melting.",
    ],
    detailedTheory: [
      {
        heading: "Top-Level Affinity, Shoreline PHYs, and Analog Isolation",
        body: "At full-chip top level, architects sketch block budgets allocating core tiles, SRAM arrays, and routing channels (`feedthroughs`) cleanly. High-speed LPDDR5/PCIe PHYs must hug outer die edges—forcing their companion controllers immediately adjacent inward. Noisy high-current CPU/GPU tiles stay physically separated from sensitive RF/PLL oscillators using deep-n-well guard trenches and isolated analog power rings.",
        assumptions: "Uniform square C4 bump array grid at pitch p with equal 50/50 split between VDD and VSS among power-dedicated bumps.",
      },
      {
        heading: "Wire-Bond vs. Flip-Chip C4 Bump Scaling",
        body: "Traditional wire-bonding connects only along a thin outer ring: a 12 mm × 12 mm die (48 mm perimeter) at 40 µm staggered bond pitch accommodates at most ~1,200 pads with high ~2 nH bondwire inductance! Flip-chip flips the die upside down onto a Redistribution Layer (RDL) studded with a 2D matrix of C4 bumps at pitch p ≈ 130–180 µm—packing 4,000–10,000+ low-inductance (~0.1 nH) power and signal connections straight above the middle of the die.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 7.1 — Top-level SoC floorplan showing beachfront PHYs, centrally aligned SLC/NoC tiles, and overhead 2D C4 bump matrix.",
    },
    equations: [
      {
        label: "Flip-Chip Area-Array Bump Capacity & Per-Bump Current",
        latex: "N_{\\text{bumps}} = \\left\\lfloor \\frac{W_{\\text{arr}}}{p}\\right\\rfloor \\left\\lfloor \\frac{H_{\\text{arr}}}{p}\\right\\rfloor, \\qquad I_{\\text{bump}} = \\frac{I_{\\text{total}}}{N_{VDD}}",
        variables: [
          { symbol: "W_{\\text{arr}}, H_{\\text{arr}}", meaning: "Usable flip-chip bump array width and height", unit: "mm (or µm)" },
          { symbol: "p", meaning: "Center-to-center C4 solder bump pitch", unit: "mm (or µm)" },
          { symbol: "N_{VDD}", meaning: "Number of bumps dedicated to VDD supply rails", unit: "bumps" },
        ],
      },
    ],
    derivationSteps: [
      "Divide usable 10.5 mm × 10.5 mm array span by 0.15 mm bump pitch (70 × 70 grid) for total C4 bumps.",
      "Allocate 60% of bumps to power/ground delivery (split evenly 50% VDD / 50% VSS).",
      "Divide peak 90.0 A SoC load current across N_VDD bumps to verify safe current density per solder joint.",
    ],
    workedExample: {
      title: "144 mm² Flip-Chip SoC C4 Bump Grid & Current Density Check",
      given: "A 12 mm × 12 mm SoC has a 10.5 mm × 10.5 mm internal C4 bump grid at pitch p = 150 µm (0.15 mm). Of all bumps, 60% serve power delivery (half VDD, half VSS), and 40% carry I/O signals. Peak core current I_total = 90.0 A.",
      required: "Total C4 bumps N_bumps, signal I/O bump count, and average DC current per VDD bump (limit 150 mA/bump).",
      formulaLatex: "N_{\\text{bumps}} = \\left(\\frac{10.5}{0.15}\\right)^2, \\qquad I_{\\text{bump}} = \\frac{90.0}{N_{VDD}}",
      substitution: "Grid = 70 × 70 = 4,900 bumps;  Power = 0.60 × 4,900 = 2,940 (N_VDD = 1,470, N_VSS = 1,470);  Signal = 0.40 × 4,900 = 1,960",
      calculation: "I_bump = 90.0 A / 1,470 = 0.06122 A = 61.2 mA/bump (safely < 150 mA limit!)",
      finalAnswer: "4,900 bumps (1,960 signal, 1,470 VDD, 1,470 VSS),  I_bump = 61.2 mA/VDD bump",
      interpretation:
        "Even delivering 90 A at sub-1 V supply, overhead area-array bumps hold average solder-bump current cleanly at 61 mA while leaving nearly 2,000 low-inductance signal I/Os.",
    },
    applications: [
      "Thermal micro-bump / C4 dummy arrays are placed densely above hot CPU/GPU spots specifically to conduct vertical heat out into the package lid.",
      "Channel feedthrough planning ensures NoC wires crossing across giant SRAM/IP partitions have clean reserved metal corridors overhead.",
    ],
    commonMistakes: [
      "Forgetting that return current needs matching VSS ground bumps alongside VDD bumps (counting ALL power bumps as VDD halves true current stress falsely!).",
      "Placing two wide DDR5 PHYs in a tight corner without checking external PCB package ballout escape layers.",
    ],
    summary: [
      "SoC floorplanning balances perimeter shoreline access for PHYs with short-latency central placement for shared caches and NoCs.",
      "Area-array flip-chip bumps overcome wire-bond pin/inductance walls to deliver hundreds of amps safely.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch7-q1",
        type: "numerical",
        prompt: "How many C4 bumps fit inside a 9.0 mm × 9.0 mm array at 150 µm (0.15 mm) pitch?",
        options: ["3,600 bumps", "60 bumps", "1,800 bumps"],
        correctIndex: 0,
        explanation: "(9.0 / 0.15) × (9.0 / 0.15) = 60 × 60 = 3,600 bumps.",
        wrongReason: "Remember area-array bumps scale as (L / p)².",
        chapterRef: "ch-07-physical-floorplanning",
      },
      {
        id: "soc-ch7-q2",
        type: "conceptual",
        prompt: "What happens if an SoC requires 1,600 high-speed I/O signals yet its digital logic requires only 16 mm² under wire-bond perimeter packaging?",
        options: [
          "The chip becomes 'Pad-Limited'—die area must bloat enormously just to provide enough perimeter circumference for 1,600 edge bond pads",
          "Logic cells shrink to zero",
          "Wire bonds carry unlimited current with zero inductance",
        ],
        correctIndex: 0,
        explanation: "Pad-limited dies waste expensive empty core silicon inside an oversized perimeter pad ring unless moved to area-array flip-chip.",
        wrongReason: "Perimeter circumference grows linearly (4L) whereas core area grows quadratically (L²).",
        chapterRef: "ch-07-physical-floorplanning",
      },
      {
        id: "soc-ch7-q3",
        type: "mcq",
        prompt: "Why do high-speed LPDDR5 and PCIe PHYs sit strictly along outer die edges rather than inside the center of an SoC?",
        options: [
          "High-GHz differential signals cannot cross long resistive on-die global wires before hitting package pins without intolerable attenuation and skew",
          "PHYs cannot use VDD",
          "Edge silicon conducts holes faster",
        ],
        correctIndex: 0,
        explanation: "Minimizing distance from PHY driver to package ball preserves multi-GHz signal integrity and keeps beachfront pad ordering clean.",
        wrongReason: "Shoreline placement minimizes package escape length and trace reflections.",
        chapterRef: "ch-07-physical-floorplanning",
      },
      {
        id: "soc-ch7-q4",
        type: "conceptual",
        prompt: "Why do flip-chip C4 bumps require roughly equal counts of VSS ground bumps alongside VDD power bumps?",
        options: [
          "Every ampere entering through VDD must exit cleanly through low-inductance return VSS paths to prevent severe ground bounce",
          "Copper melts without 50/50 split",
          "VSS bumps double clock speed",
        ],
        correctIndex: 0,
        explanation: "Balanced VDD/VSS bump pairs minimize current loop area, slashing L(dI/dt) simultaneous switching noise.",
        wrongReason: "Ground return paths carry identical surge current back out of the die.",
        chapterRef: "ch-07-physical-floorplanning",
      },
      {
        id: "soc-ch7-q5",
        type: "application",
        prompt: "What happens if an analog PLL sits right beside an unshielded high-current GPU shader cluster on the floorplan?",
        options: [
          "Substrate noise coupling injects phase jitter onto the PLL clock, breaking high-speed SerDes bit-error rates",
          "The GPU turns analog",
          "PLL clock multiplies by 2×",
        ],
        correctIndex: 0,
        explanation: "Digital switching currents bounce the shared p-substrate unless separated by distance, guard rings, and isolated power domains.",
        wrongReason: "Sensitive mixed-signal PLLs demand quiet perimeter corners with guard-ring isolation.",
        chapterRef: "ch-07-physical-floorplanning",
      },
    ],
    references: [
      "Kahng, A. B., Lienig, J., Markov, I. L., & Hu, J. VLSI Physical Design.",
      "Bakoglu, H. B. Circuits, Interconnections, and Packaging for VLSI.",
    ],
    furtherExploration: "Proceed to Chapter 8 to evaluate package thermal resistance chains, hotspot power density, and dynamic junction limits.",
  },
  {
    id: "ch-08-power-distribution-and-thermal-d",
    number: 8,
    title: "Power Distribution and Thermal Design",
    readingMinutes: 16,
    badgeTitle: "THERMAL & PDN ARCHITECT",
    introduction: {
      overview:
        "Every milliwatt dissipated by transistors turns straight into heat flowing outward through silicon, thermal interface paste (TIM), package heat spreaders, and heatsinks into ambient air—governed directly by Ohm's Thermal Law.",
      whyItMatters:
        "Exceeding silicon junction limit T_j,max (typically 105–125 °C) triggers catastrophic thermal runaway because leakage power itself grows exponentially with temperature, driving T_j ever higher until throttling or failure.",
      realWorldConnection:
        "Flagship laptop/datacenter SoCs embed dozens of on-die thermal diodes sampled at kHz rates to enforce Thermal Design Power (TDP) turbo limits and prevent localized >0.5 W/mm² hotspots.",
      prerequisites: "Chapter 7 flip-chip bump PDN and Course 02 thermal leakage sensitivity.",
    },
    prerequisiteBridge:
      "Couples Course 04 Chapter 8 electrical IR drop with full-chip thermal resistance networks θ_JC + θ_CA, power density hotspots, and thermal runaway feedback.",
    equationIds: ["SOC-THERM-001"],
    labPredictionPrompt:
      "Determine steady junction temperature T_j and maximum allowable SoC power before hitting a 105 °C thermal throttle when θ_JC = 0.80 °C/W and θ_CA = 2.40 °C/W in 40 °C ambient air.",
    learningObjectives: [
      "Model steady heat conduction using the thermal resistor analogy: T_j = T_amb + P_total · (θ_JC + θ_CS + θ_SA).",
      "Compute surface power density ρ_P = P / A_die and distinguish average chip power from intense localized hotspot flux.",
      "Explain Thermal Design Power (TDP), short-duration RC thermal capacitance turbo bursts, and Dynamic Thermal Management (DTM).",
      "Diagnose Electro-Thermal Runaway caused by exponential subthreshold leakage feedback above ~100 °C.",
    ],
    foundationalConcepts: [
      "Thermal Ohm's Law (ΔT = P · θ_th): Temperature difference maps to Voltage, Heat Power (W) maps to Current, and Thermal Resistance θ (°C/W) maps to Electrical Resistance.",
      "Thermal Time Constant (τ_th = R_th · C_th): heavy copper heat spreaders take seconds to heat up—allowing mobile SoCs to burst briefly above steady TDP before steady cooling caps them.",
      "Hotspot Spread Penalty: concentrating 10 W into a tiny 10 mm² core (1.0 W/mm²) spikes local junction temperature far hotter than spreading 10 W across 100 mm².",
    ],
    detailedTheory: [
      {
        heading: "Thermal Resistance Networks and TDP Budgeting",
        body: "Heat leaves active transistor junctions (T_j) across series thermal resistances: junction-to-case θ_JC (silicon bulk + solder + lid) plus case-to-ambient θ_CA (thermal interface compound + heatsink + forced/natural airflow): T_j = T_amb + P_total (θ_JC + θ_CA). Maximum sustainable steady power without exceeding silicon spec T_j,max sets Thermal Design Power TDP = (T_j,max − T_amb) / θ_JA. Smartphones without fans have high θ_CA (~15–25 °C/W), capping TDP at ~3–5 W; liquid-cooled AI GPUs drive θ_CA below 0.15 °C/W to pull 500+ Watts.",
        assumptions: "1D steady-state lumped series thermal resistance ignoring lateral die temperature gradients.",
      },
      {
        heading: "Leakage Thermal Runaway and Hotspot Mitigation",
        body: "Because subthreshold leakage doubles roughly every +15–25 °C, P_total = P_dyn + P_leak(T_j) rises sharply with rising T_j. If cooling θ_JA is too high, rising T_j boosts P_leak faster than cooling removes heat (dP_leak/dT_j > 1/θ_JA), triggering thermal runaway! Architects flatten hotspots by placing cooler L3 SRAM caches between hot FPU/NPU cores ('thermal floorplanning') and reading distributed digital thermal sensors to trigger closed-loop DVFS throttling.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 8.1 — Series thermal resistance chain (T_j → θ_JC → T_case → θ_CA → T_amb) and chip hotspot gradient map.",
    },
    equations: [
      {
        label: "Steady-State Junction Temperature & Thermal Power Density",
        latex: "T_j = T_{\\text{amb}} + P_{\\text{total}}(\\theta_{JC} + \\theta_{CA}), \\qquad P_{\\max} = \\frac{T_{j,\\max} - T_{\\text{amb}}}{\\theta_{JA}}, \\qquad \\rho_P = \\frac{P}{A_{\\text{die}}}",
        variables: [
          { symbol: "T_j, T_{\\text{amb}}", meaning: "Silicon junction and surrounding ambient temperatures", unit: "°C" },
          { symbol: "\\theta_{JC}, \\theta_{CA}", meaning: "Junction-to-case and case-to-ambient thermal resistances", unit: "°C/W" },
          { symbol: "\\rho_P", meaning: "Silicon power flux density", unit: "W/mm²" },
        ],
      },
    ],
    derivationSteps: [
      "Sum total junction-to-ambient thermal resistance θ_JA = θ_JC + θ_CA.",
      "Multiply P_total = 18.0 W by θ_JA and add T_amb = 40.0 °C for operating T_j.",
      "Invert thermal Ohm's law at ceiling T_j,max = 105.0 °C to extract steady TDP limit P_max and power density ρ_P.",
    ],
    workedExample: {
      title: "SoC Package Thermal Margin, Power Density & TDP Ceiling",
      given: "A 60.0 mm² SoC dissipates P_total = 18.0 W inside an enclosure with T_amb = 40.0 °C, package θ_JC = 0.80 °C/W, and heatsink θ_CA = 2.40 °C/W. Max safe silicon spec T_j,max = 105.0 °C.",
      required: "Steady junction temperature T_j, average power density ρ_P, and maximum safe steady Thermal Design Power P_max.",
      formulaLatex: "T_j = 40.0 + 18.0(0.80 + 2.40), \\qquad P_{\\max} = \\frac{105.0 - 40.0}{3.20}",
      substitution: "θ_JA = 0.80 + 2.40 = 3.20 °C/W;  ΔT = 18.0 × 3.20 = 57.6 °C;  ρ_P = 18.0 / 60.0",
      calculation: "T_j = 40.0 + 57.6 = 97.6 °C;  ρ_P = 0.30 W/mm²;  P_max = 65.0 / 3.20 = 20.31 W",
      finalAnswer: "T_j = 97.6 °C (7.4 °C margin),  ρ_P = 0.30 W/mm²,  Steady TDP Limit = 20.3 W",
      interpretation:
        "Operating at 18.0 W leaves 7.4 °C headroom below 105 °C throttle—meaning localized hotspots or dusty clogged fans raising θ_CA past 3.0 °C/W will rapidly trigger DVFS slowdown.",
    },
    applications: [
      "Silicon heat-spreader lids (IHS) and Vapor Chambers reduce lateral thermal gradients across tiny concentrated CPU hotspots before entering fins.",
      "Computational Sprinting temporarily boosts laptop clocks 2× above steady TDP for ~5 seconds by absorbing burst heat into chassis thermal capacitance C_th.",
    ],
    commonMistakes: [
      "Dividing temperature directly in Kelvin/Celsius ratios instead of temperature DIFFERENCE (T_j − T_amb) when computing power limits.",
      "Assuming package TDP equals worst-case peak virus-power (real worst-case power viruses can exceed rated TDP temporarily until DTM throttles clocks).",
    ],
    summary: [
      "Thermal resistance θ_JA maps chip power directly to junction temperature rise ΔT = P · θ_JA.",
      "Controlling power density ρ_P and electro-thermal leakage feedback requires co-designing PDN/floorplanning alongside heatsinks and DTM throttling.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch8-q1",
        type: "numerical",
        prompt: "An embedded IoT SoC inside a sealed plastic QFN package has θ_JA = 28 °C/W at T_amb = 45 °C and burns 1.5 W. What is its junction temperature T_j?",
        options: ["87.0 °C", "42.0 °C", "105.0 °C"],
        correctIndex: 0,
        explanation: "T_j = 45 + (1.5 × 28) = 45 + 42 = 87.0 °C.",
        wrongReason: "Always add T_amb to temperature rise P · θ_JA.",
        chapterRef: "ch-08-power-distribution-and-thermal-d",
      },
      {
        id: "soc-ch8-q2",
        type: "conceptual",
        prompt: "Why can a mobile phone CPU safely run at 8 W during a 3-second app launch even though its thin fanless body can only cool 3.5 W continuously?",
        options: [
          "Package and chassis thermal capacitance C_th absorbs transient energy slowly over τ_th = R_th·C_th seconds before T_j climbs to throttle limits",
          "Mobile batteries block heat for 3 seconds",
          "Leakage power turns negative briefly",
        ],
        correctIndex: 0,
        explanation: "Thermal RC mass slows temperature rise, enabling short 'computational sprinting' bursts until steady-state throttling engages.",
        wrongReason: "Compare transient thermal capacitance vs. steady-state θ_JA resistance.",
        chapterRef: "ch-08-power-distribution-and-thermal-d",
      },
      {
        id: "soc-ch8-q3",
        type: "mcq",
        prompt: "What physical mechanism drives catastrophic 'Thermal Runaway' in poorly cooled nanometer CMOS chips?",
        options: [
          "Subthreshold leakage current grows exponentially with T_j, dumping extra heat faster than the package heatsink removes it",
          "Copper wires turn into insulators at 90 °C",
          "Thermal resistance drops to zero",
        ],
        correctIndex: 0,
        explanation: "Positive thermal feedback between rising T_j and rising I_leak(T_j) drives runaway heating unless clocked down or cooled.",
        wrongReason: "Dynamic power varies minimally with T, whereas subthreshold leakage surges steeply with T.",
        chapterRef: "ch-08-power-distribution-and-thermal-d",
      },
      {
        id: "soc-ch8-q4",
        type: "conceptual",
        prompt: "How does placing cool SRAM cache banks directly between two hot high-activity CPU cores improve SoC reliability?",
        options: [
          "Spreads heat laterally across cooler neighbors ('thermal checkerboarding'), lowering peak hotspot T_j",
          "Shortens clock period",
          "Doubles SRAM bit density",
        ],
        correctIndex: 0,
        explanation: "Thermal floorplanning distributes high power-density engines apart so lateral silicon conduction drains hotspots.",
        wrongReason: "Packing all hot compute blocks shoulder-to-shoulder creates localized thermal islands.",
        chapterRef: "ch-08-power-distribution-and-thermal-d",
      },
      {
        id: "soc-ch8-q5",
        type: "application",
        prompt: "If a server heatsink upgrade cuts θ_CA from 1.5 °C/W down to 0.5 °C/W while θ_JC stays 0.5 °C/W (T_amb = 35 °C, T_j,max = 105 °C), how much higher is steady TDP?",
        options: ["Increases from 35 W to 70 W (2×)", "Stays at 35 W", "Increases by 1.2×"],
        correctIndex: 0,
        explanation: "Old θ_JA = 2.0 → P = 70/2.0 = 35 W; New θ_JA = 1.0 → P = 70/1.0 = 70 W.",
        wrongReason: "Divide (105 − 35) = 70 °C by θ_JC + θ_CA.",
        chapterRef: "ch-08-power-distribution-and-thermal-d",
      },
    ],
    references: [
      "Pedram, M., & Nazarian, S. Thermal Modeling, Analysis, and Management in VLSI Circuits.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 9 to analyze hardware compute vs. memory bandwidth ceilings using the Roofline Performance Model.",
  },
  {
    id: "ch-09-performance-and-throughput-analy",
    number: 9,
    title: "Performance and Throughput Analysis",
    readingMinutes: 16,
    badgeTitle: "ROOFLINE PERFORMANCE ARCHITECT",
    introduction: {
      overview:
        "Even a multi-terabit NPU or multi-core GPU stalls idle if external DRAM pins cannot feed data fast enough. The Roofline Model unifies peak compute performance (GOPS) and external memory bandwidth (GB/s) via a workload's Operational Intensity (Ops/Byte) into one crystal-clear bottleneck chart.",
      whyItMatters:
        "Adding twice as many MACs onto a chip running a low-Operational-Intensity kernel (like LLM token decoding or vector addition) yields ZERO speedup because the workload hits the slanted memory-bandwidth roof!",
      realWorldConnection:
        "AI hardware architects use Roofline plots daily to justify expensive HBM memory upgrades vs. larger on-die weights caches, and compiler engineers use loop tiling ('blocking') to raise Operational Intensity past the Ridge Point.",
      prerequisites: "Chapter 3 NPU peak GOPS and Chapter 4 external memory bandwidth.",
    },
    prerequisiteBridge:
      "Joins Chapter 3 compute ceilings with Chapter 4 external DRAM bandwidth limits into the quantitative Roofline Model (Attainable GOPS vs. Operational Intensity).",
    equationIds: ["SOC-ROOF-001"],
    labPredictionPrompt:
      "Calculate the Roofline Ridge Point of a 2,048 GOPS accelerator backed by 64 GB/s DRAM, and find its actual attainable speed on an 8 Ops/Byte kernel.",
    learningObjectives: [
      "Define kernel Operational Intensity I_op = Total Arithmetic Ops / Total Off-Chip Bytes Transferred.",
      "Plot and compute the dual-ceiling Roofline bound: P_attainable = min(P_peak, I_op · BW_mem).",
      "Determine a platform's hardware Ridge Point I_ridge = P_peak / BW_mem separating memory-bound from compute-bound regimes.",
      "Apply software loop tiling and weight batching to push I_op rightward past I_ridge.",
    ],
    foundationalConcepts: [
      "Operational Intensity (Ops/Byte): algorithmic data reuse metric—counting how many math ops get executed per byte fetched from off-chip DRAM (raising reuse in SRAM raises I_op!).",
      "Memory-Bound vs. Compute-Bound Ceilings: kernels left of Ridge Point (I_op < I_ridge) hit the sloped memory roof I_op · BW_mem; kernels right of Ridge Point saturate the flat compute roof P_peak.",
      "Hardware Ridge Point (I_ridge = P_peak / BW_mem): minimum Ops/Byte any kernel must exhibit to keep 100% of on-die ALUs busy.",
    ],
    detailedTheory: [
      {
        heading: "Constructing and Interpreting the Roofline Chart",
        body: "Plotting log(Attainable GOPS/s) vs. log(Operational Intensity Ops/Byte) yields two intersecting straight lines: a 45°-sloped memory roof y = BW_mem · I_op, meeting a horizontal compute roof y = P_peak cleanly at Ridge Point I_ridge = P_peak / BW_mem. Look at vector addition (`C[i] = A[i] + B[i]`): it loads 8 B, stores 4 B (12 B total) for 1 add → I_op = 0.083 Ops/Byte! Even on a 10 TOPS chip with 100 GB/s DRAM, vector add crawls at 8.3 GOPS (<0.1% of peak!). Conversely, large dense GEMM matrix multiplies (O(N³) ops vs. O(N²) bytes) reach I_op > 100 Ops/Byte, hitting full compute peak.",
        assumptions: "Ideal overlap of off-chip memory DMA transfers behind compute without cache thrashing stalls.",
      },
      {
        heading: "Software Tiling and Architectural Balance",
        body: "Notice hardware Ridge Point tells you immediately how 'balanced' an SoC is: modern high-compute GPUs/NPUs have I_ridge climbing from ~20 up toward ~100–300 Ops/Byte! Software optimization boosts attainable GOPS without changing silicon by tiling loops inside Chapter 4's on-die SRAM scratchpad/SLC so off-chip bytes drop drastically (shifting I_op right!). Alternatively, hardware architects widen DRAM channels (HBM) to raise the slanted memory roof directly.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 9.1 — Roofline log-log plot contrasting sloped memory-bandwidth roof against flat peak-compute roof intersecting at I_ridge.",
    },
    equations: [
      {
        label: "Roofline Attainable Performance & Ridge Point",
        latex: "P_{\\text{att}} = \\min\\left(P_{\\text{peak}},\\; I_{\\text{op}} \\cdot \\text{BW}_{\\text{mem}}\\right), \\qquad I_{\\text{ridge}} = \\frac{P_{\\text{peak}}}{\\text{BW}_{\\text{mem}}}",
        variables: [
          { symbol: "P_{\\text{att}}, P_{\\text{peak}}", meaning: "Attainable and hardware-peak compute rates", unit: "GOPS (or GFLOPS)" },
          { symbol: "I_{\\text{op}}", meaning: "Kernel Operational Intensity (Ops / DRAM Byte)", unit: "Ops/Byte" },
          { symbol: "\\text{BW}_{\\text{mem}}", meaning: "Sustained off-chip memory bandwidth", unit: "GB/s" },
          { symbol: "I_{\\text{ridge}}", meaning: "Compute-to-memory transition intensity", unit: "Ops/Byte" },
        ],
      },
    ],
    derivationSteps: [
      "Compute hardware Ridge Point I_ridge = P_peak / BW_mem = 2,048 GOPS / 64 GB/s.",
      "Compare kernel intensity I_op = 8 Ops/Byte against I_ridge (8 < 32 → strictly memory-bound).",
      "Evaluate sloped memory roof P_att = I_op · BW_mem and compute ALU utilization P_att / P_peak.",
    ],
    workedExample: {
      title: "AI SoC Roofline Ridge Point & Memory-Bound Kernel Ceiling",
      given: "An AI SoC boasts P_peak = 2,048 GOPS (2.05 TOPS) paired with sustained LPDDR5 bandwidth BW_mem = 64.0 GB/s. It executes a convolutional kernel whose Operational Intensity is I_op = 8.0 Ops/Byte.",
      required: "Hardware Ridge Point I_ridge, attainable performance P_att, and percentage of peak compute ALU utilization.",
      formulaLatex: "I_{\\text{ridge}} = \\frac{2048}{64.0}, \\qquad P_{\\text{att}} = \\min(2048,\\; 8.0 \\times 64.0)",
      substitution: "I_ridge = 2048 / 64;  Memory-roof speed = 8.0 × 64.0",
      calculation: "I_ridge = 32.0 Ops/Byte;  P_att = min(2048, 512) = 512 GOPS;  Utilization = 512 / 2048 = 25.0%",
      finalAnswer: "Ridge Point = 32 Ops/Byte,  Attainable = 512 GOPS (25% peak utilization, memory-bound)",
      interpretation:
        "Three-quarters of the NPU sits starved waiting for DRAM; upgrading LPDDR5 to 256 GB/s OR tiling weights cleanly in SRAM to raise I_op ≥ 32 unlocks full 2,048 GOPS.",
    },
    applications: [
      "LLM autoregressive token generation (batch size = 1 matrix-vector multiply) has I_op ≈ 1–2 Ops/Byte—explaining why memory bandwidth GB/s determines tokens/sec far more than GPU TOPS!",
      "Operator fusion merges ReLU/LayerNorm activation steps cleanly in registers without writing intermediate tensors back out to off-chip DRAM.",
    ],
    commonMistakes: [
      "Including internal on-die SRAM scratchpad bytes inside I_op denominator instead of ONLY off-chip main memory traffic (the Roofline roof tracks the bottleneck bus!).",
      "Buying a 2× larger compute array when the workload sits memory-bound below I_ridge.",
    ],
    summary: [
      "The Roofline Model proves hardware speed is bounded by min(P_peak, I_op · BW_mem).",
      "Raising Operational Intensity above Ridge Point via tiling/fusion—or raising BW_mem via HBM—unlocks trapped compute performance.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch9-q1",
        type: "numerical",
        prompt: "A chip has peak compute 4,000 GFLOPS and 200 GB/s HBM bandwidth. What is its Roofline Ridge Point?",
        options: ["20 FLOPs/Byte", "0.05 FLOPs/Byte", "200 FLOPs/Byte"],
        correctIndex: 0,
        explanation: "I_ridge = P_peak / BW_mem = 4,000 / 200 = 20 FLOPs/Byte.",
        wrongReason: "Divide peak compute rate directly by memory bandwidth.",
        chapterRef: "ch-09-performance-and-throughput-analy",
      },
      {
        id: "soc-ch9-q2",
        type: "numerical",
        prompt: "On a chip with Ridge Point 20 FLOPs/Byte (BW = 200 GB/s, Peak = 4,000 GFLOPS), what maximum rate can a memory-bound kernel with I_op = 4 FLOPs/Byte achieve?",
        options: ["800 GFLOPS", "4,000 GFLOPS", "50 GFLOPS"],
        correctIndex: 0,
        explanation: "Since 4 < 20, P_att = I_op · BW = 4 × 200 = 800 GFLOPS.",
        wrongReason: "Memory-bound kernels hit the sloped ceiling I_op · BW_mem.",
        chapterRef: "ch-09-performance-and-throughput-analy",
      },
      {
        id: "soc-ch9-q3",
        type: "conceptual",
        prompt: "Why does 'operator fusion' (applying bias-add and ReLU directly on-chip before writing results out to DRAM) improve Roofline performance?",
        options: [
          "Eliminates redundant off-chip DRAM write/read round-trips, shrinking DRAM Bytes and shifting Operational Intensity I_op rightward",
          "Doubles DRAM pin clock speed",
          "Eliminates IEEE floating point",
        ],
        correctIndex: 0,
        explanation: "Cutting off-chip memory bytes directly boosts Ops/Byte without touching hardware.",
        wrongReason: "Every eliminated DRAM round-trip increases effective Operational Intensity.",
        chapterRef: "ch-09-performance-and-throughput-analy",
      },
      {
        id: "soc-ch9-q4",
        type: "mcq",
        prompt: "If a workload is ALREADY squarely Compute-Bound (I_op = 80 > I_ridge = 20), which hardware upgrade delivers actual speedup?",
        options: [
          "Increasing compute peak (more MACs/cores or higher clock frequency)",
          "Doubling external DRAM bandwidth alone",
          "Enlarging the off-chip SD card",
        ],
        correctIndex: 0,
        explanation: "Above I_ridge, you sit pinned against the flat horizontal compute roof—extra DRAM bandwidth goes unused.",
        wrongReason: "Determine which roof touches your kernel's vertical I_op line first!",
        chapterRef: "ch-09-performance-and-throughput-analy",
      },
      {
        id: "soc-ch9-q5",
        type: "application",
        prompt: "Why is single-batch LLM token generation (batch = 1) overwhelmingly memory-bandwidth bound on modern GPUs?",
        options: [
          "Every token reads billions of weight parameters from DRAM once while performing only ~2 MAC ops per parameter (I_op ≈ 1–2 ≪ I_ridge)",
          "GPUs refuse to multiply matrices when batch = 1",
          "Text tokens consume negative bytes",
        ],
        correctIndex: 0,
        explanation: "With batch = 1, huge weight matrices enjoy zero cross-sample reuse, pinning Operational Intensity near ~2 Ops/Byte far below typical 100+ Ridge Points.",
        wrongReason: "Batching multiple prompts raises reuse proportionally to batch size B, climbing rightward up the Roofline!",
        chapterRef: "ch-09-performance-and-throughput-analy",
      },
    ],
    references: [
      "Williams, S., Waterman, A., & Patterson, D. Roofline: An Insightful Visual Performance Model for Multicore Architectures.",
      "Hennessy, J. L., & Patterson, D. A. Computer Architecture: A Quantitative Approach.",
    ],
    furtherExploration: "Proceed to Chapter 10 to optimize full-chip Area, Power, and Performance jointly using DVFS and Energy-Delay metrics.",
  },
  {
    id: "ch-10-area-power-and-performance-optim",
    number: 10,
    title: "Area, Power and Performance Optimization",
    readingMinutes: 16,
    badgeTitle: "PRINCIPAL PPA ARCHITECT",
    introduction: {
      overview:
        "Peak chip design closes with holistic Area-Power-Performance (PPA) Pareto optimization—choosing Dynamic Voltage and Frequency Scaling (DVFS) operating curves and joint Energy-Delay Product (EDP) metrics to deliver maximum computational work per battery Joule without missing real-time deadlines.",
      whyItMatters:
        "Minimizing energy alone encourages running ultra-slowly at 10 MHz (unacceptable lag), while maximizing speed burns extreme CV²f heat; Energy-Delay Product (EDP = E · T) locates the exact engineering sweet spot.",
      realWorldConnection:
        "Smartphone and datacenter SoC firmware runs closed-loop DVFS governors adjusting PLL frequencies and PMIC voltages every millisecond along calibrated Pareto V-f tables.",
      prerequisites: "Chapter 8 thermal limits, Chapter 9 Roofline speed, and Course 02 CMOS dynamic power.",
    },
    prerequisiteBridge:
      "Completes Course 08 by unifying silicon area/yield (Ch. 6–7), thermal TDP (Ch. 8), and performance (Ch. 9) through DVFS V²f scaling and Energy-Delay optimization.",
    equationIds: ["SOC-DVFS-001"],
    labPredictionPrompt:
      "Calculate both dynamic power savings AND energy-per-task savings when scaling a core cleanly from (1.00 V, 2.40 GHz, 12.0 W) down to (0.75 V, 1.60 GHz).",
    learningObjectives: [
      "Define Energy-per-Task E_task = P · T_exec, Energy-Delay Product EDP = E_task · T_exec, and ED²P.",
      "Compute dynamic power reduction under DVFS (P_new / P_old = (V_2/V_1)² · (f_2/f_1)) vs. energy-per-task reduction (V_2/V_1)².",
      "Navigate PPA Pareto frontiers across architectural choices: widening parallel low-voltage lanes vs. cranking single-lane frequency.",
      "Synthesize full-chip trade-offs balancing die area cost, TDP thermal margin, and workload throughput.",
    ],
    foundationalConcepts: [
      "Energy vs. Power Distinction: running at half clock frequency at the SAME voltage cuts Power in half yet takes twice as long—leaving total Energy-per-Task unchanged! Dropping Voltage V is mandatory to cut Joules per task.",
      "Voltage-Scaled Parallelism: splitting one core at (1.0 V, f) into two parallel half-speed cores at (0.65 V, 0.5 f) sustains identical total throughput while slashing energy by (0.65)² = 42%!",
      "Energy-Delay Product (EDP = E · T): penalizes both wasteful energy and sluggish runtime equally, guiding balanced DVFS tuning.",
    ],
    detailedTheory: [
      {
        heading: "DVFS Power vs. Energy-Per-Task Physics",
        body: "For a fixed task executing N_cycles clock cycles at power P_dyn = α C_eff V² f over runtime T = N_cycles / f, total dynamic Energy consumed is E_task = P_dyn · T = N_cycles α C_eff V². Clock frequency f cancels cleanly out of Energy! Slowing clocks without lowering V saves zero battery capacity (aside from cooling relief); lowering V alongside f drops Energy quadratically as V² while cutting instantaneous Power nearly cubically (since f scales roughly with V − Vth).",
        assumptions: "Dynamic switching energy dominates static subthreshold leakage over the active workload window.",
      },
      {
        heading: "Full-Chip Pareto Trade-Offs and Multicore Leverage",
        body: "Every architectural lever sits on a Pareto frontier trading Area, Power, and Performance: upsizing transistors gains speed at huge area/power cost; adding SRAM cache saves external DRAM energy at silicon area cost; duplicating low-voltage parallel accelerators slashes energy per task at die-area cost. Selecting the knee of the Pareto frontier where marginal performance/Watt peaks defines master chip architecture.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 10.1 — Pareto PPA curve illustrating cubic DVFS power drop and parallel low-voltage core energy savings.",
    },
    equations: [
      {
        label: "DVFS Power Scaling, Energy-per-Task & Energy-Delay Product",
        latex: "\\frac{P_{\\text{new}}}{P_{\\text{old}}} = \\left(\\frac{V_2}{V_1}\\right)^2 \\frac{f_2}{f_1}, \\qquad \\frac{E_{\\text{task,new}}}{E_{\\text{task,old}}} = \\left(\\frac{V_2}{V_1}\\right)^2, \\qquad \\text{EDP} = E_{\\text{task}} \\cdot T_{\\text{exec}}",
        variables: [
          { symbol: "V_1, V_2", meaning: "Nominal and DVFS-scaled supply voltages", unit: "V" },
          { symbol: "f_1, f_2", meaning: "Nominal and DVFS-scaled clock frequencies", unit: "Hz" },
          { symbol: "E_{\\text{task}}", meaning: "Total energy consumed completing fixed workload", unit: "J" },
          { symbol: "\\text{EDP}", meaning: "Energy-Delay Product figure of merit", unit: "J·s" },
        ],
      },
    ],
    derivationSteps: [
      "Compute voltage scaling squared ratio (0.75 / 1.00)² = 0.5625 (this immediately gives energy-per-task ratio!).",
      "Multiply 0.5625 by frequency scaling ratio (1.60 / 2.40 = 0.6667) to find instantaneous power ratio.",
      "Multiply P_old = 12.0 W by power ratio and compare Energy-Delay Product EDP ratio (0.5625 × 1.50 = 0.844×, a net EDP improvement!).",
    ],
    workedExample: {
      title: "SoC Cluster DVFS Power, Energy-per-Task, and EDP Scaling",
      given: "Nominal high-performance point operates at V_1 = 1.00 V, f_1 = 2.40 GHz drawing P_1 = 12.0 W dynamic power. DVFS efficiency point scales down to V_2 = 0.75 V, f_2 = 1.60 GHz executing the same fixed instruction workload.",
      required: "New dynamic power P_2 (W), percentage power reduction, percentage energy-per-task savings, and relative EDP change.",
      formulaLatex: "P_2 = 12.0 \\left(\\frac{0.75}{1.00}\\right)^2 \\left(\\frac{1.60}{2.40}\\right), \\qquad \\frac{E_2}{E_1} = \\left(\\frac{0.75}{1.00}\\right)^2",
      substitution: "(V_2/V_1)² = 0.5625;  f_2/f_1 = 2/3 = 0.6667;  Runtime ratio T_2/T_1 = f_1/f_2 = 1.50",
      calculation: "P_2 = 12.0 × 0.5625 × 0.6667 = 4.50 W (−62.5% power);  E_2/E_1 = 0.5625 (−43.75% energy);  EDP_2/EDP_1 = 0.5625 × 1.50 = 0.8438 (−15.6% EDP)",
      finalAnswer: "P_2 = 4.50 W (−62.5% power),  Energy −43.8%,  EDP improved 15.6%",
      interpretation:
        "Sacrificing 33% clock speed unlocks a 25% supply voltage cut, slashing instantaneous heat by 62.5%, nearly halving battery drain per task, and even beating baseline EDP cleanly.",
    },
    applications: [
      "Race-to-Idle vs. Pace-Slowly: when leakage power is high, finishing quickly at slightly higher voltage and entering zero-leakage deep power-gating can beat running ultra-slowly if leakage energy ∫P_leak dt outweighs V² savings!",
      "Big.LITTLE heterogeneous schedulers migrate background threads onto physically smaller, narrower low-Vth efficiency cores instead of merely throttling a huge wide out-of-order core.",
    ],
    commonMistakes: [
      "Expecting clock-frequency throttling ALONE (without lowering PMIC voltage V) to save dynamic battery Joules per task (E_dyn depends only on V², not f!).",
      "Running so low in voltage/frequency that static leakage energy P_leak · T_exec balloons as execution time T_exec stretches out.",
    ],
    summary: [
      "Dynamic power drops as V² f while dynamic energy per workload drops strictly as V².",
      "Balanced SoC architecture navigates Area, Power, Thermal TDP, Roofline Throughput, and EDP jointly across the PPA Pareto frontier.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch10-q1",
        type: "numerical",
        prompt: "If you cut a core's clock frequency in half (from 2.0 GHz to 1.0 GHz) while keeping supply voltage V_DD UNCHANGED at 1.0 V, what happens to dynamic Energy per fixed task (neglecting leakage)?",
        options: [
          "Stays unchanged (0% dynamic energy savings, though instantaneous Power halves)",
          "Drops by 50%",
          "Drops by 75%",
        ],
        correctIndex: 0,
        explanation: "Half power burning for twice as long leaves total Joules E = P · T unchanged unless V_DD also lowers!",
        wrongReason: "Always separate instantaneous Watts (P) from integrated Joules (E = P·T).",
        chapterRef: "ch-10-area-power-and-performance-optim",
      },
      {
        id: "soc-ch10-q2",
        type: "numerical",
        prompt: "Scaling voltage from 1.2 V down to 0.6 V reduces dynamic energy per fixed task by what factor?",
        options: ["4× reduction (75% saved)", "2× reduction", "8× reduction"],
        correctIndex: 0,
        explanation: "E ∝ V² → (0.6 / 1.2)² = 0.25 (75% energy saved!).",
        wrongReason: "Dynamic energy scales quadratically with voltage.",
        chapterRef: "ch-10-area-power-and-performance-optim",
      },
      {
        id: "soc-ch10-q3",
        type: "conceptual",
        prompt: "Why can 'Race-to-Idle' (finishing fast and entering deep sleep) actually use LESS total battery energy than running very slowly at sub-threshold voltage?",
        options: [
          "At ultra-low clock speeds, long execution times accumulate huge static leakage energy ∫P_leak dt that exceeds dynamic V² savings",
          "Fast clocks generate electricity",
          "Sleep mode draws 10× more current than active cores",
        ],
        correctIndex: 0,
        explanation: "Total energy = E_dyn + P_leak · T_exec; below optimal minimum-energy point, stretching T_exec inflates leakage Joules!",
        wrongReason: "Consider both dynamic AND static leakage integration over runtime T_exec.",
        chapterRef: "ch-10-area-power-and-performance-optim",
      },
      {
        id: "soc-ch10-q4",
        type: "mcq",
        prompt: "How does replacing one fast 1.0 V core (throughput 1×) with two parallel half-speed 0.65 V cores (throughput 2 × 0.5 = 1×) affect dynamic energy?",
        options: [
          "Cuts dynamic energy per task to (0.65)² = 42.3% at identical total throughput, trading extra silicon area",
          "Doubles dynamic energy",
          "Halves total throughput",
        ],
        correctIndex: 0,
        explanation: "Classic Chandrakasan/Brodersen parallel voltage-scaling principle trades cheap silicon area for huge V² energy savings.",
        wrongReason: "Two parallel lanes restore full throughput cleanly while preserving lower voltage V².",
        chapterRef: "ch-10-area-power-and-performance-optim",
      },
      {
        id: "soc-ch10-q5",
        type: "application",
        prompt: "Which metric directly penalizes solutions that save energy solely by becoming unacceptably slow?",
        options: [
          "Energy-Delay Product (EDP = E_task · T_exec)",
          "Raw peak clock frequency",
          "Peak TDP alone",
        ],
        correctIndex: 0,
        explanation: "Multiplying Energy by Execution Delay rejects degenerate ultra-slow operating points while balancing battery life and responsiveness.",
        wrongReason: "EDP (and ED²P) captures joint efficiency and speed cleanly.",
        chapterRef: "ch-10-area-power-and-performance-optim",
      },
    ],
    references: [
      "Hennessy, J. L., & Patterson, D. A. Computer Architecture: A Quantitative Approach.",
      "Rabaey, J. M., Chandrakasan, A., & Nikolic, B. Digital Integrated Circuits.",
    ],
    furtherExploration:
      "Continue to LAB-08 Chip Architect to place CPU, NPU, Cache, and I/O blocks on an interactive 3D SoC die and evaluate real-time area, power, and thermal density.",
  },
];
