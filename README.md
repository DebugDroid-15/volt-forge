# VOLT FORGE — Engineering Beyond the Circuit

> **An interactive, gamified Electrical, Computer, and Semiconductor Engineering Campus.**  
> *Understand the Science. Master the Engineering. Build the Technology.*

VOLT FORGE is a full-stack educational simulation and textbook learning platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Zustand**, **PixiJS 8**, **Three.js / React Three Fiber**, **Recharts**, and **KaTeX**. Rather than treating electronics as hobbyist microcontroller wiring, VOLT FORGE immerses students in practical 2D/2.5D/3D simulations across semiconductor fabrication, device physics, digital logic, VLSI, analog & power electronics, RF/antennas, photonics, MEMS, quantum transport, and IC reliability—paired with a 20-course, 204-chapter university-level **Engineering Academy**.

---

## Table of Contents

1. [Core Architecture & Design Philosophy](#core-architecture--design-philosophy)
2. [Technology Stack](#technology-stack)
3. [Application Routes & User Experience](#application-routes--user-experience)
4. [The 20 Interactive Laboratories](#the-20-interactive-laboratories)
5. [3D Engineering Visualization & Graphics Pipeline](#3d-engineering-visualization--graphics-pipeline)
6. [Engineering Academy (`/learn`) & Anti-Repetition QA](#engineering-academy-learn--anti-repetition-qa)
7. [Gamification, Missions & Persistence](#gamification-missions--persistence)
8. [Scientific Scope & Model Disclaimers](#scientific-scope--model-disclaimers)
9. [Repository Structure](#repository-structure)
10. [Local Development, Testing & Vercel Deployment](#local-development-testing--vercel-deployment)

---

## Core Architecture & Design Philosophy

VOLT FORGE enforces a strict separation of concerns between **deterministic engineering computation**, **interactive 2D/3D visualization**, and **structured academic theory**:

1. **Dual Learning Entry (`Theory Campus` + `Practical Laboratory`)**: Every discipline pairs a dedicated interactive laboratory (`/labs/[labId]`) with a full textbook course (`/learn/[courseId]`).
2. **Engine-to-Renderer Separation**: Scientific calculations live in deterministic TypeScript simulation engines (`src/engines/`, `src/lib/simulators/`) and Zustand stores. 2D/2.5D views (PixiJS / SVG / Recharts) and 3D scenes (React Three Fiber) observe the exact same underlying simulation state—never faking results with disconnected animations.
3. **Academic Light-Themed Lab UI**: Designed as a clean, bright university research campus with high-contrast technical typography, telemetry readouts, and unobstructed central 2D/2.5D/3D viewports.
4. **Local-First & Zero-API-Key Operation**: All simulations, assessments, badges, XP, saved experiments, and certificates persist locally via browser storage, while remaining cleanly structured for future backend/multiplayer integration.

---

## Technology Stack

| Layer | Technology | Version (from `package.json`) | Purpose |
|---|---|---|---|
| Framework | Next.js (App Router + Turbopack) | `^16.5.3` | Routing, SSR/static pages, Vercel deployment |
| UI & Language | React, React DOM, TypeScript | `^19.3.1` / `^5.8.3` | Strict typed component & engine architecture |
| Styling | Tailwind CSS + `@tailwindcss/postcss` | `^4.1.4` | Responsive light-lab campus design system |
| State | Zustand | `^5.1.1` | Simulation state, progression, learning progress |
| 3D Engine | Three.js, `@react-three/fiber`, `@react-three/drei` | `^0.175.0` / `^9.8.2` / `^10.7.9` | Interactive 3D engineering structures & shaders |
| 2D Canvas | PixiJS | `^8.24.0` | Interactive 2D drag-and-drop digital logic workspace |
| Charts & Math | Recharts, KaTeX | `^3.11.3` / `^0.19.4` | Live I-V/Bode/BER/FFT plots & textbook equations |
| Icons & Testing | Lucide React, Vitest | `^0.511.0` / `^3.1.1` | Technical iconography & automated unit/QA tests |

---

## Application Routes & User Experience

| Route | Type | Description |
|---|---|---|
| `/` | Static | VOLT FORGE landing page with direct entry to **Enter Theory Campus** (`/learn`) and **Enter Practical Laboratory** (`/campus`) |
| `/campus` | Static | 20-laboratory campus directory with search, 5-school category filters, lock/unlock progression, and completion indicators |
| `/labs/[labId]` | Dynamic | Dedicated laboratory workspace with process/parameter controls, `2D` / `2.5D` / `3D` view switcher, live Recharts telemetry, missions, and contextual hints |
| `/learn` | Static | Engineering Academy dashboard showing overall progress, study streak, earned badges, certificate eligibility, and all 20 courses across 5 schools |
| `/learn/[courseId]` | Dynamic | Course syllabus, prerequisites, chapter list, and course final assessment |
| `/learn/[courseId]/chapter/[chapterId]` | Dynamic | Textbook reader with KaTeX derivations, technical diagrams, worked examples, and 5-question knowledge checks |
| `/learn/progress` | Static | Detailed per-school and per-chapter learning analytics |
| `/learn/certificates` | Static | Local Engineering Academy completion certificate generator (print/PDF ready) |
| `/profile` | Static | Engineer profile, XP level, research credits, achievements, and saved experiments vault |

---

## The 20 Interactive Laboratories

VOLT FORGE organizes 20 laboratories across **five engineering schools**, each featuring interactive parameter controls, real-time graphs, missions, and 3D environments:

### School A — Semiconductor & Microelectronics
- **LAB-01: Silicon Foundry** (`/labs/silicon-foundry`) — Flagship 3D circular wafer workbench with crystal orientation flat/notch, wafer cleaning, Deal-Grove thermal oxidation, CVD/PVD deposition, spin-coated photoresist, UV photolithography with photomask & alignment, anisotropic/isotropic etching, ion implantation, metallization, exploded layers, and cross-section inspection.
- **LAB-02: Semiconductor Device Lab** (`/labs/device-physics`) — Interactive 3D NMOS/PMOS MOSFETs and PN junction diodes with gate/drain bias sliders, channel inversion visualization, carrier drift particles, depletion width changes, and live $I_D$-$V_{DS}$ / $I_D$-$V_{GS}$ Recharts curves.
- **LAB-15: MEMS Engineering** (`/labs/mems-engineering`) — Microcantilever mechanics, resonant frequency & $Q$, electrostatic 1/3-gap pull-in voltage, and differential capacitive accelerometer sensing.
- **LAB-16: Photonics & Optoelectronics** (`/labs/photonics-opto`) — Direct/indirect bandgap wavelength calculation, LEDs, Fabry-Pérot laser threshold, PIN/APD photodiodes, and step-index optical waveguides.
- **LAB-19: Quantum Electronics** (`/labs/quantum-electronics`) — 1D quantum well eigenvalues, WKB barrier tunneling probability, and 3D/2D/1D/0D density of states.
- **LAB-20: IC Testing & Reliability** (`/labs/ic-testing`) — Wafer probing, $I_{DDQ}$ defect screening, production binning, burn-in acceleration, and Black's equation electromigration MTTF.

### School B — Digital & Integrated Systems
- **LAB-03: Digital Logic Foundry** (`/labs/digital-logic`) — Synchronized **PixiJS 2D** drag-and-drop schematic editor and **3D** spatial logic workspace sharing one live Boolean evaluation engine (AND, OR, NOT, NAND, NOR, XOR, XNOR, multiplexers, flip-flops, counters, and truth tables).
- **LAB-04: VLSI Design Studio** (`/labs/vlsi-studio`) — Verilog RTL editor, heuristic logic synthesis, 3D integrated-circuit die floorplanning, placement, metal-layer routing isolation, and static timing analysis.
- **LAB-07: Memory Architecture** (`/labs/memory-architecture`) — 3D 6T SRAM and 1T1C DRAM cell arrays with interactive read/write operations, wordline/bitline activation, capacitor leakage, and refresh cycles.
- **LAB-08: Chip Architect** (`/labs/chip-architect`) — 2D/3D SoC block composer (CPU, cache, NPU, memory, I/O, interconnect) with live Area, Power, Performance (PPA), and thermal density evaluation.

### School C — Analog & Electronics
- **LAB-05: Analog Circuit Lab** (`/labs/analog-circuit`) — Resistors, capacitors, inductors, RC/RLC transient & resonance, inverting op-amps, 3D workbench, oscilloscope waveforms, and Bode magnitude plots.
- **LAB-13: Power Electronics** (`/labs/power-electronics`) — Buck, Boost, and Buck-Boost DC-DC converters, PWM duty-cycle control, inverters, inductor ripple, and switching/conduction efficiency.
- **LAB-17: PCB & Electronic Packaging** (`/labs/pcb-packaging`) — Multilayer FR-4 stackup, microstrip characteristic impedance $Z_0$, thermal via arrays, and package junction temperature $T_j$.

### School D — Signals & Communication
- **LAB-06: Signals & Systems** (`/labs/signals-systems`) — 3D spatial signal propagation, Nyquist sampling & aliasing, AM/FM modulation, moving-average filtering, and 64-point DFT spectral plots.
- **LAB-09: RF & Microwave Engineering** (`/labs/rf-microwave`) — Transmission lines, reflection coefficient $\Gamma$, VSWR, interactive Smith Chart impedance matching, quarter-wave transformers, and S-parameters.
- **LAB-10: Antenna Engineering** (`/labs/antenna-engineering`) — Dipole, Monopole, Yagi-Uda, and Microstrip Patch 3D radiation patterns, directivity/gain, polarization, and $S_{11}$ return loss.
- **LAB-11: Digital Communication Systems** (`/labs/digital-comm`) — ASK, FSK, BPSK, QPSK, and 16-QAM I/Q constellation diagrams over AWGN channels with live BER waterfalls.
- **LAB-18: Digital Signal Processing** (`/labs/dsp-lab`) — Discrete convolution, Hamming/Rectangular FIR filters, IIR filters, FFT spectra, and ADC quantization SQNR.

### School E — Electromagnetics & Automation
- **LAB-12: Electromagnetics** (`/labs/electromagnetics`) — Electrostatics, Faraday induction coils, and orthogonal $\mathbf{E} \times \mathbf{H}$ TEM electromagnetic wave propagation.
- **LAB-14: Control Systems** (`/labs/control-systems`) — Closed-loop 2nd-order plant dynamics, PID controller tuning, 3D servo response, overshoot/settling telemetry, and phase margin stability.

---

## 3D Engineering Visualization & Graphics Pipeline

The shared 3D visualization architecture (`src/components/3d/`) powers all 20 laboratory scenes (`src/scenes/`):

- **Core Scene & Camera**: `SceneCanvas.tsx`, `CameraController.tsx` (OrbitControls, smooth focus interpolation, preset viewpoints, camera reset), `InspectionControls.tsx` (exploded views, layer visibility, section clipping, labels, grid toggle).
- **PBR Materials & Procedural Microstructure**: `MaterialLibrary.ts` (distinct PBR responses for Silicon, $\text{SiO}_2$, $\text{Si}_3\text{N}_4$, Polysilicon, Photoresist, Copper, Aluminium, Gold, Doped Wells, FR-4), `ProceduralTextures.ts` (procedural roughness/micro-street textures), and `CrystalLattice.tsx` (instanced diamond-cubic Silicon (100) unit cells in `MICRO` inspection).
- **GPU Particles & Shaders**: `SimulationParticles.tsx` (instanced simulation-driven streams for ion implantation, etch, rinse, MOSFET/diode carrier drift, and current flow), `FluidProcessShader.tsx` (GLSL rinse ripples and spin-coating radial waves), and `VolumetricVapor.tsx` (process vapor & thermal haze with mobile fallback).
- **Laboratory Environments & Lighting**: `LabEnvironment.tsx` (cleanroom chucks, lithography steppers, probe stations, procedural `<Environment>` + `<Lightformer>` reflections), `LabLightingProfiles.ts`, `SceneLighting.tsx`, `ScientificGodRays.tsx` (UV lithography beams & microscope cones), and `PostProcessingPipeline.tsx`.
- **Adaptive Quality Presets (`GraphicsConfig.ts`)**: User-selectable **LOW**, **MEDIUM**, and **HIGH** presets scaling pixel ratio, shadow resolution, particle budgets, volumetric shaders, and post-processing for smooth frame rates across laptops and mobile devices.

---

## Engineering Academy (`/learn`) & Anti-Repetition QA

The `/learn` section provides **20 complete textbook-style courses (204 chapters total, 1,020 chapter knowledge-check questions, and 204 unique worked numerical examples)**.

### Chapter Pedagogy
Every chapter follows a structured university-textbook format:
1. **Introduction & Prerequisite Bridge** — Physical motivation, real-world connection, and explicit links to prior chapters rather than repeating foundational lessons.
2. **Foundational Concepts & Detailed Theory** — First-principles mechanisms, governing assumptions, and multi-section derivations.
3. **Technical Diagrams & KaTeX Equations** — Domain-specific visual diagrams (`DiagramKind` across all 20 labs) and dimensionally checked equations with SI/customary variable tables.
4. **Unique Worked Numerical Example** — Step-by-step Given / Required / Formula / Substitution / Calculation / Final Answer / Engineering Interpretation.
5. **Engineering Applications & Common Mistakes** — Practical design trade-offs and failure-mode awareness.
6. **5-Question Knowledge Check** — Mix of conceptual, numerical, equation-sensitivity, and application questions with detailed explanations for both correct and incorrect options.

### Curriculum Knowledge Registries & Automated QA
To systematically eliminate cross-chapter repetition, VOLT FORGE enforces canonical registries in `src/data/learning/`:
- `conceptRegistry.ts` (`CONCEPT_REGISTRY`) — Assigns canonical primary teaching ownership for core concepts.
- `formulaRegistry.ts` (`FORMULA_REGISTRY`) — Tracks equation IDs, units, and cross-references.
- `exampleRegistry.ts` (`EXAMPLE_REGISTRY`) — Catalogs all 204 unique worked examples (`EX-01-01` through `EX-20-10`).
- `questionRegistry.ts` (`QUESTION_REGISTRY_RULES`) — Encodes per-chapter assessment standards.
- Automated auditor `auditCurriculumQuality()` (`src/engines/learning/contentQa.ts`), verified in `src/engines/learning/learning.test.ts` and documented in `ACADEMIC_CONTENT_AUDIT.md` & `ACADEMIC_CONTENT_QA.md`: **20/20 courses and 204/204 chapters `Approved` with `0` duplicate equations, `0` duplicate examples, and `0` global duplicate questions**.

---

## Gamification, Missions & Persistence

- **Missions & XP**: Interactive laboratory missions validate real simulation state (e.g., growing target oxide thickness, biasing a MOSFET into saturation, building a working logic gate) to award XP, level progression, and Research Credits (`CR`).
- **Unlockable Campus & Vault**: Students spend earned credits to unlock advanced laboratories and save/reload custom experiment configurations in `/profile`.
- **Academy Credentials**: Passing chapter assessments (≥70% threshold) and course final assessments awards chapter/course badges, tracks study time and streaks, and unlocks printable local Engineering Academy certificates (`/learn/certificates`).

---

## Scientific Scope & Model Disclaimers

VOLT FORGE is an **educational engineering simulation platform** designed for conceptual clarity, interactive exploration, and real-time browser responsiveness. Simplified analytical and empirical models (such as Deal-Grove oxidation kinetics, Square-Law MOSFET equations with channel-length modulation, heuristic Verilog gate mapping, lumped RLC/converter approximations, and 1D effective-mass quantum wells) are used rather than industrial finite-element TCAD, full SPICE transient solvers, or 3D electromagnetic field solvers. All assumptions and model boundaries are documented in `SIMULATION_MODELS.md` and within each textbook chapter.

---

## Repository Structure

```text
VoltForge/
├── README.md                     # Project overview, labs, academy, and setup
├── ARCHITECTURE.md               # System & simulation-to-renderer architecture
├── SIMULATION_MODELS.md          # Mathematical models & educational assumptions
├── 3D_RENDERING_GUIDE.md         # Three.js / R3F pipeline & graphics presets
├── ACADEMIC_CONTENT_AUDIT.md     # 20-course / 204-chapter QA audit ledger
├── ACADEMIC_CONTENT_QA.md        # Anti-repetition QA engine documentation
├── DEVELOPMENT_STATUS.md         # Graphics stages & curriculum reconstruction status
├── package.json
└── src/
    ├── app/                      # Next.js App Router pages (/, /campus, /labs/[labId], /learn/*, /profile)
    ├── components/
    │   ├── 3d/                   # Shared R3F engine (SceneCanvas, MaterialLibrary, Shaders, Lighting, Presets)
    │   ├── labs/                 # Laboratory workspace shells, viewports, and telemetry panels
    │   └── learn/                # Textbook CourseReader, KaTeX renderer, diagrams, quizzes, certificates
    ├── data/
    │   ├── courses/              # 20 modular courses (analog, communication, digital, electromagnetics, semiconductor)
    │   └── learning/             # Concept, formula, example, and question registries
    ├── engines/                  # Simulation & learning QA/assessment/badge/certificate engines + Vitest suites
    ├── lib/simulators/           # Deterministic engineering calculation engines + unit tests
    ├── scenes/                   # 20 dedicated 3D laboratory scenes (silicon, semiconductor, digital-logic, ...)
    ├── store/ & stores/          # Zustand state management & local persistence
    └── types/                    # TypeScript interfaces for labs, progression, and learning academy
```

---

## Local Development, Testing & Vercel Deployment

### Prerequisites
- **Node.js** 20+ and **npm**

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Run unit & curriculum QA tests (Vitest)
npm test

# 4. Run TypeScript static type checking
npm run typecheck

# 5. Run ESLint
npm run lint

# 6. Build production bundle & start production server
npm run build
npm run start
```

### Vercel Deployment
VOLT FORGE is fully compatible with zero-config **Vercel** deployment:
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (framework preset: **Next.js**).
3. Leave Build Command (`npm run build`) and Output Directory (`.next`) as defaults. No external API keys or environment variables are required for full local-persistence operation.
