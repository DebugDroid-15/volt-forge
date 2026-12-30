import { ChapterContent } from "@/types/learning";

export const VLSI_CHAPTERS_9_TO_12: ChapterContent[] = [
  {
    id: "ch-09-standard-cell-placement-and-rou",
    number: 9,
    title: "Standard Cell Placement and Routing",
    readingMinutes: 17,
    badgeTitle: "PLACE & ROUTE SPECIALIST",
    introduction: {
      overview:
        "Once floorplanned, millions of standard cells must be placed onto legal silicon rows to minimize Half-Perimeter Wirelength (HPWL) and timing slack, followed by Clock Tree Synthesis (CTS) and track-based global/detailed metal routing.",
      whyItMatters:
        "Poor placement creates severe local routing detours and crosstalk, while unbalanced clock trees create large clock skews that crush F_max.",
      realWorldConnection:
        "Modern EDA placers run analytic quadratic/electrostatic engines with timing-driven weights and Rent's-rule congestion estimation before detailed maze routing.",
      prerequisites: "Chapter 8 floorplanning and Chapter 2 wire RC parasitics.",
    },
    prerequisiteBridge:
      "Populates Chapter 8's floorplan core with placed gates, H-tree/balanced CTS clock buffers, and multi-layer Manhattan metal routes evaluated via HPWL.",
    equationIds: ["VLSI-PNR-001"],
    labPredictionPrompt:
      "Compute the Half-Perimeter Wirelength bounding box of a 4-pin signal net before detailed Steiner routing.",
    learningObjectives: [
      "Compare analytical Global Placement, Legalization (row-snapping without overlaps), and Detailed Placement.",
      "Compute Half-Perimeter Wirelength (HPWL) as an analytical proxy for multi-pin routing demand.",
      "Explain Clock Tree Synthesis (CTS) targets: minimum skew, minimum insertion latency, and bounded transition slew.",
      "Contrast Global Routing (tile congestion planning) with Detailed Routing (exact DRC-clean tracks and vias).",
    ],
    foundationalConcepts: [
      "Half-Perimeter Wirelength (HPWL = (x_max − x_min) + (y_max − y_min)): tightest lower-bound wirelength of the bounding rectangle enclosing all pins of a net.",
      "Clock Tree Synthesis (CTS): builds a buffered H-tree or balanced spine from the clock root to every sequential flip-flop so clock edges arrive almost simultaneously.",
      "Manhattan Preferred Direction Routing: alternates horizontal (even layers: M2, M4, M6) and vertical (odd layers: M3, M5) grid tracks to avoid blocking orthogonal paths.",
    ],
    detailedTheory: [
      {
        heading: "Global Placement, Legalization, and HPWL Metric",
        body: "Global placement treats standard cells as continuous movable objects minimizing total timing-weighted HPWL while spreading density evenly across bins (preventing localized pile-ups). Legalization then snaps every cell cleanly onto discrete row heights without overlaps. Because true Rectilinear Steiner Minimum Trees (RSMT) take NP-hard effort inside inner optimization loops, placers optimize smooth differentiable approximations of HPWL = Δx + Δy.",
        assumptions: "Orthogonal Manhattan grid routing without diagonal 45° tracks.",
      },
      {
        heading: "Clock Tree Synthesis and Global-to-Detailed Routing",
        body: "Before CTS, the clock net is treated as an ideal zero-skew net; after placement freezes flip-flop coordinates, CTS inserts symmetric inverter/buffer trees (using equal-rise/fall clock buffers) to equalize path delays within tens of picoseconds. Finally, Global Routing allocates capacity across coarse G-cells to resolve congestion hotspots, and Detailed Routing lays actual DRC-clean metal segments, vias, and crosstalk-aware spacing.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 9.1 — Bounding-box HPWL calculation for a 4-pin net alongside symmetric CTS clock-tree balancing.",
    },
    equations: [
      {
        label: "Half-Perimeter Wirelength & Steiner Routing Estimate",
        latex: "\\text{HPWL} = (x_{\\max} - x_{\\min}) + (y_{\\max} - y_{\\min}), \\qquad L_{\\text{est}} \\approx k_{\\text{net}} \\cdot \\text{HPWL}",
        variables: [
          { symbol: "x_{\\max}, x_{\\min}", meaning: "Horizontal bounding coordinates across net pins", unit: "µm" },
          { symbol: "y_{\\max}, y_{\\min}", meaning: "Vertical bounding coordinates across net pins", unit: "µm" },
          { symbol: "k_{\\text{net}}", meaning: "Multi-pin Steiner overhead factor (~1.0 for 2–3 pins, ~1.15 for 4–5 pins)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Collect (x_i, y_i) coordinates of all source and sink pins belonging to a multi-terminal net.",
      "Find bounding rectangle spans Δx = max(x_i) − min(x_i) and Δy = max(y_i) − min(y_i).",
      "Sum Δx + Δy for HPWL and apply fanout Steiner multiplier k_net to predict routed wirelength.",
    ],
    workedExample: {
      title: "4-Pin Signal Net HPWL and Estimated Routed Capacitance",
      given: "Four placed pins on a critical net sit at (120, 40), (350, 180), (210, 95), and (310, 60) µm. Steiner congestion factor k_net = 1.15; wire capacitance c_w = 0.18 fF/µm.",
      required: "Bounding-box HPWL, estimated routed wirelength L_est, and total wire capacitance C_wire.",
      formulaLatex: "\\text{HPWL} = (350 - 120) + (180 - 40), \\qquad L_{\\text{est}} = 1.15\\cdot\\text{HPWL}",
      substitution: "Δx = 230 µm;  Δy = 140 µm;  HPWL = 230 + 140",
      calculation: "HPWL = 370 µm;  L_est = 1.15 × 370 = 425.5 µm;  C_wire = 425.5 × 0.18 fF/µm = 76.6 fF",
      finalAnswer: "HPWL = 370 µm,  L_est = 425.5 µm,  C_wire = 76.6 fF",
      interpretation:
        "Even a moderate 370 µm bounding span contributes ~77 fF—equivalent to nearly 38 minimum-sized gate inputs!",
    },
    applications: [
      "Useful skew purposefully advances or delays selected leaf clock buffers in CTS to steal spare margin from adjacent slack-rich pipeline stages.",
      "Timing-driven placement pulls critical-path cells closer together even at slightly higher total chip wirelength.",
    ],
    commonMistakes: [
      "Running CTS using ordinary asymmetric logic buffers instead of duty-cycle-balanced clock buffers (warping clock pulse width).",
      "Allowing M2 and M3 to route parallel in the same preferred direction, triggering unroutable track shorts/congestion.",
    ],
    summary: [
      "Analytical placement minimizes timing-weighted HPWL while respecting row legalization and bin congestion.",
      "CTS balances clock insertion skew across flip-flops before Manhattan global and detailed routing finalize copper geometry.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch9-q1",
        type: "numerical",
        prompt: "What is the HPWL of a 3-pin net with pin coordinates (10, 20), (50, 90), and (110, 45) µm?",
        options: ["170 µm", "100 µm", "215 µm"],
        correctIndex: 0,
        explanation: "x_span = 110 − 10 = 100 µm; y_span = 90 − 20 = 70 µm; HPWL = 100 + 70 = 170 µm.",
        wrongReason: "Compute bounding box width + height across ALL three pins.",
        chapterRef: "ch-09-standard-cell-placement-and-rou",
      },
      {
        id: "vlsi-ch9-q2",
        type: "conceptual",
        prompt: "Why do standard-cell routers alternate horizontal and vertical preferred directions across adjacent metal layers (e.g., M2 horizontal, M3 vertical)?",
        options: [
          "Orthogonal tracks cross cleanly with vias instead of blocking parallel corridors across the entire chip",
          "Electrons cannot turn 90 degrees on one layer",
          "Vertical copper has zero resistance",
        ],
        correctIndex: 0,
        explanation: "Manhattan layering avoids planar crossing intersections, allowing dense arbitrary interconnect topologies.",
        wrongReason: "Without alternating preferred directions, signals trap each other in 2D planar mazes.",
        chapterRef: "ch-09-standard-cell-placement-and-rou",
      },
      {
        id: "vlsi-ch9-q3",
        type: "mcq",
        prompt: "Why does Clock Tree Synthesis (CTS) employ specialized clock buffers with matched rise and fall delays?",
        options: [
          "To preserve clock 50% duty cycle across dozens of cascaded buffer levels",
          "To halve VDD voltage automatically",
          "To eliminate all metal vias",
        ],
        correctIndex: 0,
        explanation: "Asymmetric rise/fall delays accumulate across long chains, collapsing clock high or low pulse width ('pulse shrinking').",
        wrongReason: "Duty-cycle distortion directly threatens falling-edge or half-cycle timing paths.",
        chapterRef: "ch-09-standard-cell-placement-and-rou",
      },
      {
        id: "vlsi-ch9-q4",
        type: "conceptual",
        prompt: "What happens during the 'Legalization' step right after Global Placement?",
        options: [
          "Cells snap precisely onto horizontal VDD/GND standard-cell rows with zero cell overlaps",
          "Copper tracks are etched onto silicon",
          "RTL Verilog is compiled into gates",
        ],
        correctIndex: 0,
        explanation: "Global placement treats cell clouds smoothly and leaves slight overlaps; legalization enforces discrete grid/row compliance.",
        wrongReason: "Think of Legalization as geometric row-grid compliance prior to CTS.",
        chapterRef: "ch-09-standard-cell-placement-and-rou",
      },
      {
        id: "vlsi-ch9-q5",
        type: "application",
        prompt: "What is 'Useful Skew' in advanced physical design?",
        options: [
          "Intentionally adjusting leaf clock arrival time to borrow spare time from an easy stage for an adjacent tight critical stage",
          "Broken clock wires left unconnected",
          "Random thermal noise on clock lines",
        ],
        correctIndex: 0,
        explanation: "Strategic positive/negative skew redistributes setup slack across consecutive pipeline stages safely within hold limits.",
        wrongReason: "Useful skew is an intentional optimization, unlike accidental process skew.",
        chapterRef: "ch-09-standard-cell-placement-and-rou",
      },
    ],
    references: [
      "Kahng, A. B., Lienig, J., Markov, I. L., & Hu, J. VLSI Physical Design.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 10 to sign off routed layouts with multi-corner On-Chip Variation (OCV) Static Timing Analysis.",
  },
  {
    id: "ch-10-static-timing-analysis-and-setu",
    number: 10,
    title: "Static Timing Analysis and Setup/Hold",
    readingMinutes: 17,
    badgeTitle: "TIMING SIGNOFF ARCHITECT",
    introduction: {
      overview:
        "After routing extracts real wire R and C parasitics into SPEF files, Static Timing Analysis (STA) exhaustively evaluates every register-to-register timing graph across slow/fast process, voltage, temperature (PVT) corners plus local On-Chip Variation (OCV) derating.",
      whyItMatters:
        "Dynamic simulation tests only the paths activated by test vectors; STA guarantees 100% path coverage—verifying no setup or hold violation lurks anywhere on the die.",
      realWorldConnection:
        "Tape-out signoff requires Worst Negative Slack (WNS ≥ 0) and Total Negative Slack (TNS = 0) across multi-mode multi-corner (MMMC) STA scenarios including crosstalk delta-delays.",
      prerequisites: "Course 03 Chapter 8 basic setup/hold inequalities and Chapter 9 routed wire delays.",
    },
    prerequisiteBridge:
      "Refers back to Course 03 Chapter 8 for fundamental single-corner setup/hold definitions and extends them with SPEF parasitic extraction, OCV derating, CRPR, and clock jitter uncertainty.",
    equationIds: ["VLSI-STA-001"],
    labPredictionPrompt:
      "Compute how an 8% late On-Chip Variation (OCV) derating factor plus 90 ps clock jitter tightens a 1.0 ns clock period.",
    learningObjectives: [
      "Trace Required Time, Arrival Time, and Timing Slack across topological DAG timing graphs.",
      "Apply Multi-Corner (SS/FF, voltage, temperature) and On-Chip Variation (OCV) derate multipliers to launch/capture paths.",
      "Account for clock uncertainty (PLL jitter + margin) and Common Path Pessimism Removal (CRPR).",
      "Execute targeted ECO fixes: upsizing/LVT-swapping for setup violations vs. delay-buffer insertion for hold violations.",
    ],
    foundationalConcepts: [
      "Arrival Time vs. Required Time (Slack = RT − AT for setup): positive slack means timing meets target with margin; negative slack means failure.",
      "On-Chip Variation (OCV) Derating: accounts for microscopic wafer variation across the die by derating late data paths slightly slower (e.g., ×1.08) and early capture clock paths slightly faster (×0.92).",
      "CRPR (Common Path Pessimism Removal): strips artificial opposite derates along shared upstream clock trunks so the same buffer isn't simultaneously modeled as both fast and slow.",
    ],
    detailedTheory: [
      {
        heading: "Topological STA Graph and Signoff Corners",
        body: "Unlike SPICE, which integrates differential equations over specific input waveforms, STA models each timing arc as a fixed worst/best delay in a Directed Acyclic Graph (DAG) and propagates Arrival Times forward and Required Times backward in linear O(V + E) time. Setup signoff checks Slow-Slow / Low-VDD / High-Temp (or Low-Temp inverse dependence in advanced FinFETs), while Hold signoff checks Fast-Fast / High-VDD corners where gates race fastest.",
        assumptions: "Synchronous static CMOS with clean `.sdc` exceptions (false/multicycle paths).",
      },
      {
        heading: "OCV Derating, Uncertainty, and ECO Closure",
        body: "For a 1.0 GHz signoff corner, launch path delay t_data = t_cq + t_comb multiplies by late derate k_late (> 1), while clock jitter margin t_unc subtracts directly from available capture window: Setup Slack = T_clk + t_skew − t_unc − (k_late · t_data + t_su). To cure small setup misses post-route without re-running full placement, engineers perform Engineering Change Orders (ECOs) swapping critical cells to Low-Vth (LVT) equivalents (same footprint, faster switching) or inserting hold buffers cleanly on fast paths.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 10.1 — Multi-corner STA launch/capture timing paths with OCV derating and shared-clock CRPR adjustment.",
    },
    equations: [
      {
        label: "OCV-Derated Setup Timing Slack",
        latex: "\\text{Slack}_{\\text{setup}} = (T_{clk} + t_{\\text{skew}} - t_{\\text{unc}}) - \\left(k_{\\text{late}}(t_{cq} + t_{\\text{comb}}) + t_{su}\\right)",
        variables: [
          { symbol: "k_{\\text{late}}", meaning: "Late OCV path derating factor (e.g. 1.08)", unit: "dimensionless" },
          { symbol: "t_{\\text{unc}}", meaning: "Clock uncertainty (PLL jitter + margin)", unit: "ns" },
          { symbol: "t_{\\text{skew}}", meaning: "Capture minus launch clock arrival skew", unit: "ns" },
        ],
      },
    ],
    derivationSteps: [
      "Multiply nominal launch data path (t_cq + t_comb) by late OCV derating factor k_late to bound local process slow-down.",
      "Compute effective Required Time at capture FF D-pin: RT = T_clk + t_skew − t_unc − t_su.",
      "Subtract Arrival Time AT = k_late (t_cq + t_comb) from Required Time RT to obtain Setup Slack.",
    ],
    workedExample: {
      title: "1.0 GHz OCV-Derated Setup Signoff Check",
      given: "Target 1.0 GHz clock (T_clk = 1.000 ns), nominal launch t_cq + t_comb = 0.720 ns, late OCV derate k_late = 1.08, zero nominal skew (t_skew = 0), clock jitter uncertainty t_unc = 0.090 ns, capture FF t_su = 0.080 ns.",
      required: "Derated Arrival Time AT, Required Time RT, and Setup Slack.",
      formulaLatex: "\\text{AT} = 1.08\\times 0.720, \\qquad \\text{RT} = 1.000 - 0.090 - 0.080",
      substitution: "AT = 0.7776 ns;  RT = 0.8300 ns",
      calculation: "Slack = RT − AT = 0.8300 − 0.7776 = +0.0524 ns (+52.4 ps)",
      finalAnswer: "AT = 777.6 ps,  RT = 830.0 ps,  Setup Slack = +52.4 ps (Closed)",
      interpretation:
        "Although nominal delay (720 ps) looked 280 ps shy of 1.0 ns, OCV derating, PLL jitter, and setup consume 227.6 ps—leaving a realistic +52.4 ps signoff margin.",
    },
    applications: [
      "Post-route `swap_vt` ECOs convert HVT cells into faster SVT/LVT drop-ins without disturbing routed metal tracks.",
      "Crosstalk-aware STA adds victim-aggressor Miller coupling delta-delays when switching neighbors run in opposite directions.",
    ],
    commonMistakes: [
      "Checking setup only in SS while ignoring Hold checks in the FF corner (where gates run fastest and hold fails first).",
      "Forgetting CRPR removal on shared clock trunks, generating bogus negative hold slacks that cause unnecessary buffer bloat.",
    ],
    summary: [
      "Static Timing Analysis verifies every synchronous path in O(V + E) time without vector simulation dependence.",
      "Signoff accounts for PVT corners, OCV derating, clock uncertainty, and CRPR before releasing GDSII.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch10-q1",
        type: "numerical",
        prompt: "If Required Time RT = 950 ps and Arrival Time AT = 990 ps on a critical register path, what is the Setup Slack?",
        options: ["−40 ps (Setup violation)", "+40 ps (Pass)", "+1940 ps"],
        correctIndex: 0,
        explanation: "Setup Slack = RT − AT = 950 − 990 = −40 ps, meaning data arrives 40 ps too late.",
        wrongReason: "Always subtract AT from RT (RT − AT) for setup slack.",
        chapterRef: "ch-10-static-timing-analysis-and-setu",
      },
      {
        id: "vlsi-ch10-q2",
        type: "conceptual",
        prompt: "What does Common Path Pessimism Removal (CRPR) fix during OCV Static Timing Analysis?",
        options: [
          "Removes impossible artificial divergence where shared upstream clock buffers were treated as fast on one branch and slow on the other",
          "Deletes the entire clock tree",
          "Ignores wire resistance completely",
        ],
        correctIndex: 0,
        explanation: "A single physical buffer along the common clock trunk cannot run simultaneously at slow and fast OCV extremes.",
        wrongReason: "CRPR restores exact physical consistency along shared launch/capture clock trunks.",
        chapterRef: "ch-10-static-timing-analysis-and-setu",
      },
      {
        id: "vlsi-ch10-q3",
        type: "mcq",
        prompt: "Which PVT corner is typically most critical for uncovering HOLD-time violations?",
        options: [
          "Fast-Fast (FF) process, High VDD, Low/Fastest temperature corner",
          "Slow-Slow (SS) process, Low VDD corner",
          "Powered-off thermal shutdown",
        ],
        correctIndex: 0,
        explanation: "Hold breaks when launch data races through logic too fast; FF/High-VDD maximizes gate speed.",
        wrongReason: "SS/Low-VDD makes paths slow (worst for Setup, easy for Hold).",
        chapterRef: "ch-10-static-timing-analysis-and-setu",
      },
      {
        id: "vlsi-ch10-q4",
        type: "conceptual",
        prompt: "During late post-route ECO timing closure, why do engineers prefer swapping a cell from SVT to LVT over inserting new buffers?",
        options: [
          "VT swapping keeps the exact same cell footprint and pins, preserving existing routed metal tracks without creating congestion",
          "LVT cells consume zero leakage power",
          "LVT cells require no power rails",
        ],
        correctIndex: 0,
        explanation: "Threshold-voltage implants modify channel doping only, keeping identical physical geometry (at higher leakage cost).",
        wrongReason: "LVT actually increases static leakage, which is why it is applied selectively only on failing critical paths.",
        chapterRef: "ch-10-static-timing-analysis-and-setu",
      },
      {
        id: "vlsi-ch10-q5",
        type: "application",
        prompt: "What happens to a victim wire's delay when two adjacent neighbor aggressor lines switch in the OPPOSITE direction simultaneously?",
        options: [
          "Miller coupling doubles effective sidewall capacitance, adding positive delta-delay to the victim path",
          "Signal propagates faster via negative resistance",
          "Crosstalk cancels wire resistance",
        ],
        correctIndex: 0,
        explanation: "Opposite-direction transitions induce ΔV = 2 VDD across coupling cap C_c, increasing effective switching delay.",
        wrongReason: "Same-direction switching speeds up the victim (important for Hold!), whereas opposite-direction slows it down (important for Setup!).",
        chapterRef: "ch-10-static-timing-analysis-and-setu",
      },
    ],
    references: [
      "Bhasker, J., & Chadha, R. Static Timing Analysis for Nanometer Designs: A Practical Approach.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 11 to trade off Power, Performance, and Area (PPA) via clock gating, multi-Vth cells, and voltage islands.",
  },
  {
    id: "ch-11-power-performance-and-area-optim",
    number: 11,
    title: "Power, Performance and Area Optimization",
    readingMinutes: 16,
    badgeTitle: "PPA OPTIMIZATION ARCHITECT",
    introduction: {
      overview:
        "Closing timing alone is no longer sufficient—competitive silicon demands balancing Power, Performance, and Area (PPA) simultaneously using integrated clock gating, multi-threshold cell mixing, operand isolation, and multi-voltage islands.",
      whyItMatters:
        "Often over 40% of total chip dynamic power burns inside continuously toggling clock trees and idle register banks; cutting unnecessary clock toggles saves huge energy with near-zero area overhead.",
      realWorldConnection:
        "Mobile application processors deploy Unified Power Format (UPF) rules pairing HVT cells on 80% of non-critical paths with power-gated dark islands and glitch-free ICG cells.",
      prerequisites: "Chapter 10 STA slack margins and Course 02 Chapter 12 dynamic power.",
    },
    prerequisiteBridge:
      "Builds upon Course 02 Chapter 12 switching energy and Chapter 10 STA slack headroom to quantify clock-gating power savings and multi-Vth leakage/speed optimization.",
    equationIds: ["VLSI-PPA-001"],
    labPredictionPrompt:
      "Estimate the dynamic power saved by gating the clock feeding a 64-bit vector unit that sits idle 60% of clock cycles.",
    learningObjectives: [
      "Partition chip total power into active dynamic, clock-tree dynamic, short-circuit, and subthreshold/gate leakage.",
      "Design latch-based glitch-free Integrated Clock Gating (ICG) cells safely within enable setup timing.",
      "Apply Multi-Vth (HVT/SVT/LVT) selective assignment using positive STA timing slack.",
      "Quantify system-level power reductions from clock gating, operand isolation, and power gating.",
    ],
    foundationalConcepts: [
      "Integrated Clock Gating (ICG): pairs a negative-level D-latch with an AND gate so enable changes mid-cycle never chop/glitch the high clock pulse.",
      "Multi-Vth Slack Harvesting: non-critical paths with huge positive setup slack use slow High-Vth (HVT) cells to slash exponential leakage by ~5×–10× while keeping critical paths LVT.",
      "Power Gating (MTCMOS): high-Vth header/footer sleep transistors disconnect VDD/GND entirely from dormant blocks, eliminating static leakage at wakeup latency cost.",
    ],
    detailedTheory: [
      {
        heading: "Latch-Based Clock Gating Mechanics",
        body: "Simply ANDing `clk & enable` directly risks clipping or double-pulsing the clock whenever `enable` glitches while `clk = 1`. Inserting a level-sensitive latch transparent ONLY when `clk = 0` locks `en_latched` firmly before `clk` rises, ensuring clean full-width clock pulses downstream. When a functional unit draws P_clk in its flip-flops and local clock subtree and sits idle fraction β_idle with gating efficiency η_gate, saved power equals β_idle · η_gate · P_clk.",
        assumptions: "Glitch-free rising-edge ICG cell with zero static leakage change.",
      },
      {
        heading: "Multi-Vth Assignment and Power Domains (UPF)",
        body: "Because subthreshold off-current scales exponentially with (−Vth / S), raising Vth by just 120 mV drops standby leakage ~100× while adding only ~15–20% delay. Synthesis/P&R swaps every non-critical gate onto HVT first, escalating selectively to SVT/LVT strictly on paths with negative or tight slack. For long idle durations (milliseconds), UPF power-gating switches plus retention flip-flops and isolation clamps cut leakage by >98%.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 11.1 — Glitch-free latch + AND Integrated Clock Gating (ICG) cell timing vs. unsafe raw AND gating.",
    },
    equations: [
      {
        label: "Clock-Gating Dynamic Power Reduction",
        latex: "P_{\\text{saved}} = \\beta_{\\text{idle}} \\cdot \\eta_{\\text{ICG}} \\cdot P_{\\text{clk\\_subtree}}, \\qquad P_{\\text{total}} = P_{\\text{dyn}} + P_{\\text{leak}}",
        variables: [
          { symbol: "\\beta_{\\text{idle}}", meaning: "Fraction of clock cycles block sits idle", unit: "fraction" },
          { symbol: "\\eta_{\\text{ICG}}", meaning: "Effective gating fraction after ICG cell overhead", unit: "fraction" },
          { symbol: "P_{\\text{clk\\_subtree}}", meaning: "Dynamic power of gated registers + local clock leaves", unit: "mW" },
        ],
      },
    ],
    derivationSteps: [
      "Isolate dynamic power belonging to the target block's clock leaves and clocked flip-flop inputs (P_clk_subtree).",
      "Multiply by idle cycle duty factor β_idle when downstream state must hold unchanged.",
      "Apply efficiency factor η_ICG accounting for residual ICG latch switching power to find net mW saved.",
    ],
    workedExample: {
      title: "Integrated Clock Gating (ICG) Power Savings on a Vector Unit",
      given: "A 64-bit SIMD accelerator burns 180.0 mW total dynamic power when active, of which 35% (63.0 mW) drives its registers and local clock leaves. Workload profiling shows the unit idles 60% of cycles (β_idle = 0.60); ICG efficiency η_ICG = 0.95.",
      required: "Saved average dynamic power P_saved and percentage reduction across the accelerator.",
      formulaLatex: "P_{\\text{saved}} = 0.60 \\times 0.95 \\times 63.0\\,\\text{mW}",
      substitution: "P_clk_subtree = 0.35 × 180.0 = 63.0 mW;  P_saved = 0.60 × 0.95 × 63.0",
      calculation: "P_saved = 0.57 × 63.0 = 35.91 mW;  Percent reduction = 35.91 / 180.0 = 19.95%",
      finalAnswer: "35.9 mW saved (20.0% overall dynamic power reduction)",
      interpretation:
        "Inserting tiny shared ICG cells on multibit enable banks recaptures 20% of dynamic power with negligible silicon area penalty.",
    },
    applications: [
      "Operand isolation freezes combinational inputs to wide multipliers (`A_iso = en ? A : 0`) whenever outputs are unused, stopping wasted internal toggles.",
      "Voltage islands supply 0.95 V solely to high-speed CPU cores while peripherals stay at 0.72 V via level shifters.",
    ],
    commonMistakes: [
      "Clock-gating individual 1-bit flip-flops (ICG cell area and leakage exceed single-bit clock savings; amortize across ≥ 8–16 bits).",
      "Using a plain unlatched `assign gclk = clk & en;` gate, creating runt clock glitches.",
    ],
    summary: [
      "PPA optimization exploits unused timing slack (HVT swapping) and idle cycles (latch-based ICG clock gating) systematically.",
      "Level shifters and isolation cells enable safe multi-voltage and power-gated UPF subsystems.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch11-q1",
        type: "numerical",
        prompt: "If a register bank's clock subtree draws 40 mW continuously, sits idle 75% of the time, and is gated at 90% efficiency, how much power is saved?",
        options: ["27.0 mW", "36.0 mW", "10.0 mW"],
        correctIndex: 0,
        explanation: "P_saved = 0.75 × 0.90 × 40 mW = 27.0 mW.",
        wrongReason: "Multiply idle fraction, efficiency, and subtree power together.",
        chapterRef: "ch-11-power-performance-and-area-optim",
      },
      {
        id: "vlsi-ch11-q2",
        type: "conceptual",
        prompt: "Why does an Integrated Clock Gating (ICG) cell include an active-low D-latch ahead of the clock AND gate?",
        options: [
          "To hold the enable signal completely constant while `clk = 1`, preventing clipped or double-glitch clock pulses",
          "To double clock frequency",
          "To invert VDD to negative voltage",
        ],
        correctIndex: 0,
        explanation: "Latching `enable` during `clk = 0` ensures clean glitch-free transitions throughout the high clock phase.",
        wrongReason: "Direct combinational gating `clk & en` creates fatal runt pulses whenever `en` bounces.",
        chapterRef: "ch-11-power-performance-and-area-optim",
      },
      {
        id: "vlsi-ch11-q3",
        type: "mcq",
        prompt: "In a Multi-Vth library, which transistor flavor is best suited for abundant paths that already have +500 ps positive setup slack?",
        options: ["High-Vth (HVT) cells", "Low-Vth (LVT) cells", "Ultra-Low-Vth (uLVT) cells"],
        correctIndex: 0,
        explanation: "HVT trades spare speed slack for drastically lower static subthreshold leakage current.",
        wrongReason: "LVT/uLVT burn orders of magnitude higher standby leakage and should be reserved strictly for tight critical paths.",
        chapterRef: "ch-11-power-performance-and-area-optim",
      },
      {
        id: "vlsi-ch11-q4",
        type: "conceptual",
        prompt: "Why are isolation cells required at the output pins of a power-gated block before feeding an always-on block?",
        options: [
          "When powered off, floating output nodes drift to mid-rail voltages that would trigger huge crowbar current inside always-on receivers",
          "To amplify the signal from 1 V to 10 V",
          "To replace ground wires",
        ],
        correctIndex: 0,
        explanation: "Isolation cells clamp powered-down outputs to clean known '0' or '1' rails during sleep.",
        wrongReason: "A floating mid-rail input turns both NMOS and PMOS on inside downstream always-on CMOS gates.",
        chapterRef: "ch-11-power-performance-and-area-optim",
      },
      {
        id: "vlsi-ch11-q5",
        type: "application",
        prompt: "What happens if you swap `VDD` to a block down from 1.0 V to 0.7 V while keeping its communication partner at 1.0 V?",
        options: [
          "Signal crossings require dual-rail Level Shifter cells to prevent static leakage and restore full swing",
          "Copper wires melt at voltage mismatches",
          "Clock signals vanish completely",
        ],
        correctIndex: 0,
        explanation: "A 0.7 V '1' driving a 1.0 V CMOS gate fails to shut off the 1.0 V PMOS pull-up completely without a level shifter.",
        wrongReason: "Multi-voltage domains must insert level shifters cleanly across domain boundaries.",
        chapterRef: "ch-11-power-performance-and-area-optim",
      },
    ],
    references: [
      "Keating, M., Flynn, D., Aitken, R., Gibbons, A., & Shi, K. Low Power Methodology Manual.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 12 to complete physical signoff: DRC, LVS, plasma antenna ratios, and GDSII tape-out.",
  },
  {
    id: "ch-12-design-rule-checking-and-physi",
    number: 12,
    title: "Design Rule Checking and Physical Verification",
    readingMinutes: 16,
    badgeTitle: "GDSII SIGNOFF ENGINEER",
    introduction: {
      overview:
        "Before releasing final GDSII mask polygons to the foundry, Physical Verification enforces thousands of manufacturing Design Rule Checks (DRC), Layout-Versus-Schematic (LVS) topological isomorphism, Electrical Rule Checks (ERC), and plasma antenna limits.",
      whyItMatters:
        "Ignoring even one width/spacing DRC rule, missing one via connection, or exceeding the plasma antenna ratio during BEOL etching can rupture thin gate oxides across an entire wafer lot.",
      realWorldConnection:
        "Every tape-out closes with 'Clean GDSII' signoff across Calibre/ICV DRC, LVS, Antenna, Density/CMP fill, and Electromigration checks before photomasks are written.",
      prerequisites: "Chapter 9 routed metal geometries and Course 01 RIE etching/CMP.",
    },
    prerequisiteBridge:
      "Concludes Course 04 by closing the physical loop back to Course 01 lithography/RIE/CMP rules—verifying GDSII geometry against the Chapter 7 synthesized netlist and quantifying plasma antenna ratios.",
    equationIds: ["VLSI-DRC-001"],
    labPredictionPrompt:
      "Determine how a floating Metal 4 wire connected to a single thin gate oxide can destroy that transistor during plasma etching—and how jumping briefly up to Metal 5 fixes it.",
    learningObjectives: [
      "Categorize foundry Design Rule Checks (width, spacing, enclosure, notch, metal density for CMP).",
      "Explain Layout-Versus-Schematic (LVS) netlist extraction and graph isomorphism verification.",
      "Diagnose plasma-induced Antenna Effect oxide charging and fix violations via metal jumpers or reverse diodes.",
      "Calculate metal-to-gate-oxide area Antenna Ratio R_ant = A_metal / A_gate_ox against foundry limits.",
    ],
    foundationalConcepts: [
      "Design Rule Checking (DRC): enforces lithographic resolution, alignment overlay tolerance, and CMP metal-fill uniformity across every mask layer.",
      "Layout-Versus-Schematic (LVS): extracts physical transistors and nets directly from GDSII polygons and proves 1:1 structural equality against the Verilog/SPICE netlist.",
      "Plasma Antenna Effect: during BEOL plasma etching of layer Mk, long floating Mk wires act as charge-collecting antennas that discharge high voltage straight down through connected gate oxides until higher layers complete the source/drain path.",
    ],
    detailedTheory: [
      {
        heading: "DRC, Metal Density, and LVS Verification",
        body: "DRC verifies local spacing, minimum track widths, minimum via overlap enclosures, and global tile metal density (typically 25%–70% so Chemical-Mechanical Polishing planes down flat without dishing). Even if DRC is spotless, a single shorted net or floating well breaks functionality—LVS traces active regions beneath poly gates to recognize FET W/L dimensions, extracts connectivity up through contacts/vias, and matches graph isomorphism against the logical schematic.",
        assumptions: "Single-layer cumulative plasma charge model without multi-layer accumulation weighting.",
      },
      {
        heading: "Plasma Antenna Charging and Repair",
        body: "Consider etching Metal 4 before Metal 5 is deposited. Any floating Metal 4 segment touching a gate poly (via lower contacts) collects plasma ions proportional to exposed metal perimeter/area A_metal, funneling stress current through tiny gate oxide area A_gate_ox. If ratio R_ant = A_metal / A_gate_ox exceeds foundry limit R_max, Fowler-Nordheim tunneling degrades or punctures the oxide! Repair inserts a 'metal jumper' breaking the long M4 line up onto M5 right near the gate, or attaches a tiny reverse-biased 'antenna diode' bleeding charge harmlessly to substrate.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 12.1 — Floating M4 plasma charge funneling into gate oxide vs. M5 bridge-jumper and antenna-diode protection.",
    },
    equations: [
      {
        label: "BEOL Plasma Antenna Ratio Verification",
        latex: "R_{\\text{ant}} = \\frac{A_{\\text{metal}}}{A_{\\text{gate,ox}}} \\le R_{\\max}",
        variables: [
          { symbol: "A_{\\text{metal}}", meaning: "Exposed floating metal area (or perimeter-weighted area) during layer etch", unit: "µm²" },
          { symbol: "A_{\\text{gate,ox}}", meaning: "Connected downstream gate oxide area", unit: "µm²" },
          { symbol: "R_{\\max}", meaning: "Foundry maximum allowable antenna ratio", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute exposed area of the unbroken floating metal segment A_metal = width × length.",
      "Sum active gate oxide areas (W × L) of all receiving transistor gates attached to that node prior to higher-layer completion.",
      "Verify R_ant = A_metal / A_gate_ox ≤ R_max; if violated, break the metal segment with an upper-layer jumper close to the gate.",
    ],
    workedExample: {
      title: "Metal 4 Antenna Ratio Violation Check and Jumper Fix",
      given: "During Metal 4 RIE plasma etching, a floating M4 segment of width w = 0.20 µm and length L = 400 µm connects to two receiving gate inputs each having W = 0.50 µm, L_g = 0.10 µm. Foundry limit R_max = 400.",
      required: "Compute Antenna Ratio R_ant, verify compliance, and determine maximum safe M4 length adjacent to the gates when jumping to M5.",
      formulaLatex: "A_{\\text{metal}} = w \\cdot L, \\qquad A_{\\text{gate,ox}} = 2(W \\cdot L_g), \\qquad R_{\\text{ant}} = \\frac{A_{\\text{metal}}}{A_{\\text{gate,ox}}}",
      substitution: "A_metal = 0.20 × 400 = 80.0 µm²;  A_gate,ox = 2 × (0.50 × 0.10) = 0.10 µm²",
      calculation: "R_ant = 80.0 / 0.10 = 800 > 400 (VIOLATION!);  Max M4 area = 400 × 0.10 = 40.0 µm² → L_max = 40.0 / 0.20 = 200 µm",
      finalAnswer: "R_ant = 800 (Fails R_max = 400);  Jump to M5 within ≤ 200 µm of gates",
      interpretation:
        "Breaking the 400 µm M4 route onto M5 near the receiving gates keeps the exposed M4 segment during M4 etching below 200 µm until M5 stitches them together cleanly after M4 etch ends.",
    },
    applications: [
      "Dummy metal CMP fill inserts floating grounded/dummy copper tiles into empty regions automatically prior to GDSII stream-out.",
      "Double/EUV multi-patterning color checking runs inside DRC to guarantee odd-cycle coloring conflicts never break mask splits.",
    ],
    commonMistakes: [
      "Confusing LVS (topology/connectivity verification) with DRC (single/multi-layer spacing and geometry compliance); both must pass independently.",
      "Fixing an antenna error by jumping DOWN to M1 instead of UP to M5 (lower layers were already etched and stitched earlier, which fails to isolate M4!).",
    ],
    summary: [
      "Tape-out signoff requires clean DRC (foundry geometry/CMP), LVS (netlist-to-layout match), ERC, and Antenna compliance.",
      "Jumpering UP to a higher metal layer or adding a substrate bleed diode protects fragile gate oxides from plasma antenna breakdown.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch12-q1",
        type: "numerical",
        prompt: "An M3 route has area 30 µm² and feeds a gate oxide of area 0.05 µm². What is the Antenna Ratio R_ant?",
        options: ["600", "1.5", "150"],
        correctIndex: 0,
        explanation: "R_ant = A_metal / A_gate_ox = 30 / 0.05 = 600.",
        wrongReason: "Divide floating metal area directly by connected gate oxide area.",
        chapterRef: "ch-12-design-rule-checking-and-physi",
      },
      {
        id: "vlsi-ch12-q2",
        type: "conceptual",
        prompt: "When fixing a Metal 3 antenna violation, why must a metal jumper hop UP to Metal 4 rather than DOWN to Metal 2?",
        options: [
          "Metal 4 hasn't been deposited yet during Metal 3 etching, keeping the long M3 wire isolated from the gate oxide until M4 is etched",
          "Metal 2 cannot connect to vias",
          "Metal 4 blocks all electric current forever",
        ],
        correctIndex: 0,
        explanation: "Lower layers are already physically connected before M3 is etched; hopping UP breaks the electrical link during M3 plasma exposure.",
        wrongReason: "Trace the chronological bottom-up BEOL build order from Course 01.",
        chapterRef: "ch-12-design-rule-checking-and-physi",
      },
      {
        id: "vlsi-ch12-q3",
        type: "mcq",
        prompt: "Which physical verification check catches a missing VDD tie or two shorted signal nets that still obey minimum width/spacing rules?",
        options: ["Layout-Versus-Schematic (LVS)", "Metal density fill", "Antenna diode check"],
        correctIndex: 0,
        explanation: "LVS compares the extracted GDSII circuit graph directly against the logical golden netlist.",
        wrongReason: "DRC only inspects geometric widths/spacings and misses logical net shorts or opens.",
        chapterRef: "ch-12-design-rule-checking-and-physi",
      },
      {
        id: "vlsi-ch12-q4",
        type: "conceptual",
        prompt: "Why do foundries enforce minimum metal pattern density rules (and insert dummy CMP fill tiles) on every copper layer?",
        options: [
          "To prevent copper dishing and oxide erosion during Chemical-Mechanical Polishing (CMP)",
          "To double chip operating temperature",
          "To slow down clock routing",
        ],
        correctIndex: 0,
        explanation: "Sparse regions polish softer dielectric faster than dense copper islands, destroying planarity for upper metal lithography.",
        wrongReason: "Uniform density keeps CMP flat across the entire die.",
        chapterRef: "ch-12-design-rule-checking-and-physi",
      },
      {
        id: "vlsi-ch12-q5",
        type: "application",
        prompt: "How does an 'antenna diode' placed near a receiving transistor gate protect against plasma charging without altering normal 1 V circuit switching?",
        options: [
          "It remains reverse-biased during normal switching, yet breaks down softly or conducts plasma surge current harmlessly into the substrate",
          "It shorts the gate permanently to VDD",
          "It disconnects the gate after fabrication",
        ],
        correctIndex: 0,
        explanation: "A tiny p-n diffusion attached to the metal provides a safe substrate bleed path for high-voltage plasma charge before gate oxide ruptures.",
        wrongReason: "Reverse-biased junction capacitance adds tiny fF load while remaining non-conducting during normal operation.",
        chapterRef: "ch-12-design-rule-checking-and-physi",
      },
    ],
    references: [
      "Kahng, A. B., Lienig, J., Markov, I. L., & Hu, J. VLSI Physical Design.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration:
      "Continue to LAB-04 VLSI Design Studio to synthesize Verilog RTL, inspect 3D metal layers/vias, and close timing paths interactively.",
  },
];
