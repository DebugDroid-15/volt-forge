import { ChapterContent } from "@/types/learning";

export const MEMORY_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-one-transistor-one-capacitor-dra",
    number: 6,
    title: "One-Transistor One-Capacitor DRAM",
    readingMinutes: 16,
    badgeTitle: "DRAM CHARGE-SHARING ENGINEER",
    introduction: {
      overview:
        "Unlike SRAM, a 1T1C DRAM bitcell has no active amplifier—merely one NMOS access switch dumping passive capacitor charge directly onto a long parasitic bitline, making every DRAM Read fundamentally destructive and requiring wordline voltage boosting above VDD.",
      whyItMatters:
        "If the wordline stays at plain VDD, NMOS threshold voltage drop V_th cuts stored logic-'1' voltage sharply, starving the bitline sense amplifier of signal swing.",
      realWorldConnection:
        "Every DDR DRAM chip generates an on-die boosted supply V_PP ≥ VDD + V_th_body (~2.5 V on 1.2 V DDR4) solely to drive wordlines cleanly so full VDD stores onto C_cell.",
      prerequisites: "Chapter 5 DRAM capacitor C_cell and Course 02 Chapter 9 NMOS pass-transistor threshold drop.",
    },
    prerequisiteBridge:
      "Applies Chapter 5 C_cell charge and Course 02 Chapter 9 body-effect V_th drop directly to DRAM charge conservation during Read and boosted V_PP during Write.",
    equationIds: ["MEM-1T1C-001"],
    labPredictionPrompt:
      "Compute the tiny differential voltage swing ΔV_BL produced when a 28 fF cell shares charge onto a 140 fF bitline precharged to VDD/2 = 0.60 V.",
    learningObjectives: [
      "Derive exact charge-sharing bitline voltage swing ΔV_BL = ±(V_DD / 2) · C_cell / (C_cell + C_BL).",
      "Explain why DRAM bitlines precharge strictly to V_DD / 2 (giving symmetric + and − swings relative to a dummy/reference bitline).",
      "Calculate required boosted wordline voltage V_PP = V_DD + V_th(V_SB = V_DD) to restore full logic-'1' charge without V_th loss.",
      "Explain why every 1T1C DRAM Read is destructive and MUST be followed immediately by active sense-amp write-back restore.",
    ],
    foundationalConcepts: [
      "Destructive Charge Sharing: connecting C_cell (at 0 or VDD) onto C_BL (at VDD/2) equalizes both capacitors at V_BL_final = VDD/2 ± ΔV_BL, erasing the original full 0/VDD voltage inside the cell!",
      "VDD/2 Precharge Symmetry: provides equal +ΔV_BL for logic '1' and −ΔV_BL for logic '0' against an untouched companion reference bitline resting at VDD/2.",
      "Wordline Bootstrapping (V_PP): because writing '1' puts source = storage node approaching VDD while substrate body stays grounded, body effect raises V_th; driving WL to V_PP ≥ VDD + V_th(body) eliminates threshold loss.",
    ],
    detailedTheory: [
      {
        heading: "Charge Conservation and Bitline Signal Swing",
        body: "Before wordline activation, bitline pair BL and /BL equalizes cleanly to V_pre = V_DD / 2, holding bitline charge C_BL (V_DD/2). Meanwhile C_cell holds V_cell = V_DD ('1') or 0 ('0'). Raising WL opens the access NMOS, conserving total charge Q_total = C_BL (V_DD/2) + C_cell V_cell = (C_BL + C_cell) V_final. Solving for V_final − (V_DD/2) yields ΔV_BL = ± (V_DD / 2) · [C_cell / (C_cell + C_BL)]. Because C_BL is typically 4×–8× larger than C_cell, swing shrinks down to ~60–150 mV!",
        assumptions: "Complete charge equilibration before sense amplifier enable with zero leakage during microsecond access.",
      },
      {
        heading: "Threshold Loss and Wordline Boosting V_PP",
        body: "If WL rose only to V_DD = 1.20 V during Write-'1', current would choke off completely once the cell node reached V_DD − V_th(V_SB) ≈ 0.65 V! Losing nearly half the storage voltage cuts Read ΔV_BL catastrophically. On-chip charge pumps therefore generate boosted wordline supply V_PP ≥ V_DD + V_th(body) + margin (~1.8–2.5 V) so the pass-FET stays comfortably in linear triode all the way up to full 1.20 V.",
      },
    ],
    diagram: {
      kind: "memory-cell",
      caption: "Figure 6.1 — 1T1C charge-sharing circuit producing small ±ΔV_BL offset around VDD/2 before active full-rail restore.",
    },
    equations: [
      {
        label: "1T1C Bitline Charge-Sharing Swing & Wordline Boost",
        latex: "\\Delta V_{BL} = \\pm \\frac{V_{DD}}{2}\\left(\\frac{C_{\\text{cell}}}{C_{\\text{cell}} + C_{BL}}\\right), \\qquad V_{PP} \\ge V_{DD} + V_{th}(V_{SB} = V_{DD})",
        variables: [
          { symbol: "\\Delta V_{BL}", meaning: "Differential bitline voltage shift for '1' (+) or '0' (−)", unit: "V (or mV)" },
          { symbol: "C_{\\text{cell}}, C_{BL}", meaning: "Cell capacitor and total bitline parasitic capacitance", unit: "fF" },
          { symbol: "V_{PP}", meaning: "Boosted wordline activation voltage", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Sum initial charges before WL turns ON: Q_init = C_BL (V_DD/2) + C_cell V_cell.",
      "Equate to shared post-WL charge (C_BL + C_cell) V_final and subtract V_DD/2.",
      "Factor out (V_cell − V_DD/2) = ±V_DD/2 to obtain ΔV_BL = ±(V_DD/2) · C_cell / (C_cell + C_BL).",
    ],
    workedExample: {
      title: "DRAM Read Swing and Wordline Bootstrap Calculation",
      given: "1T1C array has V_DD = 1.20 V (precharged to V_DD/2 = 0.60 V), C_cell = 28.0 fF, bitline capacitance C_BL = 140.0 fF, and body-affected access V_th(V_SB = 1.2 V) = 0.55 V.",
      required: "Read bitline voltage swing ±ΔV_BL and minimum boosted wordline voltage V_PP for full-VDD write-back.",
      formulaLatex: "\\Delta V_{BL} = \\pm 0.60 \\cdot \\frac{28.0}{28.0 + 140.0}, \\qquad V_{PP,\\min} = 1.20 + 0.55",
      substitution: "ΔV_BL = ±0.60 × (28 / 168);  V_PP,min = 1.20 + 0.55",
      calculation: "28 / 168 = 1/6 = 0.1667 → ΔV_BL = ±0.60 × 0.1667 = ±100.0 mV;  V_PP,min = 1.75 V (typically 1.9–2.1 V with margin)",
      finalAnswer: "ΔV_BL = ±100.0 mV (0.70 V for '1', 0.50 V for '0'),  V_PP ≥ 1.75 V",
      interpretation:
        "Just 100 mV distinguishes '1' from '0' on the bitline before sense amplification fires and restores the cell back to full 1.20 V or 0.00 V.",
    },
    applications: [
      "Open vs. Folded Bitline topologies arrange reference /BL wires either across adjacent sub-arrays (6 F² open) or parallel side-by-side (8 F² folded for common-mode noise rejection).",
      "Cutting bitlines shorter via segmented local sense amps reduces C_BL to boost ΔV_BL.",
    ],
    commonMistakes: [
      "Forgetting the factor of 1/2 (using V_DD instead of V_DD/2) when bitlines are precharged to V_DD/2.",
      "Designing wordline drivers using V_DD without boosted V_PP, cutting stored '1' voltage down to ~VDD − V_th and halving signal swing.",
    ],
    summary: [
      "DRAM reads transfer charge passively onto precharged V_DD/2 bitlines, yielding small ±ΔV_BL swings proportional to C_cell / (C_cell + C_BL).",
      "Boosted V_PP wordlines restore full logic '1' levels after destructive reads without NMOS threshold loss.",
    ],
    knowledgeCheck: [
      {
        id: "mem-ch6-q1",
        type: "numerical",
        prompt: "If V_DD = 1.0 V (BL precharged to 0.50 V), C_cell = 20 fF, and C_BL = 180 fF, what is the Read differential bitline swing ΔV_BL?",
        options: ["±50 mV", "±100 mV", "±10 mV"],
        correctIndex: 0,
        explanation: "ΔV_BL = ±0.50 × [20 / (20 + 180)] = ±0.50 × 0.10 = ±0.050 V = ±50 mV.",
        wrongReason: "Include C_cell inside the denominator (C_cell + C_BL = 200 fF).",
        chapterRef: "ch-06-one-transistor-one-capacitor-dra",
      },
      {
        id: "mem-ch6-q2",
        type: "conceptual",
        prompt: "Why is reading a 1T1C DRAM bitcell considered 'destructive'?",
        options: [
          "Charge sharing pulls the cell voltage near V_DD/2, erasing the full '1'/'0' distinction until the sense amplifier actively restores it",
          "Reading melts the storage capacitor permanently",
          "Access FET shorts VDD to GND continuously",
        ],
        correctIndex: 0,
        explanation: "Once C_cell connects to C_BL, the original stored 0 or VDD voltage drops to V_DD/2 ± ΔV_BL and must be written back by the sense amp.",
        wrongReason: "Restore happens automatically every time a DRAM row activates.",
        chapterRef: "ch-06-one-transistor-one-capacitor-dra",
      },
      {
        id: "mem-ch6-q3",
        type: "mcq",
        prompt: "What happens if you try to write logic '1' (BL = 1.2 V) into a DRAM cell while driving the wordline only to V_DD = 1.2 V (V_th = 0.5 V, no V_PP boost)?",
        options: [
          "The storage capacitor stops charging around 0.7 V instead of 1.2 V due to NMOS source-follower threshold drop",
          "The capacitor charges up to 2.4 V",
          "The cell writes instantly in 1 ps",
        ],
        correctIndex: 0,
        explanation: "As storage node V_S approaches V_WL − V_th, the pass transistor cuts off.",
        wrongReason: "Wordline boost V_PP ≥ VDD + V_th overcomes NMOS threshold cutoff.",
        chapterRef: "ch-06-one-transistor-one-capacitor-dra",
      },
      {
        id: "mem-ch6-q4",
        type: "conceptual",
        prompt: "Why are DRAM bitlines equalized to V_DD / 2 instead of VDD before reading?",
        options: [
          "Provides symmetric ±ΔV_BL swings for both '1' and '0' and halves dynamic bitline charging energy",
          "Eliminates sense amplifiers completely",
          "Prevents holes from flowing",
        ],
        correctIndex: 0,
        explanation: "Precharging to VDD/2 gives identical sense margin polarity for both binary states without needing separate V_ref dummy cells.",
        wrongReason: "SRAM precharges to VDD to protect 6T Read stability; DRAM precharges to VDD/2 for symmetric charge sharing.",
        chapterRef: "ch-06-one-transistor-one-capacitor-dra",
      },
      {
        id: "mem-ch6-q5",
        type: "application",
        prompt: "To double DRAM bitline signal swing ΔV_BL without altering C_cell or V_DD, what array architectural change helps most?",
        options: [
          "Split long bitlines into shorter sub-arrays with local sense amplifiers (cutting C_BL roughly in half)",
          "Double row length to add more cells per bitline",
          "Lower V_PP below V_DD",
        ],
        correctIndex: 0,
        explanation: "Reducing cells attached per bitline cuts C_BL directly, raising C_cell / (C_cell + C_BL).",
        wrongReason: "Shorter bitlines reduce parasitic C_BL at the cost of extra sub-array sense-amp stripes.",
        chapterRef: "ch-06-one-transistor-one-capacitor-dra",
      },
    ],
    references: [
      "Keeth, B., Baker, R. J., Johnson, B., & Lin, F. DRAM Circuit Design.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 7 to design the cross-coupled differential sense amplifiers and RC-balanced wordlines/bitlines that amplify these millivolt swings.",
  },
  {
    id: "ch-07-wordlines-bitlines-and-sense-amp",
    number: 7,
    title: "Wordlines, Bitlines and Sense Amplifiers",
    readingMinutes: 17,
    badgeTitle: "SENSE AMPLIFIER ARCHITECT",
    introduction: {
      overview:
        "Once a wordline wakes a row of cells, tiny 50–150 mV signals appear across huge capacitive bitlines. Rather than waiting passively for full rail discharge, cross-coupled differential Sense Amplifiers regenerate that tiny seed exponentially into full rail-to-rail logic.",
      whyItMatters:
        "Sense amplifier input offset voltage ΔV_offset (caused by transistor V_th mismatch) subtracts directly from available signal swing—setting the ultimate reliability limit of memory density.",
      realWorldConnection:
        "Modern SRAM and DRAM arrays interleave Sense Amplifier offset-cancellation cycles and hierarchical copper-shunted polysilicon wordlines ('strapped wordlines') to meet nanosecond access budgets.",
      prerequisites: "Chapter 6 bitline swing ΔV_BL and Course 04 Chapter 2 distributed RC wire delay.",
    },
    prerequisiteBridge:
      "Couples Chapter 6's differential ±ΔV_BL input directly into positive-feedback sense-amplifier regeneration dynamics τ_SA = C_BL / g_m,eff and offset margin subtraction.",
    equationIds: ["MEM-SA-001"],
    labPredictionPrompt:
      "Calculate how fast a cross-coupled latch sense amplifier regenerates an initial 50 mV net differential voltage up to 500 mV when C_BL = 60 fF and g_m,eff = 120 µS.",
    learningObjectives: [
      "Explain why polysilicon gate wordlines require periodic upper-metal ('strapped') shunts to cut RC delay across wide rows.",
      "Analyze cross-coupled CMOS latch differential Sense Amplifiers (SAN + SAP) and their exponential positive-feedback growth.",
      "Calculate sense amplification delay t_sense = (C_BL / g_m,eff) · ln(ΔV_target / ΔV_net).",
      "Incorporate transistor threshold mismatch ΔV_offset cleanly when sizing minimum readable bitline differential.",
    ],
    foundationalConcepts: [
      "Positive Feedback Exponential Gain: while closed-loop inverters sit biased near midpoint VM, any tiny imbalance ΔV_0 grows exponentially as ΔV(t) = ΔV_0 · exp(t / τ_SA) where τ_SA = C_BL / g_m,eff.",
      "Net Sense Margin (ΔV_net = ΔV_signal − ΔV_offset): if random threshold mismatch exceeds raw bitline signal, the sense amplifier latches to the wrong bit!",
      "Strapped Metal Wordlines: high-sheet-resistance poly wordlines are tied periodically via contacts to low-resistance M2/M3 copper lines running in parallel overhead.",
    ],
    detailedTheory: [
      {
        heading: "Cross-Coupled Sense Amplifier Dynamics",
        body: "A standard CMOS latch-type sense amplifier wires two cross-coupled inverters directly across BL and /BL gated by tail switches SAN (to GND) and SAP (to VDD), initially equalized by a pass FET. As soon as differential voltage ΔV_0 = ΔV_signal − ΔV_offset builds above mismatch margin, the wordline (in SRAM) or isolate pass-switch turns off or isolates heavy bitlines while SAN/SAP fire: small-signal nodal KCL gives C_SA (dΔV/dt) = +g_m,eff ΔV → ΔV(t) = ΔV_0 exp(t / τ_SA), solving to t_sense = (C_SA / g_m,eff) ln(ΔV_target / ΔV_0).",
        assumptions: "Small-signal linear latch regeneration regime prior to hard rail saturation.",
      },
      {
        heading: "Hierarchical Wordline Strapping & Bitline Isolation",
        body: "Because wordlines form transistor gates directly in polysilicon or thin tungsten (~5–20 Ω/sq), a 1,024-cell row spans hundreds of micrometers with unacceptable distributed RC delay (Course 04 Ch. 2). Shunting that poly wordline every 32–64 cells up to an overlying M2/M3 track—or splitting global wordlines into buffered local sub-wordline drivers—slashes wordline skew by >10×. Similarly, isolation switches disconnect long bitline capacitance C_BL from internal sense nodes C_SA right as SAN fires.",
      },
    ],
    diagram: {
      kind: "memory-cell",
      caption: "Figure 7.1 — Cross-coupled differential CMOS latch Sense Amplifier regenerating millivolt bitline split to full rails.",
    },
    equations: [
      {
        label: "Sense Amplifier Regeneration Time & Net Margin",
        latex: "\\tau_{SA} = \\frac{C_{eff}}{g_{m,\\text{eff}}}, \\qquad t_{\\text{sense}} = \\tau_{SA}\\,\\ln\\!\\left(\\frac{\\Delta V_{\\text{target}}}{\\Delta V_{\\text{signal}} - \\Delta V_{\\text{offset}}}\\right)",
        variables: [
          { symbol: "C_{eff}", meaning: "Effective capacitive load at sense latch nodes (C_BL or isolated C_SA)", unit: "fF" },
          { symbol: "g_{m,\\text{eff}}", meaning: "Cross-coupled inverter effective transconductance", unit: "µS (A/V)" },
          { symbol: "\\Delta V_{\\text{offset}}", meaning: "Worst-case 6σ input threshold mismatch offset", unit: "mV" },
        ],
      },
    ],
    derivationSteps: [
      "Subtract worst-case input-referred offset ΔV_offset from raw bitline differential ΔV_signal to find guaranteed net seed ΔV_net.",
      "Compute regeneration time constant τ_SA = C_eff / g_m,eff.",
      "Integrate exponential divergence ΔV(t) = ΔV_net exp(t / τ_SA) up to logic swing ΔV_target = 500 mV.",
    ],
    workedExample: {
      title: "Sense Amplifier Offset Margin & Exponential Regeneration Delay",
      given: "An SRAM/DRAM sense amplifier has effective sense-node capacitance C_eff = 60.0 fF, transconductance g_m,eff = 120 µS (1.2 × 10⁻⁴ A/V), raw bitline swing ΔV_signal = 90.0 mV, and 6σ mismatch offset ΔV_offset = 40.0 mV.",
      required: "Regeneration time constant τ_SA, net seed voltage ΔV_net, and time t_sense to amplify up to ΔV_target = 500 mV.",
      formulaLatex: "\\tau_{SA} = \\frac{60\\times 10^{-15}}{120\\times 10^{-6}}, \\qquad t_{\\text{sense}} = \\tau_{SA}\\ln\\!\\left(\\frac{500}{90 - 40}\\right)",
      substitution: "τ_SA = 0.50 ns;  ΔV_net = 90 − 40 = 50.0 mV;  Ratio = 500 / 50 = 10",
      calculation: "t_sense = 0.50 ns × ln(10) = 0.50 × 2.3026 = 1.151 ns",
      finalAnswer: "τ_SA = 0.50 ns,  ΔV_net = 50 mV,  t_sense = 1.15 ns",
      interpretation:
        "Even a large 10× amplification takes just 2.3 time constants (1.15 ns), whereas waiting passively for C_BL to discharge full-rail through a tiny bitcell would burn 10+ ns!",
    },
    applications: [
      "Timing dummy replicas ('tracking cells') delay the Sense Amplifier Enable (SAE) strobe across PVT corners so SAE fires right after ΔV_signal exceeds ΔV_offset—neither too early (mis-read) nor too late (wasted access time).",
      "Offset-canceling sense amplifiers store V_th mismatch onto coupling capacitors during precharge to drop effective ΔV_offset below 10 mV.",
    ],
    commonMistakes: [
      "Firing the Sense Amplifier Enable (SAE) too early before ΔV_signal clears ΔV_offset, causing random bit flips.",
      "Sizing tiny minimum-area sense-amp transistors—random mismatch σ_Vth scales inversely as 1/√(W·L), so small sense amps actually require LARGER area for low offset!",
    ],
    summary: [
      "Cross-coupled latch sense amplifiers accelerate small millivolt splits exponentially into full logic swings.",
      "Minimum required bitline swing must strictly exceed worst-case 6σ sense-amp offset, while metal-strapped wordlines minimize row RC skew.",
    ],
    knowledgeCheck: [
      {
        id: "mem-ch7-q1",
        type: "numerical",
        prompt: "If τ_SA = 0.40 ns and a sense amp needs to amplify net seed ΔV_net = 25 mV by e³× (up to ~502 mV), what is t_sense?",
        options: ["1.20 ns", "0.40 ns", "4.00 ns"],
        correctIndex: 0,
        explanation: "t_sense = τ_SA · ln(e³) = 0.40 ns × 3 = 1.20 ns.",
        wrongReason: "Multiply τ_SA by natural logarithm ln(ΔV_target / ΔV_net).",
        chapterRef: "ch-07-wordlines-bitlines-and-sense-amp",
      },
      {
        id: "mem-ch7-q2",
        type: "conceptual",
        prompt: "Why do memory designers intentionally draw sense-amplifier differential-pair transistors MUCH wider/longer (larger W·L) than logic gates?",
        options: [
          "Pelgrom's mismatch law (σ_Vth ∝ 1/√(W·L)) lowers input offset ΔV_offset, preventing false reads",
          "Larger W·L increases parasitic bitline capacitance deliberately",
          "Smaller transistors cannot conduct DC current",
        ],
        correctIndex: 0,
        explanation: "Larger gate area averages out random dopant fluctuations, cutting 6σ mismatch offset dramatically.",
        wrongReason: "Remember Pelgrom's Law for analog/memory differential matching.",
        chapterRef: "ch-07-wordlines-bitlines-and-sense-amp",
      },
      {
        id: "mem-ch7-q3",
        type: "mcq",
        prompt: "What happens if Sense Amplifier Enable (SAE) pulses TOO EARLY after WL activation?",
        options: [
          "Bitline split hasn't exceeded ΔV_offset yet, causing random mismatch noise to flip the read outcome",
          "Cell capacitor expands permanently",
          "Supply voltage doubles",
        ],
        correctIndex: 0,
        explanation: "SAE must wait long enough for ΔV_signal > ΔV_offset across slow PVT corners.",
        wrongReason: "Replica bitline delay lines automatically track wordline/cell speed to trigger SAE safely.",
        chapterRef: "ch-07-wordlines-bitlines-and-sense-amp",
      },
      {
        id: "mem-ch7-q4",
        type: "conceptual",
        prompt: "How does isolating the heavy bitline pair from the small sense-amp latch right as SAE turns ON speed up sensing?",
        options: [
          "Cuts effective capacitance C_eff from ~150 fF down to ~15 fF, slashing τ_SA = C_eff/g_m by ~10×",
          "Doubles threshold voltage Vth",
          "Eliminates the need for precharge",
        ],
        correctIndex: 0,
        explanation: "Once the seed enters the latch, the latch no longer has to slew the entire long bitline capacitance during regeneration.",
        wrongReason: "Notice τ_SA scales linearly with capacitive load attached to the regenerating nodes.",
        chapterRef: "ch-07-wordlines-bitlines-and-sense-amp",
      },
      {
        id: "mem-ch7-q5",
        type: "application",
        prompt: "Why do SRAM macros strap polysilicon wordlines periodically to an overhead parallel copper Metal layer?",
        options: [
          "To lower distributed wordline RC delay across wide rows so far-end cells turn on nearly simultaneously with near-end cells",
          "To increase cell capacitance",
          "To erase stored bits cleanly",
        ],
        correctIndex: 0,
        explanation: "Copper has ~100× lower sheet resistance than polysilicon, preventing far-end cells from lagging behind SAE.",
        wrongReason: "Wordline RC delay scales as r_w c_w L² (Course 04 Ch. 2).",
        chapterRef: "ch-07-wordlines-bitlines-and-sense-amp",
      },
    ],
    references: [
      "Keeth, B., Baker, R. J., Johnson, B., & Lin, F. DRAM Circuit Design.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 8 to sequence complete Read, Write, and Row-Activate/Precharge timing cycles cleanly.",
  },
  {
    id: "ch-08-read-and-write-operations",
    number: 8,
    title: "Read and Write Operations",
    readingMinutes: 15,
    badgeTitle: "MEMORY TIMING CONTROLLER",
    introduction: {
      overview:
        "Complete Read and Write transactions orchestrate exact non-overlapping signal handshakes: equalization/precharge release, row wordline activation, sense-amp latching, column CAS bursts, write-driver override, and precharge recovery.",
      whyItMatters:
        "Modern SDRAM performance hinges dramatically on whether sequential memory requests hit inside an already-open DRAM sense-amp row buffer ('Row Hit' ≈ t_CL) or force a full Precharge + Activate miss cycle ('Row Miss' ≈ t_RP + t_RCD + t_CL).",
      realWorldConnection:
        "Every DDR4/DDR5 memory controller reorders pending transactions ('FR-FCFS') specifically to group column accesses inside the open row buffer and hide t_RC row-cycle penalties across multiple independent banks.",
      prerequisites: "Chapter 7 sense amplifiers and Course 03 sequential controller timing.",
    },
    prerequisiteBridge:
      "Sequences Chapter 6 charge-sharing and Chapter 7 sense-amp latching into standard JEDEC DRAM row/column protocol timing (t_RCD, t_CL, t_RAS, t_RP, t_RC) and SRAM masked bit-write cycles.",
    equationIds: ["MEM-CYCLE-001"],
    labPredictionPrompt:
      "Compare DDR DRAM random-row-miss cycle time t_RC = t_RAS + t_RP vs. open-page column-hit latency t_CL for typical JEDEC timings.",
    learningObjectives: [
      "Trace chronological Read and Write timing diagrams across Precharge, Wordline, Sense-Amp, Column Select, and Write-Driver phases.",
      "Interpret standard DRAM timing parameters: t_RCD (Row-to-Column delay), t_CL (CAS Latency), t_RAS (Active-to-Precharge restore), t_RP (Row Precharge), and t_RC = t_RAS + t_RP.",
      "Contrast Row-Buffer Hit latency vs. Row-Buffer Conflict (Miss) latency.",
      "Explain Byte-Write Masking and Write-Recovery time (t_WR) ensuring bitcells stabilize before WL shuts off.",
    ],
    foundationalConcepts: [
      "Open-Row Page Buffer: once ACTIVATE opens a row (e.g., 1 KB–2 KB), the entire row sits latched inside fast differential sense amplifiers—turning subsequent READ/WRITE commands on that row into rapid column-MUX hits.",
      "Row Cycle Time (t_RC = t_RAS + t_RP): closing one active row and precharging bitlines back to VDD/2 before opening a different row incurs full row-miss turnaround.",
      "Write Recovery (t_WR): after write drivers force new data onto BL//BL, the wordline MUST stay high for t_WR so internal cell capacitors/latches charge completely before disconnecting.",
    ],
    detailedTheory: [
      {
        heading: "DRAM Row-Access Protocol and Timing Invariants",
        body: "When an address misses the open row buffer (Row Conflict), the controller executes three sequential stages: (1) PRECHARGE closes the old wordline and equalizes bitlines back to VDD/2 over duration t_RP; (2) ACTIVATE drives the new wordline high and lets sense amplifiers regenerate and restore cells—column commands become allowed after Row-to-Column delay t_RCD, though the row cannot be closed early before t_RAS (guarantees full destructive-read charge restore back into C_cell!); (3) READ/WRITE streams column bursts after CAS Latency t_CL.",
        assumptions: "Single-bank DDR SDRAM closed-page/open-page state machine ignoring refresh pauses.",
      },
      {
        heading: "SRAM Single-Cycle Read/Write and Column Write Masking",
        body: "In synchronous SRAM, all three phases (Precharge during clk low/setup, Wordline + Sense or Write-Driver during clk high) compress into one ~0.5–2 ns clock cycle. To support sub-word byte writes (e.g., writing 1 byte of a 64-bit cache line), SRAM keeps the row's other 7 bytes safely reading/restoring while dedicated per-byte Write Enable drivers overpower ONLY the masked byte's bitlines.",
      },
    ],
    diagram: {
      kind: "memory-cell",
      caption: "Figure 8.1 — Chronological DRAM transaction timing comparing Row Hit (t_CL) against full Row Conflict (t_RP + t_RCD + t_CL).",
    },
    equations: [
      {
        label: "DRAM Row Cycle & Row-Conflict Access Latency",
        latex: "t_{RC} = t_{RAS} + t_{RP}, \\qquad t_{\\text{hit}} = t_{CL}, \\qquad t_{\\text{conflict}} = t_{RP} + t_{RCD} + t_{CL}",
        variables: [
          { symbol: "t_{RAS}", meaning: "Minimum Row Active time ensuring full cell restore", unit: "ns" },
          { symbol: "t_{RP}", meaning: "Row Precharge / bitline equalization time", unit: "ns" },
          { symbol: "t_{RCD}", meaning: "Row ACTIVATE to Column READ/WRITE delay", unit: "ns" },
          { symbol: "t_{CL}", meaning: "Column CAS read data latency", unit: "ns" },
        ],
      },
    ],
    derivationSteps: [
      "Sum active restore duration t_RAS and precharge recovery t_RP for full random-row cycle period t_RC.",
      "Compute open-row hit read latency directly as t_CL.",
      "Sum closing conflict row (t_RP) + opening new row (t_RCD) + column read (t_CL) for total conflict read latency.",
    ],
    workedExample: {
      title: "DRAM Row-Buffer Hit vs. Row-Conflict Latency & Cycle Rate",
      given: "DDR SDRAM module timings: t_RCD = 13.75 ns, t_CL = 13.75 ns, t_RAS = 32.00 ns, t_RP = 13.75 ns.",
      required: "Full Row Cycle time t_RC, maximum random-row access rate (MHz), and Row-Conflict latency vs. Row-Hit latency.",
      formulaLatex: "t_{RC} = 32.00 + 13.75, \\qquad t_{\\text{conflict}} = 13.75 + 13.75 + 13.75",
      substitution: "t_RC = 45.75 ns;  t_hit = 13.75 ns;  t_conflict = 3 × 13.75 ns",
      calculation: "t_RC = 45.75 ns → 1 / 45.75 ns = 21.86 MHz random rows;  t_conflict = 41.25 ns vs. t_hit = 13.75 ns (3.0× penalty)",
      finalAnswer: "t_RC = 45.75 ns (21.86 MHz),  Row Hit = 13.75 ns vs. Conflict = 41.25 ns",
      interpretation:
        "Row-buffer hits return data 3× faster than row conflicts—explaining why memory controllers arrange arrays into 8–32 independent banks to interleave row activates.",
    },
    applications: [
      "Bank interleaving places consecutive memory addresses across different banks so Bank 1 precharges while Bank 0 streams data.",
      "Masked write drivers use tristate pass-gates that pull ONLY one bitline (BL or BLB) firmly to GND while leaving the other free.",
    ],
    commonMistakes: [
      "Precharging a DRAM bank BEFORE t_RAS finishes—leaving destructively read C_cell capacitors half-charged and losing stored bits!",
      "Confusing burst clock data rate (e.g. 3200 MT/s pin transfer rate) with internal DRAM core row cycle speed (~22 MHz).",
    ],
    summary: [
      "DRAM arrays operate as two-stage cached sense-amp buffers: fast CAS hits (t_CL) vs. slow full row cycles (t_RC = t_RAS + t_RP).",
      "Enforcing t_RAS and t_WR prevents destructive half-restored charge loss.",
    ],
    knowledgeCheck: [
      {
        id: "mem-ch8-q1",
        type: "numerical",
        prompt: "A DRAM bank specifies t_RAS = 34 ns and t_RP = 16 ns. What is minimum Row Cycle time t_RC between opening two different rows in the SAME bank?",
        options: ["50 ns", "18 ns", "34 ns"],
        correctIndex: 0,
        explanation: "t_RC = t_RAS + t_RP = 34 + 16 = 50 ns.",
        wrongReason: "You must wait for both active restore (t_RAS) and precharge equalization (t_RP).",
        chapterRef: "ch-08-read-and-write-operations",
      },
      {
        id: "mem-ch8-q2",
        type: "conceptual",
        prompt: "Why does JEDEC enforce a strict minimum t_RAS (Row Active Time) even if the CPU already finished reading its requested column burst after t_RCD + t_CL?",
        options: [
          "To guarantee the sense amplifiers have finished writing full '1'/'0' charge back into destructively read C_cell capacitors before WL closes",
          "To cool down the external pins",
          "To erase unused rows automatically",
        ],
        correctIndex: 0,
        explanation: "Precharging early chops off cell charge restoration.",
        wrongReason: "Remember Read in 1T1C DRAM destroys cell voltage until sense amps finish restoring C_cell.",
        chapterRef: "ch-08-read-and-write-operations",
      },
      {
        id: "mem-ch8-q3",
        type: "mcq",
        prompt: "What is the purpose of splitting a DRAM chip into 16 or 32 independent Banks?",
        options: [
          "Allows one bank to pay slow t_RP + t_RCD row-miss latency in parallel while other open banks stream burst data continuously on the shared bus",
          "Multiplies single-bit cell capacitance by 32×",
          "Eliminates the need for DRAM refresh",
        ],
        correctIndex: 0,
        explanation: "Bank-level parallelism hides row-activation overhead behind concurrent transfers on other banks.",
        wrongReason: "All banks still require periodic refresh and keep the same C_cell capacitance.",
        chapterRef: "ch-08-read-and-write-operations",
      },
      {
        id: "mem-ch8-q4",
        type: "numerical",
        prompt: "Given t_RP = 14 ns, t_RCD = 14 ns, and t_CL = 14 ns, how long after issuing PRECHARGE to a conflicted bank does valid READ data arrive?",
        options: ["42 ns", "28 ns", "14 ns"],
        correctIndex: 0,
        explanation: "t_conflict = t_RP + t_RCD + t_CL = 14 + 14 + 14 = 42 ns.",
        wrongReason: "All three stages execute sequentially on a row conflict.",
        chapterRef: "ch-08-read-and-write-operations",
      },
      {
        id: "mem-ch8-q5",
        type: "application",
        prompt: "During an SRAM partial-word write (writing Byte 0 while leaving Bytes 1–7 untouched on the same wordline), what happens to Bytes 1–7?",
        options: [
          "Their write drivers remain tristated (disabled) so those cells complete a harmless standard Read cycle",
          "Their cells lose all power",
          "Their wordline stays permanently at 0 V",
        ],
        correctIndex: 0,
        explanation: "Since all columns on an activated wordline turn on together, untouched columns simply execute a non-destructive Read while masked columns override.",
        wrongReason: "Wordlines run across the whole row, so byte enables control column Write Drivers rather than wordlines.",
        chapterRef: "ch-08-read-and-write-operations",
      },
    ],
    references: [
      "Jacob, B., Ng, S., & Wang, D. Memory Systems: Cache, DRAM, Disk.",
      "Keeth, B., Baker, R. J., Johnson, B., & Lin, F. DRAM Circuit Design.",
    ],
    furtherExploration: "Proceed to Chapter 9 to analyze subthreshold/junction leakage decay and system-level DRAM Refresh bandwidth overhead.",
  },
  {
    id: "ch-09-leakage-refresh-and-retention",
    number: 9,
    title: "Leakage, Refresh and Retention",
    readingMinutes: 15,
    badgeTitle: "RETENTION & REFRESH ARCHITECT",
    introduction: {
      overview:
        "Even with wordlines completely off, charge trapped on a 30 fF DRAM capacitor leaks steadily away through subthreshold transistor off-current, Gate-Induced Drain Leakage (GIDL), and reverse-biased p-n junction leakage—forcing periodic full-array Refresh cycles.",
      whyItMatters:
        "Subthreshold leakage roughly doubles every +10 °C; at 85 °C server chassis temperatures, DRAM retention windows tighten in half while large 16–32 Gb arrays lose noticeable bus availability during mandatory refresh stalls.",
      realWorldConnection:
        "High-density DDR5 chips spend 5%–10%+ of active bus cycles paused in All-Bank / Per-Bank Refresh (`t_RFC` every `t_REFI`), while mobile LPDDR uses Temperature-Compensated Self-Refresh to double battery standby life.",
      prerequisites: "Chapter 6 stored DRAM charge and Course 02 subthreshold/diode leakage.",
    },
    prerequisiteBridge:
      "Connects Course 02 Chapter 7/11 thermal junction and subthreshold leakage directly into Chapter 6's DRAM capacitor charge decay t_ret and JEDEC refresh bus-availability overhead.",
    equationIds: ["MEM-REF-001"],
    labPredictionPrompt:
      "Calculate how many milliseconds a 30 fF DRAM cell starting at 1.20 V holds valid logic-'1' before hot-die 150 fA leakage drains voltage down to 0.85 V.",
    learningObjectives: [
      "Identify all four physical DRAM charge-loss paths: subthreshold access-FET leakage, reverse junction leakage, GIDL, and capacitor dielectric tunneling.",
      "Calculate worst-case cell data retention time t_ret = C_cell · ΔV_allow / I_leak.",
      "Compute JEDEC system refresh duty overhead η_refresh = t_RFC / t_REFI (or N_rows · t_RC / t_ref_window).",
      "Compare Distributed Auto-Refresh, Burst Refresh, and Hidden Self-Refresh power-down schemes.",
    ],
    foundationalConcepts: [
      "Retention Time Limit (t_ret = C_cell ΔV_max / I_leak): time before worst-case tail bit leaks below reliable sense-amp threshold.",
      "Refresh Interval vs. Refresh Cycle (t_REFI vs. t_RFC): DDR issues one `REFRESH` command every t_REFI (e.g., 3.9 µs or 7.8 µs) which stalls the chip for duration t_RFC (~260–350 ns in large dies) to refresh multiple internal rows together.",
      "Temperature Sensitivity: elevated T accelerates I_leak exponentially, forcing JEDEC to halve refresh periods (64 ms → 32 ms) above 85 °C.",
    ],
    detailedTheory: [
      {
        heading: "Physical Leakage Paths and Retention Calculation",
        body: "Even with wordline grounded (0 V, or slightly negative −0.3 V 'Negative Wordline' boost to suppress subthreshold tail!), a cell storing +VDD suffers steady leakage current I_leak ≈ I_sub + I_junc + I_GIDL + I_cap. Capacitor voltage falls linearly at first: dV/dt = −I_leak / C_cell. Requiring at least ΔV_loss headroom before sense swing collapses sets retention t_ret = C_cell · ΔV_loss / I_leak. Because manufacturing defects produce rare 'weak tail bits' leaking 10×–100× faster than average cells, DRAMs enforce strict JEDEC 64 ms refresh windows (32 ms at >85 °C).",
        assumptions: "Constant worst-case hot-junction leakage current I_leak over the retention decay window.",
      },
      {
        heading: "Refresh Bandwidth Overhead and Rowhammer Mitigation",
        body: "Refreshing 8,192–65,536 rows inside one refresh window t_window forces distributed `REF` commands spaced by t_REFI (typically 7.8 µs for 64 ms across 8,192 refresh ticks). Each command locks out accesses for t_RFC, costing bus availability fraction η_ref = t_RFC / t_REFI. As chip densities scale past 16–32 Gb, t_RFC climbs past 350–500 ns—prompting DDR5's Per-Bank Refresh (`REFpb`) and security mitigations against 'Rowhammer' where rapid repeated toggles on adjacent rows disturb weak neighbor cells.",
      },
    ],
    diagram: {
      kind: "memory-cell",
      caption: "Figure 9.1 — DRAM cell charge-decay retention curve vs. periodic distributed refresh ticks (t_REFI, t_RFC).",
    },
    equations: [
      {
        label: "DRAM Retention Time & Refresh Bus Overhead",
        latex: "t_{\\text{ret}} = \\frac{C_{\\text{cell}}\\,\\Delta V_{\\text{allow}}}{I_{\\text{leak}}}, \\qquad \\eta_{\\text{refresh}} = \\frac{t_{RFC}}{t_{REFI}}",
        variables: [
          { symbol: "t_{\\text{ret}}", meaning: "Cell voltage retention window before refresh", unit: "s (or ms)" },
          { symbol: "\\Delta V_{\\text{allow}}", meaning: "Maximum allowable voltage droop before read error", unit: "V" },
          { symbol: "I_{\\text{leak}}", meaning: "Worst-case hot-die cell leakage current", unit: "A (fA scale)" },
          { symbol: "t_{RFC}, t_{REFI}", meaning: "Refresh stall duration and average interval between REF commands", unit: "ns, µs" },
        ],
      },
    ],
    derivationSteps: [
      "Compute lost charge tolerance ΔQ_allow = C_cell · ΔV_allow.",
      "Divide ΔQ_allow by leakage rate I_leak to solve retention time t_ret.",
      "Compare t_ret safely against standard 64 ms / 32 ms JEDEC refresh intervals, and compute bus stall fraction t_RFC / t_REFI.",
    ],
    workedExample: {
      title: "Hot-Die DRAM Cell Retention & High-Density Refresh Overhead",
      given: "Cell C_cell = 30.0 fF stores +1.20 V and can drop at most down to +0.85 V (ΔV_allow = 0.35 V) under worst-case 85 °C leakage I_leak = 150 fA (1.50 × 10⁻¹³ A). System executes t_RFC = 350 ns refresh stalls every t_REFI = 3.90 µs (3,900 ns).",
      required: "Cell retention time t_ret (ms) and percentage of memory bus time lost to refresh (η_refresh).",
      formulaLatex: "t_{\\text{ret}} = \\frac{30\\times 10^{-15} \\cdot 0.35}{1.50\\times 10^{-13}}, \\qquad \\eta_{\\text{refresh}} = \\frac{350\\text{ ns}}{3900\\text{ ns}}",
      substitution: "ΔQ_allow = 1.05 × 10⁻¹⁴ C;  t_ret = 1.05×10⁻¹⁴ / 1.50×10⁻¹³;  η_refresh = 350 / 3900",
      calculation: "t_ret = 0.070 s = 70.0 ms;  η_refresh = 0.08974 = 8.97%",
      finalAnswer: "t_ret = 70.0 ms (passes 64 ms / safe at 32 ms 2× guard),  Refresh Overhead = 8.97%",
      interpretation:
        "At 85 °C, switching to a 32 ms refresh window keeps over 2× safety margin against the 70 ms decay limit, at the cost of spending nearly 9% of total DRAM time refreshing.",
    },
    applications: [
      "Negative Wordline (NWL) holds inactive DRAM wordlines at −0.3 V rather than 0 V to slash subthreshold leakage by >100× without losing speed.",
      "Temperature-Compensated Self-Refresh (TCSR) dynamically slows refresh rate 2×–4× when mobile phones sit cool in standby, preserving battery life.",
    ],
    commonMistakes: [
      "Assuming higher temperature extends retention (wrong—leakage increases exponentially with T, cutting retention dramatically!).",
      "Forgetting to convert femtofarads (10⁻¹⁵) and femtoamps (10⁻¹⁵) accurately when dividing C·ΔV by I_leak.",
    ],
    summary: [
      "Worst-case tail bit retention t_ret = C_cell ΔV_allow / I_leak shrinks rapidly with rising temperature.",
      "Distributed refresh (t_REFI, t_RFC) spreads retention stalls smoothly while consuming ~5–10% of high-density DRAM bandwidth.",
    ],
    knowledgeCheck: [
      {
        id: "mem-ch9-q1",
        type: "numerical",
        prompt: "A DRAM chip issues a t_RFC = 260 ns refresh cycle every t_REFI = 7.8 µs (7,800 ns). What percentage of bus time is lost to refresh?",
        options: ["3.33%", "30.0%", "0.33%"],
        correctIndex: 0,
        explanation: "η_refresh = 260 / 7,800 = 1/30 = 3.33%.",
        wrongReason: "Convert 7.8 µs cleanly to 7,800 ns before dividing.",
        chapterRef: "ch-09-leakage-refresh-and-retention",
      },
      {
        id: "mem-ch9-q2",
        type: "conceptual",
        prompt: "Why does DRAM refresh rate have to DOUBLE (e.g. from every 64 ms to every 32 ms) when operating temperature rises from 50 °C to 95 °C?",
        options: [
          "Subthreshold and reverse-junction leakage currents surge exponentially with temperature, draining cell charge much faster",
          "Dielectric capacitance C_cell doubles",
          "Clock speed slows in half at high temperature",
        ],
        correctIndex: 0,
        explanation: "Higher thermal energy exponentially boosts subthreshold and junction leakage rates.",
        wrongReason: "Cool DRAM retains bits for seconds; hot DRAM needs rapid refresh.",
        chapterRef: "ch-09-leakage-refresh-and-retention",
      },
      {
        id: "mem-ch9-q3",
        type: "mcq",
        prompt: "How does driving idle DRAM wordlines to a slight NEGATIVE voltage (e.g. −0.3 V instead of 0 V) lengthen retention time?",
        options: [
          "Deeply turns off subthreshold leakage through the access FET (~60–80 mV/dec exponential cut) while keeping WL low",
          "Pumps extra electrons directly onto the capacitor",
          "Eliminates the need for V_PP boost",
        ],
        correctIndex: 0,
        explanation: "Negative V_GS cuts subthreshold off-current exponentially (though pushing too negative worsens GIDL).",
        wrongReason: "Negative Wordline Low (NWL) is standard in modern DRAM to suppress subthreshold discharge.",
        chapterRef: "ch-09-leakage-refresh-and-retention",
      },
      {
        id: "mem-ch9-q4",
        type: "conceptual",
        prompt: "What happens if a DRAM controller stalls all normal accesses for 1,000+ microseconds at once via 'Burst Refresh' instead of spreading refreshes every 7.8 µs?",
        options: [
          "Real-time audio/video or CPU threads suffer deterministic millisecond freeze spikes waiting for the entire array refresh to finish",
          "Total cell capacitance doubles",
          "Data gets erased intentionally",
        ],
        correctIndex: 0,
        explanation: "Distributed refresh splits stalls into tiny sub-microsecond t_RFC ticks to preserve bounded real-time latency.",
        wrongReason: "Both modes satisfy retention, yet distributed refresh avoids worst-case latency spikes.",
        chapterRef: "ch-09-leakage-refresh-and-retention",
      },
      {
        id: "mem-ch9-q5",
        type: "application",
        prompt: "What is the 'Rowhammer' hardware security vulnerability in dense DRAM arrays?",
        options: [
          "Rapidly toggling one 'aggressor' wordline hundreds of thousands of times flips bits inside nearby adjacent victim rows via electromagnetic coupling before normal refresh arrives",
          "Physical hammer cracks on silicon packages",
          "Overheating due to SRAM write buffers",
        ],
        correctIndex: 0,
        explanation: "Rowhammer exploits parasitic wordline coupling/charge trapping between tightly packed rows to flip unauthorized memory bits.",
        wrongReason: "DDR4/DDR5 include Target Row Refresh (TRR) and RFM mitigations to preemptively refresh hammered victim rows.",
        chapterRef: "ch-09-leakage-refresh-and-retention",
      },
    ],
    references: [
      "Keeth, B., Baker, R. J., Johnson, B., & Lin, F. DRAM Circuit Design.",
      "Jacob, B., Ng, S., & Wang, D. Memory Systems: Cache, DRAM, Disk.",
    ],
    furtherExploration: "Proceed to Chapter 10 to scale memory arrays with hierarchical sub-arrays, SECDED Error-Correcting Codes, and emerging NVM trade-offs.",
  },
  {
    id: "ch-10-memory-arrays-and-design-trade",
    number: 10,
    title: "Memory Arrays and Design Trade-Offs",
    readingMinutes: 16,
    badgeTitle: "ECC & ARRAY SYSTEMS ARCHITECT",
    introduction: {
      overview:
        "Integrating gigabits of unreliable nanometer cells onto real chips requires architectural resilience and sub-array partitioning: breaking mega-arrays into banked sub-arrays for energy efficiency, adding SECDED Error-Correcting Codes (ECC), and selecting SRAM vs. eDRAM vs. MRAM/Flash for specialized workloads.",
      whyItMatters:
        "At billion-bit scales, cosmic neutrons and marginal tail defects guarantee occasional soft bit flips; enterprise servers and automotive chips cannot tolerate silent data corruption without hardware ECC.",
      realWorldConnection:
        "Every ECC server DIMM adds 8 parity bits per 64-bit word (72-bit bus) using Hamming SECDED to auto-correct any single-bit flip on-the-fly in zero extra latency cycles while flagging double-bit crashes.",
      prerequisites: "Chapters 1–9 SRAM/DRAM array design and Course 03 XOR parity logic.",
    },
    prerequisiteBridge:
      "Concludes Course 07 by synthesizing bitcell array trade-offs with Hamming SECDED parity overhead (Course 03 Ch. 3 XOR trees) and multi-bank energy optimization ahead of Course 08 SoC Chip Architecture.",
    equationIds: ["MEM-ECC-001"],
    labPredictionPrompt:
      "Compute how many Hamming parity bits plus overall parity bit are needed to implement Single-Error-Correct Double-Error-Detect (SECDED) protection on a 64-bit data bus.",
    learningObjectives: [
      "Calculate Array Area Efficiency (cell area / total macro area) across sub-array banking granularities.",
      "Apply Hamming's parity inequality 2^p ≥ d + p + 1 to size Single-Error-Correct (SEC) and SECDED check bits.",
      "Compare Row Redundancy spares (laser/eFuse column & row repair) against dynamic ECC for yield vs. soft-error protection.",
      "Evaluate emerging memory trade-offs: 3D NAND Flash, STT-MRAM, and High-Bandwidth Memory (HBM TSV stacks).",
    ],
    foundationalConcepts: [
      "Hamming SEC Bound (2^p ≥ d + p + 1): p parity bits generate 2^p unique syndromes covering 1 'no-error' state plus every single bit position among d data bits and p parity bits themselves.",
      "SECDED (+1 Overall Parity Bit): adding one extra overall even-parity bit jumps Hamming distance from 3 to 4—fixing 1-bit errors cleanly AND distinguishing 2-bit errors (so double errors aren't mis-corrected!).",
      "Dynamic Bitline Energy Savings: sub-array banking activates only 1 small local block per access instead of charging giant chip-wide bitlines, slashing dynamic power E ∝ C_BL V².",
    ],
    detailedTheory: [
      {
        heading: "Hamming SECDED Error-Correcting Codes",
        body: "For d data bits protected by p Hamming parity check bits, a single bit flip can strike any of (d + p) total code bits—plus we need 1 code ('00...0') indicating zero error. Thus 2^p ≥ d + p + 1 guarantees a unique non-zero binary syndrome pointing straight to the flipped bit for instant XOR inversion! Adding one extra overall XOR parity bit across all (d + p + 1) bits yields SECDED: if syndrome ≠ 0 and overall parity fails → 1-bit error (correct it); if syndrome ≠ 0 yet overall parity passes → 2-bit error (raise uncorrectable exception rather than corrupting further!).",
        assumptions: "Independent random single/double bit errors per code word.",
      },
      {
        heading: "Array Efficiency, Built-In Self-Repair, and Emerging NVM",
        body: "Breaking a 16 Mb macro into 64 sub-arrays speeds up access and slashes dynamic power, yet repeating row drivers and sense amps reduces Array Efficiency (active cell area / macro total area) from ~75% down toward ~50%. Meanwhile, manufacturing defects are masked cleanly by Built-In Self-Test (BIST) redirecting faulty addresses via eFuses onto spare redundant rows/columns. Looking ahead, STT-MRAM offers SRAM-like endurance with non-volatile magnetic tunnel junctions for embedded MCU Flash replacement, while TSV-stacked HBM puts DRAM dies directly onto interposers beside AI GPUs.",
      },
    ],
    diagram: {
      kind: "memory-cell",
      caption: "Figure 10.1 — Multi-bank sub-array hierarchy integrated with Hamming SECDED XOR syndrome check/correction datapath.",
    },
    equations: [
      {
        label: "Hamming SEC Parity Count & SECDED Codeword Overhead",
        latex: "2^p \\ge d + p + 1 \\;(\\text{SEC}), \\qquad k_{\\text{SECDED}} = p + 1, \\qquad \\text{Overhead} = \\frac{k_{\\text{SECDED}}}{d}",
        variables: [
          { symbol: "d", meaning: "Protected raw data word bit width", unit: "bits" },
          { symbol: "p", meaning: "Minimum Hamming SEC parity bits", unit: "bits" },
          { symbol: "k_{\\text{SECDED}}", meaning: "Total SECDED check bits (SEC + overall parity)", unit: "bits" },
        ],
      },
    ],
    derivationSteps: [
      "Count total states needed for single-error correction on (d + p) bits: (d + p) error locations + 1 all-valid state.",
      "Find smallest integer p satisfying 2^p ≥ d + p + 1 for d = 64 data bits.",
      "Add +1 overall parity bit for double-error detection (SECDED) and divide check bits by 64 for percentage overhead.",
    ],
    workedExample: {
      title: "64-Bit Server Memory Bus SECDED ECC Overhead Sizing",
      given: "Server memory word width d = 64 data bits requiring Single-Error-Correct Double-Error-Detect (SECDED) protection.",
      required: "Minimum SECDED check bits k_SECDED, total physical bus width, and bit storage overhead percentage.",
      formulaLatex: "2^p \\ge 64 + p + 1, \\qquad k_{\\text{SECDED}} = p + 1",
      substitution: "Test p = 6: 2⁶ = 64 < 64 + 6 + 1 = 71 (fails);  Test p = 7: 2⁷ = 128 ≥ 64 + 7 + 1 = 72 (passes!)",
      calculation: "p = 7 SEC bits → k_SECDED = 7 + 1 = 8 check bits;  Total bus = 64 + 8 = 72 bits;  Overhead = 8 / 64 = 12.5%",
      finalAnswer: "8 check bits (72-bit ECC DIMM),  12.5% overhead",
      interpretation:
        "Just 8 extra DRAM chips/bits per 64-bit word catch every 2-bit failure and heal every single-bit cosmic upset seamlessly—which is why standard server ECC DIMMs are always 72 bits wide!",
    },
    applications: [
      "Wide 256-bit GPU/NPU cache lines need only 10 SECDED bits (3.9% overhead) instead of 4×8 = 32 bits, demonstrating economies of scale for wider ECC blocks.",
      "3D High-Bandwidth Memory (HBM) replaces narrow high-speed external DDR pins with 1,024-bit wide ultra-short TSV channels running calmly at low frequency for massive bandwidth/Watt.",
    ],
    commonMistakes: [
      "Forgetting the '+ 1' for overall parity when stepping from SEC (7 bits) to SECDED (8 bits) on a 64-bit bus.",
      "Confusing SECDED soft-error runtime ECC with manufacturing Row/Column eFuse Redundancy (redundancy permanently replaces broken physical wires; ECC dynamically fixes transient cosmic flips).",
    ],
    summary: [
      "Sub-array tiling trades peripheral area efficiency for higher speed and lower per-access bitline switching energy.",
      "Hamming SECDED adds ⌈log2 d⌉ + 2 check bits (only 12.5% on 64 bits) to protect billion-bit memories against transient soft errors.",
    ],
    knowledgeCheck: [
      {
        id: "mem-ch10-q1",
        type: "numerical",
        prompt: "What is the minimum total check-bit count k_SECDED (including the extra overall parity bit) for a 32-bit embedded SRAM word?",
        options: ["7 bits (39-bit word)", "6 bits", "8 bits"],
        correctIndex: 0,
        explanation: "2⁶ = 64 ≥ 32 + 6 + 1 = 39 → p = 6 SEC bits + 1 overall bit = 7 SECDED bits.",
        wrongReason: "Remember 2⁵ = 32 < 38, so p = 6 and SECDED adds +1 to get 7.",
        chapterRef: "ch-10-memory-arrays-and-design-trade",
      },
      {
        id: "mem-ch10-q2",
        type: "conceptual",
        prompt: "What dangerous error occurs if you use plain SEC Hamming code WITHOUT the extra overall parity bit when TWO bits flip in the same word?",
        options: [
          "The non-zero syndrome points falsely to a third healthy bit and flips it—creating a triple-bit silent corruption!",
          "Nothing changes",
          "The memory automatically refreshes itself",
        ],
        correctIndex: 0,
        explanation: "Hamming distance 3 cannot distinguish 2-bit flips from 1-bit flips on a different bit; adding overall parity raises distance to 4 (SECDED).",
        wrongReason: "Overall parity detects even-count errors cleanly so double errors trigger an uncorrectable trap instead of mis-correction.",
        chapterRef: "ch-10-memory-arrays-and-design-trade",
      },
      {
        id: "mem-ch10-q3",
        type: "mcq",
        prompt: "How does increasing the number of smaller independent SRAM sub-arrays affect Array Area Efficiency and Read Dynamic Energy?",
        options: [
          "Lowers area efficiency (more repeated decoders/sense amps) yet reduces Read energy (shorter active bitlines)",
          "Increases both area efficiency and energy",
          "Has zero effect on either metric",
        ],
        correctIndex: 0,
        explanation: "Smaller sub-arrays slash C_BL and C_WL per access while sacrificing fraction of die to overhead drivers.",
        wrongReason: "Peripheral driver duplication always trades area against speed/energy.",
        chapterRef: "ch-10-memory-arrays-and-design-trade",
      },
      {
        id: "mem-ch10-q4",
        type: "conceptual",
        prompt: "Why does High-Bandwidth Memory (HBM) achieve far higher TB/s per Watt than external GDDR/DDR sticks?",
        options: [
          "Vertical Through-Silicon Vias (TSVs) enable 1,024+ ultra-short low-capacitance parallel wires running at modest clock rates directly beside the processor",
          "HBM eliminates DRAM capacitors completely",
          "HBM runs at 20 V supply",
        ],
        correctIndex: 0,
        explanation: "Short silicon interposer traces slash C per pin by ~5×–10× while huge bus width boosts throughput without multi-GHz I/O SerDes power.",
        wrongReason: "Wide-and-slow beats narrow-and-fast in CV²f energy efficiency.",
        chapterRef: "ch-10-memory-arrays-and-design-trade",
      },
      {
        id: "mem-ch10-q5",
        type: "application",
        prompt: "Which emerging non-volatile memory stores state via electron spin magnetization inside a Magnetic Tunnel Junction (MTJ) with near-unlimited endurance?",
        options: ["STT-MRAM", "3D NAND Flash", "1T1C DRAM"],
        correctIndex: 0,
        explanation: "Spin-Transfer Torque Magnetoresistive RAM toggles magnetic layer alignment between parallel (low R) and antiparallel (high R) states without oxide wearout.",
        wrongReason: "NAND Flash traps charge across oxide barriers and wears out after 10³–10⁵ erases.",
        chapterRef: "ch-10-memory-arrays-and-design-trade",
      },
    ],
    references: [
      "Jacob, B., Ng, S., & Wang, D. Memory Systems: Cache, DRAM, Disk.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration:
      "Continue to LAB-07 Memory Architecture to probe 6T SRAM/1T1C DRAM arrays, wordline/bitline pulses, and refresh timing in 2D/3D, or advance to Course 08 (Chip Architecture).",
  },
];
