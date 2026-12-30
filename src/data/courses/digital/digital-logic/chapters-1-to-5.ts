import { ChapterContent } from "@/types/learning";

export const DIGITAL_LOGIC_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-digital-number-systems",
    number: 1,
    title: "Digital Number Systems",
    readingMinutes: 14,
    badgeTitle: "BINARY ARITHMETIC ANALYST",
    introduction: {
      overview:
        "Digital integrated circuits represent integers, sensor samples, and instruction addresses using two discrete voltage rails—logic '0' and logic '1'—requiring positional base-2, octal, hexadecimal, and signed two's-complement encodings.",
      whyItMatters:
        "Microprocessor ALU overflow bugs, sensor sign-extension errors, and memory address aliasing stem directly from misinterpreting unsigned vs. signed bit-width boundaries.",
      realWorldConnection:
        "Every 32-bit or 64-bit CPU datapath implements subtraction via two's-complement addition so one adder block handles both signed and unsigned operands.",
      prerequisites: "Basic integer arithmetic and powers of two.",
    },
    prerequisiteBridge:
      "Transitions from the physical CMOS voltage rails in Course 02, Chapter 12 to abstract binary positional weights and signed hardware arithmetic.",
    equationIds: ["DIG-NUM-001"],
    labPredictionPrompt:
      "Predict what happens inside an 8-bit ALU when two large positive two's-complement integers (+90 and +70) are added together.",
    learningObjectives: [
      "Convert fluently among binary (base-2), octal (base-8), decimal (base-10), and hexadecimal (base-16).",
      "Form the two's-complement negation of any N-bit integer by bit inversion plus 1.",
      "Determine representable ranges for N-bit unsigned [0, 2^N − 1] and signed two's complement [−2^(N−1), 2^(N−1) − 1].",
      "Distinguish unsigned carry-out from signed two's-complement overflow using sign-bit comparison.",
    ],
    foundationalConcepts: [
      "Positional Weighting: bit b_i in base-2 contributes b_i · 2^i; grouping 4 bits maps cleanly onto one hexadecimal digit [0–9, A–F].",
      "Two's Complement Negation: inverting every bit (~X) produces (2^N − 1 − X), so adding 1 yields 2^N − X ≡ −X (mod 2^N).",
      "Signed Overflow vs. Carry-Out: carry-out flags unsigned wrap-around, whereas signed overflow occurs strictly when two same-sign operands yield an opposite-sign sum (V = C_in,MSB ⊕ C_out,MSB).",
    ],
    detailedTheory: [
      {
        heading: "Base Conversion and Hexadecimal Grouping",
        body: "Because CMOS switches operate most reliably with wide voltage margins between GND and VDD, digital hardware is inherently binary. Hexadecimal offers compact human notation because 16 = 2⁴: each nibble maps to exactly one hex digit (e.g., 1011_0110₂ = B6₁₆). Converting decimal integers to binary applies successive division by 2 tracking remainders from LSB to MSB, while fractional decimals multiply repeatedly by 2.",
        assumptions: "Fixed N-bit register width with standard weighted positional encoding.",
      },
      {
        heading: "Two's-Complement Arithmetic and Overflow Detection",
        body: "Unlike sign-magnitude representation (which suffers from +0 and −0 plus separate subtractor hardware), N-bit two's complement assigns weight −2^(N−1) to the MSB and positive 2^i weights to bits 0 through N − 2. Consequently, there is a unique zero (0000...0) and negation follows −X = ~X + 1. Addition A + (−B) uses standard ripple/lookahead adders unchanged, discarding the carry-out bit while testing signed overflow V = C_(N−1) ⊕ C_N.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 1.1 — 8-bit two's-complement number wheel showing wrap-around boundary at −128 / +127.",
    },
    equations: [
      {
        label: "Two's-Complement Value & Signed Range",
        latex: "X = -b_{N-1} 2^{N-1} + \\sum_{i=0}^{N-2} b_i 2^i, \\qquad -2^{N-1} \\le X \\le 2^{N-1} - 1",
        variables: [
          { symbol: "N", meaning: "Register bit width", unit: "bits" },
          { symbol: "b_{N-1}", meaning: "Most significant sign bit (0 positive, 1 negative)", unit: "logic {0,1}" },
          { symbol: "X", meaning: "Signed integer value", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Sum all positive weights of an N-bit number with b_(N−1) = 0 to find maximum positive integer 2^(N−1) − 1.",
      "Assign weight −2^(N−1) when b_(N−1) = 1 and set remaining bits to 0 to obtain minimum negative value −2^(N−1).",
      "Verify that X + (~X) = 111...1₂ = 2^N − 1, so X + (~X + 1) = 2^N ≡ 0 (mod 2^N).",
    ],
    workedExample: {
      title: "8-Bit Two's-Complement Subtraction and Overflow Check",
      given: "Operands A = +92₁₀ and B = −45₁₀ in an 8-bit signed datapath.",
      required: "8-bit two's-complement representations of +92 and −45, binary sum A + B, and overflow flag status.",
      formulaLatex: "-45 = (\\sim 45_{2}) + 1, \\qquad V = C_{7} \\oplus C_{8}",
      substitution: "+92 = 01011100₂;  +45 = 00101101₂ → ~45 = 11010010₂ → −45 = 11010011₂",
      calculation: "01011100 + 11010011 = (1) 00101111₂;  carry into MSB C7 = 1, carry out C8 = 1 → V = 1 ⊕ 1 = 0",
      finalAnswer: "+92 = 01011100₂, −45 = 11010011₂, Sum = 00101111₂ (+47), V = 0",
      interpretation:
        "Carry-out C8 = 1 is discarded cleanly in modular 8-bit two's-complement arithmetic; zero overflow confirms +47 is exact.",
    },
    applications: [
      "Gray code counters eliminate multi-bit glitch transitions in asynchronous FIFO pointers and rotary encoders because adjacent states differ by only 1 bit.",
      "BCD (Binary Coded Decimal) prevents floating-point rounding errors in financial calculators and 7-segment display drivers.",
    ],
    commonMistakes: [
      "Interpreting carry-out C_out = 1 during two's-complement subtraction as a signed overflow error.",
      "Forgetting to add +1 after inverting all bits when forming two's complement (yielding one's complement instead).",
    ],
    summary: [
      "N-bit two's complement represents [−2^(N−1), 2^(N−1) − 1] with a single zero and unified add/subtract hardware.",
      "Signed overflow occurs only when operands share the same sign and produce a result with the opposite sign.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch1-q1",
        type: "numerical",
        prompt: "What is the minimum (most negative) integer representable in 8-bit two's-complement format?",
        options: ["−127", "−128", "−255"],
        correctIndex: 1,
        explanation: "With N = 8, −2^(8−1) = −2^7 = −128 (bit pattern 10000000₂).",
        wrongReason: "Two's complement is asymmetric by 1 because 0 takes one positive-sign pattern.",
        chapterRef: "ch-01-digital-number-systems",
      },
      {
        id: "dig-ch1-q2",
        type: "numerical",
        prompt: "What is the 8-bit two's-complement representation of −18₁₀?",
        options: ["11101110₂", "10010010₂", "11101101₂"],
        correctIndex: 0,
        explanation: "+18 = 00010010₂; invert → 11101101₂; add 1 → 11101110₂.",
        wrongReason: "Do not confuse sign-magnitude (10010010₂) or one's complement (11101101₂) with two's complement.",
        chapterRef: "ch-01-digital-number-systems",
      },
      {
        id: "dig-ch1-q3",
        type: "conceptual",
        prompt: "When adding two 8-bit signed two's-complement numbers +100 and +50, what occurs?",
        options: [
          "Signed overflow (V = 1), because +150 exceeds +127 and wraps to a negative pattern",
          "Exact positive output +150 in 8 bits",
          "Zero carry into the sign bit",
        ],
        correctIndex: 0,
        explanation: "01100100₂ + 00110010₂ = 10010110₂ (−106), where two positive inputs gave a negative MSB.",
        wrongReason: "+150 lies outside [−128, +127].",
        chapterRef: "ch-01-digital-number-systems",
      },
      {
        id: "dig-ch1-q4",
        type: "mcq",
        prompt: "Why do asynchronous cross-clock FIFO pointers use Gray code instead of straight binary?",
        options: [
          "Consecutive Gray code states change only 1 bit, preventing invalid intermediate multi-bit glitches",
          "Gray code doubles register storage capacity",
          "Gray code avoids power supply connections",
        ],
        correctIndex: 0,
        explanation: "When sampling a multi-bit counter across clock domains, binary rollovers (e.g. 0111→1000) risk sampling bogus intermediate combinations.",
        wrongReason: "Gray code is chosen specifically for single-bit transition adjacency.",
        chapterRef: "ch-01-digital-number-systems",
      },
      {
        id: "dig-ch1-q5",
        type: "application",
        prompt: "Convert hexadecimal 0x3D directly to 8-bit binary.",
        options: ["00111101₂", "00111011₂", "01011101₂"],
        correctIndex: 0,
        explanation: "3₁₆ = 0011₂ and D₁₆ (13) = 1101₂, concatenating to 00111101₂.",
        wrongReason: "Remember D₁₆ = 13₁₀ = 8 + 4 + 1 = 1101₂.",
        chapterRef: "ch-01-digital-number-systems",
      },
    ],
    references: [
      "Mano, M. M., & Ciletti, M. D. Digital Design.",
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
    ],
    furtherExploration: "Proceed to Chapter 2 to formalize algebraic axioms and De Morgan transformations over binary logic variables.",
  },
  {
    id: "ch-02-boolean-algebra-and-logic-fund",
    number: 2,
    title: "Boolean Algebra and Logic Fundamentals",
    readingMinutes: 15,
    badgeTitle: "BOOLEAN ALGEBRA SPECIALIST",
    introduction: {
      overview:
        "Switching circuits obey Huntington's postulates over the two-element set B = {0, 1}, allowing engineers to manipulate and factor complex transistor switching functions algebraically before laying out silicon gates.",
      whyItMatters:
        "Algebraic equivalence directly maps to transistor savings: rewriting an expression using De Morgan duality or consensus eliminates redundant gates, cuts capacitance, and reduces power.",
      realWorldConnection:
        "Inverting CMOS gates (NAND/NOR) naturally invert output polarity; De Morgan's theorems allow designers to bubble-push inverters seamlessly between AND-OR and NAND-NAND networks.",
      prerequisites: "Chapter 1 binary variables and basic logic operations.",
    },
    prerequisiteBridge:
      "Formalizes operations on Chapter 1 binary values using switching algebra axioms and De Morgan duality.",
    equationIds: ["DIG-BOOL-001"],
    labPredictionPrompt:
      "Simplify A + Ā·B intuitively by checking both A = 0 and A = 1 cases before applying Boolean axioms.",
    learningObjectives: [
      "Apply Boolean identities including absorption (X + X·Y = X) and distribution of OR over AND (X + Y·Z = (X + Y)(X + Z)).",
      "Use De Morgan's laws to invert arbitrary multi-variable expressions and convert between AND/OR and NAND/NOR.",
      "Apply the Consensus Theorem (X·Y + X̄·Z + Y·Z = X·Y + X̄·Z) to eliminate redundant terms.",
      "Construct canonical Sum-of-Products (minterms) and Product-of-Sums (maxterms) directly from truth specifications.",
    ],
    foundationalConcepts: [
      "Principle of Duality: any valid Boolean identity remains valid if AND (·) and OR (+) are swapped along with 0 and 1.",
      "De Morgan Inversion Rule: complementing a compound expression swaps every operator (· ↔ +) and complements every literal.",
      "OR-over-AND Distributivity: unlike ordinary real arithmetic, X + (Y · Z) = (X + Y) · (X + Z) holds identically in Boolean algebra.",
    ],
    detailedTheory: [
      {
        heading: "Core Switching Theorems and Non-Arithmetic Identities",
        body: "Unlike real-number algebra, Boolean logic includes idempotence (X + X = X, X · X = X), complementarity (X + X̄ = 1, X · X̄ = 0), and dual distributivity X + YZ = (X + Y)(X + Z). Absorption X + XY = X(1 + Y) = X eliminates narrower redundant branches, while combining X·Y + X̄·Z + Y·Z = X·Y + X̄·Z removes the consensus term YZ because whenever Y = Z = 1, either X = 1 activates XY or X = 0 activates X̄Z.",
        assumptions: "Two-valued combinational Boolean algebra without feedback or propagation delays.",
      },
      {
        heading: "Canonical Forms: Minterms and Maxterms",
        body: "Any N-variable truth table maps uniquely to a Sum of Minterms (Σ m), where each minterm m_i is a full N-literal AND product equal to 1 for exactly one input row, or a Product of Maxterms (Π M), where each maxterm M_i is an N-literal OR sum equal to 0 for one row. Canonical forms guarantee functional completeness and provide a rigorous starting point for systematic reduction.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 2.1 — De Morgan gate equivalence: NAND (bubble-output AND) equals negative-input OR.",
    },
    equations: [
      {
        label: "De Morgan's Theorems & Consensus Identity",
        latex: "\\overline{A \\cdot B} = \\bar{A} + \\bar{B}, \\qquad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}, \\qquad X Y + \\bar{X} Z + Y Z = X Y + \\bar{X} Z",
        variables: [
          { symbol: "A, B, X, Y, Z", meaning: "Boolean switching variables", unit: "logic {0,1}" },
          { symbol: "\\bar{A}", meaning: "Logical complement (NOT A)", unit: "logic {0,1}" },
        ],
      },
    ],
    derivationSteps: [
      "Verify De Morgan's first law exhaustively across all 4 combinations of (A, B) ∈ {0,1}².",
      "To prove Consensus, multiply YZ by (X + X̄) = 1: YZ = XYZ + X̄YZ.",
      "Group XYZ with XY (= XY(1+Z) = XY) and X̄YZ with X̄Z (= X̄Z(1+Y) = X̄Z), leaving XY + X̄Z.",
    ],
    workedExample: {
      title: "De Morgan Expansion and Algebraic Simplification",
      given: "Combinational Boolean expression F(A,B,C) = \\overline{(\\bar{A} + B)(A + C)} + A \\bar{C}.",
      required: "Minimal Sum-of-Products expression using Boolean theorems.",
      formulaLatex: "F = \\overline{(\\bar{A}+B)} + \\overline{(A+C)} + A\\bar{C}",
      substitution: "Apply De Morgan to outer product, then to each inner sum: (A·B̄) + (Ā·C̄) + A·C̄",
      calculation: "Group C̄ terms: A·B̄ + C̄(Ā + A) = A·B̄ + C̄·1 = A·B̄ + C̄",
      finalAnswer: "F = A\\bar{B} + \\bar{C}",
      interpretation:
        "What initially looked like a 4-gate mixed network collapses cleanly into one inverter, one AND, and one OR gate.",
    },
    applications: [
      "Static CMOS pull-up PMOS networks are exact De Morgan duals of pull-down NMOS networks.",
      "Bubble-pushing in schematics converts abstract SOP equations directly into area-efficient NAND-only implementations.",
    ],
    commonMistakes: [
      "Writing (A·B)' = A'·B' instead of swapping the operator to A' + B'.",
      "Splitting complement bars across operators without inverting the operator underneath the bar.",
    ],
    summary: [
      "De Morgan duality swaps AND/OR operators when pushing inversions through logic blocks.",
      "Absorption, distributivity, and consensus theorems systematically eliminate redundant literals and gates.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch2-q1",
        type: "conceptual",
        prompt: "What is the De Morgan dual complement of the expression (A · B̄) + C?",
        options: ["(Ā + B) · C̄", "Ā · B + C̄", "(Ā + B) + C̄"],
        correctIndex: 0,
        explanation: "Complementing swaps + to · and inner · to +, and complements each literal: (A' + B) · C'.",
        wrongReason: "Remember to swap BOTH the outer OR and the inner AND operators.",
        chapterRef: "ch-02-boolean-algebra-and-logic-fund",
      },
      {
        id: "dig-ch2-q2",
        type: "numerical",
        prompt: "Simplify the Boolean expression F = X + X̄·Y.",
        options: ["X + Y", "X · Y", "Y"],
        correctIndex: 0,
        explanation: "Using OR-over-AND distributivity: (X + X̄)(X + Y) = 1 · (X + Y) = X + Y.",
        wrongReason: "Apply X + X̄·Y = (X + X̄)(X + Y) rather than dropping X.",
        chapterRef: "ch-02-boolean-algebra-and-logic-fund",
      },
      {
        id: "dig-ch2-q3",
        type: "mcq",
        prompt: "For a 3-variable truth table with F = 1 on rows m1, m2, m5, how many literals appear in each canonical minterm?",
        options: ["3 literals", "1 literal", "8 literals"],
        correctIndex: 0,
        explanation: "Every canonical minterm of an N-variable function must include all N variables (true or complemented).",
        wrongReason: "Simplified prime implicants may have fewer literals, but canonical minterms always have N literals.",
        chapterRef: "ch-02-boolean-algebra-and-logic-fund",
      },
      {
        id: "dig-ch2-q4",
        type: "conceptual",
        prompt: "Why does Boolean identity X · Y + X̄ · Z + Y · Z simplify to X · Y + X̄ · Z?",
        options: [
          "Whenever Y = Z = 1, either X = 1 satisfies XY or X = 0 satisfies X̄Z, making YZ redundant",
          "Because Y · Z always equals 0 in binary",
          "Because X̄ cancels Z unconditionally",
        ],
        correctIndex: 0,
        explanation: "The consensus term YZ is covered by the union of XY and X̄Z over all binary states.",
        wrongReason: "Test all cases of X ∈ {0,1} when Y = Z = 1.",
        chapterRef: "ch-02-boolean-algebra-and-logic-fund",
      },
      {
        id: "dig-ch2-q5",
        type: "application",
        prompt: "If a Boolean equation X · (X + Y) = X holds true, what is its Boolean dual?",
        options: ["X + (X · Y) = X", "X · (X · Y) = 1", "X̄ + (X · Y) = 0"],
        correctIndex: 0,
        explanation: "Swapping · ↔ + transforms X · (X + Y) = X directly into the absorption law X + (X · Y) = X.",
        wrongReason: "Duality exchanges operators (· and +) and identities (0 and 1), without complementing variables.",
        chapterRef: "ch-02-boolean-algebra-and-logic-fund",
      },
    ],
    references: [
      "Mano, M. M., & Ciletti, M. D. Digital Design.",
      "Roth, C. H., & Kinney, L. L. Fundamentals of Logic Design.",
    ],
    furtherExploration: "Proceed to Chapter 3 to map these algebraic operators onto physical NAND, NOR, XOR, and XNOR gates with electrical noise margins.",
  },
  {
    id: "ch-03-logic-gates-and-truth-tables",
    number: 3,
    title: "Logic Gates and Truth Tables",
    readingMinutes: 15,
    badgeTitle: "UNIVERSAL GATE ARCHITECT",
    introduction: {
      overview:
        "Physical logic gates translate voltage thresholds into truth-table mappings. Because CMOS naturally builds inverting stages, NAND and NOR gates serve as functionally complete building blocks from which every Boolean function can be constructed.",
      whyItMatters:
        "Standard-cell ASIC libraries rely heavily on universal NAND/NOR cells and defined noise margins so cascading thousands of gates never accumulates analog voltage errors.",
      realWorldConnection:
        "Even a single 2-input XOR parity checker or arithmetic half-adder is synthesized under the hood from optimized NAND/OAI/AOI CMOS transistor structures.",
      prerequisites: "Chapter 2 Boolean duality and Course 02 CMOS inverter thresholds.",
    },
    prerequisiteBridge:
      "Connects Chapter 2 De Morgan identities to universal NAND/NOR gate construction and electrical noise-margin specifications from Course 02, Chapter 12.",
    equationIds: ["DIG-GATE-001"],
    labPredictionPrompt:
      "Determine the minimum number of 2-input NAND gates needed to synthesize a 2-input XOR gate (A ⊕ B).",
    learningObjectives: [
      "Verify truth tables and IEEE/ANSI symbols for AND, OR, NOT, NAND, NOR, XOR, and XNOR.",
      "Prove functional completeness of NAND-only and NOR-only gate sets.",
      "Synthesize arbitrary combinational functions using minimum 2-input NAND gates.",
      "Calculate static high and low electrical noise margins NM_H and NM_L from gate datasheet voltages.",
    ],
    foundationalConcepts: [
      "Functional Completeness: a gate set can realize any truth table if it can produce NOT, AND, and OR; both {NAND} alone and {NOR} alone suffice.",
      "Static Noise Margin (NM_H = V_OH − V_IH, NM_L = V_IL − V_OL): maximum DC noise voltage a signal can pick up between driving output and receiving input before misinterpretation.",
      "Odd/Even Parity Gates: XOR outputs 1 when an odd number of inputs are 1; XNOR detects bitwise equality.",
    ],
    detailedTheory: [
      {
        heading: "Universal Gates: NAND and NOR Equivalence",
        body: "Tying the inputs of a 2-input NAND together gives NOT: (A·A)' = A'. Adding a NAND-inverter after a NAND yields AND, while inverting both inputs beforehand produces (A'·B')' = A + B (OR). Dually, tying NOR inputs gives NOT, inverting output gives OR, and inverting inputs gives (A' + B')' = A·B (AND). Standard CMOS favors NAND over NOR for multi-input logic because series NMOS transistors conduct roughly twice as strongly per unit width as series PMOS.",
        assumptions: "Ideal static DC voltage transfer curves with regenerative high-gain switching transitions.",
      },
      {
        heading: "Voltage Thresholds and Regenerative Noise Margins",
        body: "Real gates tolerate supply bounce and capacitive crosstalk by guaranteeing V_OL < V_IL < V_IH < V_OH. Any driving '0' below V_OL stays safely below receiving threshold V_IL by margin NM_L = V_IL − V_OL, and any driving '1' above V_OH exceeds V_IH by NM_H = V_OH − V_IH. Outside [V_IL, V_IH], regenerative gain restores degraded inputs back toward ideal rails.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 3.1 — 4-gate NAND-only XOR topology alongside static logic voltage noise margins.",
    },
    equations: [
      {
        label: "Static Noise Margins & Exclusive-OR Identity",
        latex: "NM_H = V_{OH} - V_{IH}, \\qquad NM_L = V_{IL} - V_{OL}, \\qquad A \\oplus B = A\\bar{B} + \\bar{A}B",
        variables: [
          { symbol: "V_OH, V_OL", meaning: "Guaranteed driver output high/low voltages", unit: "V" },
          { symbol: "V_IH, V_IL", meaning: "Guaranteed receiver input high/low thresholds", unit: "V" },
          { symbol: "NM_H, NM_L", meaning: "High and low noise margins", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Form shared node g1 = (A·B)' using the first NAND gate.",
      "Feed A and g1 into NAND #2: g2 = (A·(A·B)')' = (A·(A'+B'))' = (A·B')' = A' + B.",
      "Symmetrically g3 = (B·g1)' = A + B'; final NAND #4 computes g4 = (g2·g3)' = ((A·B')'·(A'·B)')' = A·B' + A'·B = A ⊕ B.",
    ],
    workedExample: {
      title: "4-NAND XOR Realization and 3.3 V Noise Margin Verification",
      given: "3.3 V CMOS gate family specifications: V_OH = 3.10 V, V_IH = 2.00 V, V_IL = 0.80 V, V_OL = 0.20 V; synthesize Y = A ⊕ B using only 2-input NANDs.",
      required: "Minimum 2-input NAND gate count for XOR and both noise margins NM_H, NM_L.",
      formulaLatex: "NM_H = V_{OH} - V_{IH}, \\qquad NM_L = V_{IL} - V_{OL}",
      substitution: "NM_H = 3.10 − 2.00;  NM_L = 0.80 − 0.20",
      calculation: "NM_H = 1.10 V;  NM_L = 0.60 V;  XOR requires 4 two-input NAND gates (3 gate levels)",
      finalAnswer: "4 NAND gates,  NM_H = 1.10 V,  NM_L = 0.60 V",
      interpretation:
        "Even up to 600 mV of ground bounce on logic '0' cannot flip the downstream receiver, while the 4-NAND topology eliminates needing separate inverters for Ā and B̄.",
    },
    applications: [
      "XOR trees generate even/odd parity bits across ECC DRAM words and UART serial frames.",
      "Open-drain outputs require pull-up resistors so multiple drivers can perform wired-AND bus arbitration safely (e.g., I²C).",
    ],
    commonMistakes: [
      "Building XOR out of 5 NAND gates by inverting A and B separately instead of sharing (A·B)'.",
      "Swapping V_OH and V_IH in noise margin calculations, producing negative nonsense numbers.",
    ],
    summary: [
      "Both NAND and NOR are functionally complete universal gates; XOR requires 4 two-input NANDs.",
      "Positive noise margins NM_H and NM_L quantify immunity to crosstalk and supply droop between stages.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch3-q1",
        type: "numerical",
        prompt: "A logic family specifies V_OH = 4.6 V, V_IH = 3.2 V, V_IL = 1.2 V, V_OL = 0.3 V. What is NM_L?",
        options: ["0.9 V", "1.4 V", "2.0 V"],
        correctIndex: 0,
        explanation: "NM_L = V_IL − V_OL = 1.2 − 0.3 = 0.9 V.",
        wrongReason: "Low noise margin compares input low threshold V_IL against driver output low voltage V_OL.",
        chapterRef: "ch-03-logic-gates-and-truth-tables",
      },
      {
        id: "dig-ch3-q2",
        type: "conceptual",
        prompt: "How many 2-input NAND gates (minimum) are required to build a 2-input XOR gate?",
        options: ["4", "5", "2"],
        correctIndex: 0,
        explanation: "Sharing g1 = (A·B)' feeds g2 = (A·g1)' and g3 = (B·g1)', combined by a 4th NAND into A⊕B.",
        wrongReason: "Two separate inverters plus two ANDs plus an OR would take 5 NANDs, which is suboptimal.",
        chapterRef: "ch-03-logic-gates-and-truth-tables",
      },
      {
        id: "dig-ch3-q3",
        type: "mcq",
        prompt: "What happens if one input of a 2-input XOR gate is permanently tied to logic '1'?",
        options: [
          "The gate acts as a programmable inverter (NOT gate) on the other input",
          "The output stays fixed at '1'",
          "The output duplicates the other input unchanged",
        ],
        correctIndex: 0,
        explanation: "A ⊕ 1 = Ā, whereas A ⊕ 0 = A.",
        wrongReason: "Evaluate both A = 0 and A = 1 inside A ⊕ 1.",
        chapterRef: "ch-03-logic-gates-and-truth-tables",
      },
      {
        id: "dig-ch3-q4",
        type: "conceptual",
        prompt: "Why is XOR alone NOT functionally complete without a constant '1' source?",
        options: [
          "XOR is linear modulo-2 and preserves 0 ⊕ 0 = 0, so it cannot generate AND or a constant '1' from 0 inputs",
          "XOR uses too much silicon area",
          "XOR cannot take two inputs",
        ],
        correctIndex: 0,
        explanation: "No nonlinear product term like A·B can be formed solely from linear XOR operations.",
        wrongReason: "Linear modulo-2 operations lack product (AND/OR) completeness.",
        chapterRef: "ch-03-logic-gates-and-truth-tables",
      },
      {
        id: "dig-ch3-q5",
        type: "application",
        prompt: "Which gate directly flags whether two 1-bit signals A and B are identical?",
        options: ["XNOR", "XOR", "NAND"],
        correctIndex: 0,
        explanation: "A XNOR B equals 1 when (A,B) = (0,0) or (1,1), making it a 1-bit equality comparator.",
        wrongReason: "XOR detects inequality (A ≠ B), whereas XNOR detects equality (A == B).",
        chapterRef: "ch-03-logic-gates-and-truth-tables",
      },
    ],
    references: [
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
      "Mano, M. M., & Ciletti, M. D. Digital Design.",
    ],
    furtherExploration: "Proceed to Chapter 4 to minimize multi-variable Boolean functions visually using Karnaugh maps and don't-care conditions.",
  },
  {
    id: "ch-04-boolean-simplification-and-kar",
    number: 4,
    title: "Boolean Simplification and Karnaugh Maps",
    readingMinutes: 16,
    badgeTitle: "KARNAUGH OPTIMIZATION ENGINEER",
    introduction: {
      overview:
        "While Boolean algebra relies on algebraic intuition, Karnaugh maps (K-maps) rearrange truth tables into a Gray-coded 2D grid so human eyes—or tabular Quine-McCluskey solvers—immediately spot optimal minimal two-level cover sets.",
      whyItMatters:
        "Exploiting prime implicants and unreachable 'don't-care' input patterns cuts literal count, fan-in loading, and chip area dramatically without altering functional behavior.",
      realWorldConnection:
        "Every BCD-to-7-segment decoder exploits the six unused states (10–15) as don't-cares to shrink its gate count by nearly 40%.",
      prerequisites: "Chapter 2 canonical minterms and Chapter 1 Gray-code ordering.",
    },
    prerequisiteBridge:
      "Turns Chapter 2 algebraic adjacency X·Y + X·Ȳ = X into a visual Gray-coded matrix covering 2–5 variables plus don't-care optimization.",
    equationIds: ["DIG-KMAP-001"],
    labPredictionPrompt:
      "Check why grouping 3 adjacent 1s on a K-map is illegal and why wrap-around opposite edges are always logically adjacent.",
    learningObjectives: [
      "Construct Gray-coded 2-, 3-, and 4-variable Karnaugh maps preserving single-bit Hamming adjacency.",
      "Identify Implicants, Prime Implicants (PI), and Essential Prime Implicants (EPI).",
      "Incorporate don't-care (X/d) cells selectively only when they enlarge a power-of-two group covering at least one 1.",
      "Derive both minimal Sum-of-Products (grouping 1s) and minimal Product-of-Sums (grouping 0s).",
    ],
    foundationalConcepts: [
      "Gray Code Toroidal Grid: columns/rows follow 00, 01, 11, 10 so left/right and top/bottom borders wrap around adjacently.",
      "Power-of-Two Group Rule: circling 2^k adjacent cells eliminates k variables whose values flip inside the rectangle, leaving (N − k) literals.",
      "Essential Prime Implicant: a maximal valid loop containing at least one minterm '1' that no other prime implicant can cover.",
    ],
    detailedTheory: [
      {
        heading: "Prime Implicants and Minimal Cover Selection",
        body: "Any valid rectangular power-of-two grouping (1, 2, 4, 8, or 16 cells) corresponds to an algebraic product term because every coordinate varying inside the group appears in both true and complemented halves and cancels via X + X̄ = 1. A Prime Implicant (PI) cannot be merged into any larger power-of-two block. Always select Essential Prime Implicants first, then pick the fewest remaining PIs to cover leftover 1s.",
        assumptions: "Two-level AND-OR (SOP) or OR-AND (POS) logic implementation target with up to ~5–6 variables (Quine-McCluskey / Espresso for larger N).",
      },
      {
        heading: "Leveraging Don't-Care Conditions and POS Duals",
        body: "Unused input combinations (such as invalid BCD codes 1010–1111) yield don't-care outputs 'd'. Never form an extra loop containing ONLY don't-cares; include a 'd' strictly if it doubles an existing group covering a required '1' (dropping one more literal!). To synthesize minimal POS directly, group maximal loops of '0's (plus helpful 'd's) to write F̄, then complement by De Morgan's law.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 4.1 — 4-variable toroidal Karnaugh map showing wrap-around quad grouping and literal elimination.",
    },
    equations: [
      {
        label: "K-Map Literal Elimination Rule",
        latex: "\\text{Group size } G = 2^k \\implies \\text{Term literals } L = N - k",
        variables: [
          { symbol: "G", meaning: "Cells in power-of-two K-map rectangle", unit: "cells" },
          { symbol: "k", meaning: "Number of variables eliminated", unit: "variables" },
          { symbol: "N", meaning: "Total input variables of the function", unit: "variables" },
        ],
      },
    ],
    derivationSteps: [
      "Plot each minterm '1' and don't-care 'd' onto a 4×4 grid labeled AB down and CD across in Gray sequence 00, 01, 11, 10.",
      "Locate maximal loops of size 8, then 4, then 2, ensuring toroidal wrap-around adjacency between top/bottom and left/right edges.",
      "Extract Essential Prime Implicants first (minterms covered by only one maximal loop), dropping any don't-care-only loops.",
    ],
    workedExample: {
      title: "4-Variable K-Map Simplification with Don't-Care Expansion",
      given: "F(A,B,C,D) = ∑m(1, 3, 7, 11, 15) + d(0, 2, 5).",
      required: "Minimal Sum-of-Products Boolean expression.",
      formulaLatex: "F = \\text{EPI}_1 + \\text{EPI}_2",
      substitution: "Column CD = 11 holds m3, m7, m11, m15 (all 1s → vertical quad C·D). Including don't-care d(5) merges m1, m3, d5, m7 into AB = 00/01, CD = 01/11 → Ā·D.",
      calculation: "Check m11, m15: covered only by C·D (Essential). Check m1: covered by quad Ā·D (3-literal ĀB̄D shrinks to 2-literal ĀD thanks to d5). d0, d2 ignored to avoid extra terms.",
      finalAnswer: "F = \\bar{A}D + CD",
      interpretation:
        "Don't-care cell m5 expanded pair m(1,3) into a 4-cell quad, eliminating literal B̄ for free while leaving unused don't-cares d0, d2 safely at 0.",
    },
    applications: [
      "Automated synthesis tools (Espresso heuristic minimizer) generalize 2D K-map prime-implicant covering to 32+ input variables.",
      "Seven-segment display drivers use BCD don't-cares 10–15 to cut segment decoder logic below 20 gates total.",
    ],
    commonMistakes: [
      "Adding an extra product term just to cover 'd' cells that aren't paired with any required '1'.",
      "Labeling K-map rows/columns in straight binary 00, 01, 10, 11 instead of Gray order 00, 01, 11, 10 (breaking adjacency).",
    ],
    summary: [
      "Karnaugh maps exploit Gray-code adjacency so power-of-two rectangles of size 2^k strip away k variables visually.",
      "Always prioritize Essential Prime Implicants and use don't-cares strictly to enlarge existing '1' groups.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch4-q1",
        type: "numerical",
        prompt: "In a 4-variable K-map, how many literals remain in a single 8-cell octet grouping?",
        options: ["1 literal", "2 literals", "3 literals"],
        correctIndex: 0,
        explanation: "Since 8 = 2³, three variables vary inside an octet and cancel, leaving N − k = 4 − 3 = 1 literal.",
        wrongReason: "Recall L = N − log2(group size).",
        chapterRef: "ch-04-boolean-simplification-and-kar",
      },
      {
        id: "dig-ch4-q2",
        type: "conceptual",
        prompt: "Which two rows on a 4-variable K-map (ordered AB = 00, 01, 11, 10) are logically adjacent by wrap-around?",
        options: [
          "Top row (00) and bottom row (10)",
          "Top row (00) and third row (11)",
          "Second row (01) and bottom row (10)",
        ],
        correctIndex: 0,
        explanation: "00 and 10 differ only in bit A, so top and bottom edges wrap around seamlessly.",
        wrongReason: "Check Hamming distance: 00 and 11 differ in 2 bits (not adjacent).",
        chapterRef: "ch-04-boolean-simplification-and-kar",
      },
      {
        id: "dig-ch4-q3",
        type: "mcq",
        prompt: "How should a designer handle a don't-care cell 'd' during K-map minimization?",
        options: [
          "Group 'd' with '1's only when it enlarges a loop into a larger power of two, and ignore leftover 'd's",
          "Force every single 'd' cell to equal 1 even if it adds a new product term",
          "Never touch any 'd' cell under any circumstance",
        ],
        correctIndex: 0,
        explanation: "Covering 'd' alone wastes extra hardware; only enlarge loops containing required '1's.",
        wrongReason: "Don't-care means either 0 or 1 is valid—choose whichever yields fewer gates.",
        chapterRef: "ch-04-boolean-simplification-and-kar",
      },
      {
        id: "dig-ch4-q4",
        type: "conceptual",
        prompt: "To obtain a minimal Product-of-Sums (POS) directly from a K-map, which cells should you group?",
        options: [
          "Group maximal loops of 0s (and helpful d's) to minimize F̄, then apply De Morgan's law",
          "Group odd-sized diagonals of 1s",
          "Ignore all 0s and group 1s only",
        ],
        correctIndex: 0,
        explanation: "Complementing minimal SOP for F̄ produces minimal POS for F.",
        wrongReason: "Grouping 0s gives F̄ directly in SOP form.",
        chapterRef: "ch-04-boolean-simplification-and-kar",
      },
      {
        id: "dig-ch4-q5",
        type: "application",
        prompt: "If F(A,B,C) = ∑m(0, 2, 4, 6), what single literal represents the minimal cover?",
        options: ["C̄", "Ā", "B"],
        correctIndex: 0,
        explanation: "All four minterms (000, 010, 100, 110) share C = 0 while A and B span all combinations, yielding C̄.",
        wrongReason: "Notice every listed minterm index is even (LSB C = 0).",
        chapterRef: "ch-04-boolean-simplification-and-kar",
      },
    ],
    references: [
      "Roth, C. H., & Kinney, L. L. Fundamentals of Logic Design.",
      "Mano, M. M., & Ciletti, M. D. Digital Design.",
    ],
    furtherExploration: "Proceed to Chapter 5 to examine multi-level combinational paths, propagation delay, and static hazards.",
  },
  {
    id: "ch-05-combinational-logic-circuits",
    number: 5,
    title: "Combinational Logic Circuits",
    readingMinutes: 15,
    badgeTitle: "HAZARD-FREE LOGIC DESIGNER",
    introduction: {
      overview:
        "In pure combinational circuits, steady-state outputs depend exclusively on present inputs. Yet real silicon gates possess unequal finite propagation delays, creating transient glitches (static and dynamic hazards) during single-input transitions unless carefully mitigated.",
      whyItMatters:
        "Even a brief 100 ps glitch on an unbuffered combinational output can falsely trigger an asynchronous clock or reset pin, corrupting system state.",
      realWorldConnection:
        "Hardware engineers either add consensus-term hazard covers when signals drive edge-sensitive inputs, or keep datapaths strictly synchronous behind clocked flip-flops.",
      prerequisites: "Chapter 2 consensus theorem and Chapter 4 Karnaugh map adjacency.",
    },
    prerequisiteBridge:
      "Connects Chapter 4 adjacent prime implicants to physical gate delays, critical-path summation, and static-1/static-0 glitch suppression.",
    equationIds: ["DIG-COMB-001"],
    labPredictionPrompt:
      "Trace F = A·B + Ā·C as A switches 1→0 while B = C = 1 if the inverter on Ā delays that branch by 150 ps.",
    learningObjectives: [
      "Compute critical-path propagation delay t_pd and contamination (minimum) delay t_cd through multi-level combinational trees.",
      "Diagnose static-1 hazards (1→0→1 dip) and static-0 hazards (0→1→0 spike) using K-map adjacency gaps.",
      "Eliminate static-1 hazards by adding consensus prime implicants bridging adjacent 1-cells.",
      "Explain why synchronous flip-flops mask combinational glitches completely as long as setup constraints hold.",
    ],
    foundationalConcepts: [
      "Propagation Delay (t_pd) vs. Contamination Delay (t_cd): t_pd is the longest worst-case input-to-output delay; t_cd is the fastest time an output starts changing.",
      "Static-1 Hazard Mechanism: two adjacent 1-cells sit inside separate prime implicants; when the crossing variable toggles through an inverter, one AND gate turns off slightly before the other turns on.",
      "Consensus Glitch Cover: adding the overlapping K-map prime implicant locks the output high across the transition regardless of inverter skew.",
    ],
    detailedTheory: [
      {
        heading: "Multi-Level Timing Analysis: Critical and Shortest Paths",
        body: "For a multi-level combinational network, worst-case critical propagation delay equals the maximum summed gate delays along any path from primary inputs to primary outputs: t_pd = max_paths Σ t_pd,i. Conversely, shortest contamination delay equals min_paths Σ t_cd,i. Both bounds matter later when checking flip-flop setup (t_pd) and hold (t_cd) margins.",
        assumptions: "Lumped per-gate inertial propagation delays without wire RC dispersion.",
      },
      {
        heading: "Static and Dynamic Hazards on Karnaugh Maps",
        body: "In F = A·B + Ā·C with B = C = 1, steady output should stay '1' whether A = 1 or A = 0. When A falls 1→0, the upper AND (A·B) turns off at t_AND while Ā·C turns on later at t_INV + t_AND, leaving a transient '0' pulse of width t_INV. On a K-map, this appears as two adjacent 1s (ABC = 111 and 011) belonging to separate loops. Adding the consensus loop B·C (ABC = X11) keeps output at 1 continuously.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 5.1 — Static-1 hazard glitch caused by inverter skew and elimination via redundant consensus loop B·C.",
    },
    equations: [
      {
        label: "Combinational Critical Path & Consensus Glitch Cover",
        latex: "t_{pd,\\text{total}} = \\max_{p}\\sum_{k\\in p} t_{pd,k}, \\qquad F_{\\text{hazard-free}} = AB + \\bar{A}C + BC",
        variables: [
          { symbol: "t_{pd,k}", meaning: "Worst-case propagation delay of gate k", unit: "ps or ns" },
          { symbol: "t_{cd}", meaning: "Contamination (fastest) gate delay", unit: "ps or ns" },
        ],
      },
    ],
    derivationSteps: [
      "Identify two adjacent minterms on the K-map covered by disjoint prime implicants (m7 = ABC and m3 = ĀBC).",
      "Compute glitch pulse arrival: upper term drops at t_AND + t_OR; lower term arrives at t_INV + t_AND + t_OR.",
      "Bridge m7 and m3 with consensus prime implicant B·C so one path stays stably high throughout the transition.",
    ],
    workedExample: {
      title: "Critical-Path Delay and Static-1 Glitch Width Calculation",
      given: "F = A·B + Ā·C where inverter delay t_inv = 120 ps, 2-input AND delay t_AND = 180 ps, and 2-input OR delay t_OR = 150 ps.",
      required: "Worst-case critical propagation delay t_pd and glitch pulse duration when B = C = 1 and A drops 1→0.",
      formulaLatex: "t_{pd} = t_{inv} + t_{AND} + t_{OR}, \\qquad \\Delta t_{\\text{glitch}} = t_{\\text{rise,low}} - t_{\\text{fall,high}}",
      substitution: "t_pd = 120 + 180 + 150;  t_fall,high = t_AND + t_OR = 330 ps;  t_rise,low = t_inv + t_AND + t_OR = 450 ps",
      calculation: "t_pd = 450 ps;  Δt_glitch = 450 − 330 = 120 ps static-1 dip to '0'",
      finalAnswer: "t_pd = 450 ps,  Static-1 glitch width = 120 ps (eliminated by adding + B·C)",
      interpretation:
        "Although algebraic minimization drops B·C, adding that single redundant AND gate completely eliminates the 120 ps glitch on critical asynchronous control signals.",
    },
    applications: [
      "Asynchronous clock-gating and SRAM write-enable decoders require hazard-free covers so no stray pulse triggers an unwanted write.",
      "In pure synchronous pipelines, harmless glitches settle before the next clock setup window.",
    ],
    commonMistakes: [
      "Deleting consensus terms on signals wired directly to asynchronous flip-flop RESET or CLOCK pins.",
      "Assuming critical path only traverses gates directly without counting inverter stages on complemented inputs.",
    ],
    summary: [
      "Critical path t_pd equals the longest summed delay from any input to output; contamination t_cd tracks the fastest change.",
      "Static-1 hazards arise across uncovered adjacent 1-cells on a K-map and vanish when bridged by redundant consensus implicants.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch5-q1",
        type: "numerical",
        prompt: "A path traverses an inverter (100 ps), a NAND (140 ps), and a NOR (160 ps). What is total propagation delay t_pd?",
        options: ["400 ps", "160 ps", "300 ps"],
        correctIndex: 0,
        explanation: "Delays add in series along the critical path: 100 + 140 + 160 = 400 ps.",
        wrongReason: "Sum every series stage rather than taking only the slowest gate.",
        chapterRef: "ch-05-combinational-logic-circuits",
      },
      {
        id: "dig-ch5-q2",
        type: "conceptual",
        prompt: "How can a static-1 hazard be diagnosed visually on a Karnaugh map?",
        options: [
          "Two adjacent '1' cells are not enclosed together inside any single prime-implicant loop",
          "Two '0' cells sit diagonally opposite",
          "An octet covers the whole map",
        ],
        correctIndex: 0,
        explanation: "Jumping between two separate loops across a single variable flip risks momentary drop-out between gates.",
        wrongReason: "Diagonal cells differ in 2 bits and are not single-variable hazards.",
        chapterRef: "ch-05-combinational-logic-circuits",
      },
      {
        id: "dig-ch5-q3",
        type: "mcq",
        prompt: "Why do fully synchronous RTL designs rarely add redundant consensus gates for hazard removal?",
        options: [
          "Flip-flops only sample outputs at the rising clock edge after all combinational glitches have settled",
          "Synch flip-flops invert glitches into clock pulses",
          "FPGAs prohibit consensus terms",
        ],
        correctIndex: 0,
        explanation: "As long as t_pd meets setup time, transient mid-cycle glitches are ignored by edge-triggered registers.",
        wrongReason: "Hazards only corrupt asynchronous clocks, resets, or unclocked latches.",
        chapterRef: "ch-05-combinational-logic-circuits",
      },
      {
        id: "dig-ch5-q4",
        type: "conceptual",
        prompt: "If t_cd (contamination delay) of a combinational block is shorter than flip-flop hold time t_h, what risk arises?",
        options: [
          "Hold-time violation (next cycle's new data races through early and corrupts the capture FF)",
          "Setup-time violation only",
          "Lower dynamic power",
        ],
        correctIndex: 0,
        explanation: "Minimum contamination delay guarantees the previous data stays stable long enough to satisfy t_h.",
        wrongReason: "t_pd checks setup time (too slow); t_cd checks hold time (too fast).",
        chapterRef: "ch-05-combinational-logic-circuits",
      },
      {
        id: "dig-ch5-q5",
        type: "application",
        prompt: "Which term must be added to F = X·Y + X̄·Z to eliminate its static-1 hazard?",
        options: ["Y · Z", "X · X̄", "Y + Z"],
        correctIndex: 0,
        explanation: "Y·Z is the exact consensus term bridging X·Y and X̄·Z when Y = Z = 1.",
        wrongReason: "Look up the consensus rule XY + X̄Z + YZ.",
        chapterRef: "ch-05-combinational-logic-circuits",
      },
    ],
    references: [
      "Wakerly, J. F. Digital Design: Principles and Practices.",
      "Roth, C. H., & Kinney, L. L. Fundamentals of Logic Design.",
    ],
    furtherExploration: "Proceed to Chapter 6 to build functional arithmetic datapath blocks: adders, subtractors, and multiplexer logic networks.",
  },
];
