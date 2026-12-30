"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Cpu,
  Download,
  Monitor,
  Wrench,
} from "lucide-react";
import { RevealOnScroll, useElementScrollProgress } from "./ScrollMotionPrimitives";

const STACK_LAYERS = [
  {
    id: "substrate",
    tag: "LAYER 01 · BASE SUBSTRATE",
    name: "300 mm (100) P-Type Silicon Wafer",
    thickness: "725 µm bulk crystal",
    physics: "Diamond-cubic lattice (a = 0.5431 nm) cleaned via RCA SC-1/SC-2 & HF strip.",
    color: "from-slate-700 to-slate-900",
    border: "border-slate-500",
  },
  {
    id: "oxide",
    tag: "LAYER 02 · GATE DIELECTRIC",
    name: "Thermal SiO₂ Gate Oxide",
    thickness: "2 – 20 nm (Deal-Grove)",
    physics: "Dry/wet oxidation at 900–1100 °C sets gate capacitance C_ox = ε_ox / t_ox.",
    color: "from-sky-400 to-cyan-500",
    border: "border-sky-300",
  },
  {
    id: "poly",
    tag: "LAYER 03 · GATE ELECTRODE",
    name: "Patterned Polysilicon Gate",
    thickness: "180 nm LPCVD film",
    physics: "UV photolithography (R = k₁λ/NA) + anisotropic RIE defines channel length L.",
    color: "from-amber-400 to-orange-500",
    border: "border-amber-300",
  },
  {
    id: "dopant",
    tag: "LAYER 04 · SOURCE / DRAIN JUNCTIONS",
    name: "N+ Ion-Implanted Wells",
    thickness: "R_p ≈ 45 nm Gaussian profile",
    physics: "Self-aligned arsenic/phosphorus implant + rapid thermal anneal forms MOSFET junctions.",
    color: "from-emerald-400 to-teal-500",
    border: "border-emerald-300",
  },
  {
    id: "metal",
    tag: "LAYER 05 · BEOL INTERCONNECTS",
    name: "Cu / Al Metallization & Vias",
    thickness: "450 nm M1–M3 stack",
    physics: "Low-resistance contacts & vias route power and signals; governed by Black's EM law.",
    color: "from-indigo-400 to-violet-500",
    border: "border-indigo-300",
  },
];

export function StickySiliconStackChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useElementScrollProgress(containerRef);

  const activeIdx = Math.min(
    STACK_LAYERS.length - 1,
    Math.floor(progress * STACK_LAYERS.length)
  );
  const explodeGap = Math.round(progress * 26);

  return (
    <section
      ref={containerRef}
      className="relative bg-slate-950 text-white py-20 lg:py-0 lg:min-h-[210vh]"
    >
      <div className="lg:sticky lg:top-14 lg:min-h-[calc(100vh-3.5rem)] flex items-center">
        <div className="max-w-[1400px] mx-auto px-4 w-full py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono-tech text-sky-400 uppercase tracking-widest font-semibold">
              CHAPTER 01 · SCROLL-SCRUBBED FABRICATION
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Every layer is real geometry.{" "}
              <span className="text-sky-400">Driven by physics.</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              In <strong>LAB-01 Silicon Foundry</strong>, operations never play canned videos.
              Growing thermal oxide thickens the SiO₂ mesh using Deal-Grove kinetics; etching
              carves real trenches; ion implantation forms doped N+/P+ regions that directly feed{" "}
              <strong>LAB-02 Device Physics</strong>.
            </p>

            {/* Active Layer Readout Card */}
            <div className="rounded-2xl bg-slate-900/90 border border-slate-700 p-5 space-y-2 transition-all">
              <div className="flex items-center justify-between text-[11px] font-mono-tech text-sky-400">
                <span>{STACK_LAYERS[activeIdx].tag}</span>
                <span>{STACK_LAYERS[activeIdx].thickness}</span>
              </div>
              <div className="text-lg font-bold text-white">
                {STACK_LAYERS[activeIdx].name}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {STACK_LAYERS[activeIdx].physics}
              </p>
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono-tech text-slate-400">
                <span>SCROLL PROGRESS: {Math.round(progress * 100)}%</span>
                <Link
                  href="/labs/silicon-foundry"
                  className="text-sky-400 hover:underline font-semibold"
                >
                  Open Silicon Foundry →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Interactive / Scroll-Exploded 3D-Style Stack */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            <div className="w-full max-w-xl rounded-3xl bg-slate-900/70 border border-slate-800 p-6 sm:p-10 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-400 mb-2">
                <span>EXPLODED WAFER STACK INSPECTION</span>
                <span>SEPARATION: {explodeGap} px</span>
              </div>

              <div className="flex flex-col-reverse items-center justify-center py-4">
                {STACK_LAYERS.map((layer, idx) => {
                  const isActive = idx === activeIdx;
                  const isRevealed = idx <= activeIdx;
                  return (
                    <div
                      key={layer.id}
                      style={{
                        marginBottom: idx === 0 ? 0 : `${6 + explodeGap * 0.6}px`,
                        transform: isActive ? "scale(1.03)" : "scale(0.98)",
                      }}
                      className={`w-full rounded-xl border px-4 py-3.5 transition-all duration-300 flex items-center justify-between ${
                        isRevealed
                          ? `bg-gradient-to-r ${layer.color} ${layer.border} text-white shadow-lg`
                          : "bg-slate-800/40 border-slate-700/60 text-slate-500 opacity-45"
                      }`}
                    >
                      <div>
                        <div className="text-[10px] font-mono-tech uppercase opacity-90">
                          {layer.tag}
                        </div>
                        <div className="text-sm font-bold">{layer.name}</div>
                      </div>
                      <span className="text-[11px] font-mono-tech font-semibold px-2 py-0.5 rounded bg-black/25">
                        {layer.thickness}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const VIEW_MODES = [
  {
    id: "2d",
    label: "2D Schematic & Canvas",
    badge: "PixiJS 8 + SVG",
    headline: "Drag-and-drop circuits with instant Boolean & phasor math.",
    details:
      "Wire AND, OR, XOR, flip-flops, and counters on a 2D PixiJS workbench in LAB-03, tune Smith Charts in LAB-09, or plot live 64-point FFTs in LAB-06.",
    metrics: ["Zero-latency drag & wire", "Live truth tables", "Shared simulation state"],
  },
  {
    id: "2.5d",
    label: "2.5D Cross-Section",
    badge: "Layered Cutaway",
    headline: "Inspect depletion widths, oxide interfaces, and PCB stackups.",
    details:
      "Slice straight through the silicon wafer in LAB-01, MOSFET inversion channel in LAB-02, or 4-layer FR-4 microstrip stackup in LAB-17 with exact depth measurements.",
    metrics: ["Exact thickness labels", "Channel pinch-off view", "Layer isolation toggles"],
  },
  {
    id: "3d",
    label: "3D Cleanroom & Die",
    badge: "Three.js / R3F PBR",
    headline: "Orbit, explode, and inspect microscopic crystal structures.",
    details:
      "Every lab renders true procedural 3D geometry—circular wafers with orientation flats, 6T SRAM cells, 3D antenna radiation lobes, and instanced carrier drift particles.",
    metrics: ["PBR materials & reflections", "Exploded & section clipping", "LOW / MED / HIGH presets"],
  },
] as const;

export function InteractiveViewportShowcase() {
  const [activeView, setActiveView] = useState<"2d" | "2.5d" | "3d">("3d");
  const current = VIEW_MODES.find((v) => v.id === activeView)!;

  return (
    <section className="max-w-[1400px] mx-auto px-4 py-20 lg:py-28 space-y-10">
      <RevealOnScroll>
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-mono-tech font-bold text-sky-700 uppercase tracking-wider">
            CHAPTER 02 · UNIFIED SIMULATION ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            One deterministic engine. Three synchronized dimensions.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Whether you prefer clean 2D schematics, 2.5D semiconductor cross-sections, or full 3D
            cleanroom inspection, every view reads from the exact same Zustand calculation engine.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayMs={100}>
        <div className="vf-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {VIEW_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveView(m.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech font-bold transition ${
                    activeView === m.id
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {m.id.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono-tech px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-semibold">
                {current.badge}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 pt-1">{current.headline}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{current.details}</p>
            </div>

            <ul className="space-y-2">
              {current.metrics.map((m) => (
                <li key={m} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-8 text-white min-h-[280px] flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-[11px] font-mono-tech text-sky-400">
                <span>VIEWPORT MODE: {current.label.toUpperCase()}</span>
                <span>STATE: SYNCHRONIZED</span>
              </div>

              {activeView === "2d" && (
                <svg viewBox="0 0 420 140" className="w-full h-36 my-4">
                  <rect x="20" y="35" width="70" height="70" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                  <text x="55" y="74" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontFamily="monospace">INPUT</text>
                  <path d="M90 70 H165" stroke="#38bdf8" strokeWidth="2.5" className="animate-vf-dash" />
                  <rect x="165" y="25" width="95" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
                  <text x="212" y="68" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontFamily="monospace">BOOLEAN</text>
                  <text x="212" y="86" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="monospace">ENGINE</text>
                  <path d="M260 70 H330" stroke="#34d399" strokeWidth="2.5" className="animate-vf-dash" />
                  <rect x="330" y="40" width="70" height="60" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                  <text x="365" y="74" textAnchor="middle" fill="#d1fae5" fontSize="13" fontFamily="monospace">OUT=1</text>
                </svg>
              )}

              {activeView === "2.5d" && (
                <div className="my-4 space-y-2">
                  <div className="h-5 w-1/2 mx-auto rounded bg-amber-400/90 text-[10px] font-mono-tech text-slate-950 font-bold flex items-center justify-center">
                    POLYSILICON GATE (V_GS = 2.5V)
                  </div>
                  <div className="h-3 w-3/4 mx-auto rounded bg-sky-400/90 text-[9px] font-mono-tech text-slate-950 font-bold flex items-center justify-center">
                    SiO₂ OXIDE (8 nm)
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 rounded bg-emerald-500/85 text-[10px] font-mono-tech font-bold flex items-center justify-center">
                      N+ SOURCE
                    </div>
                    <div className="h-12 rounded bg-cyan-500/35 border border-cyan-400 text-[10px] font-mono-tech text-cyan-200 font-bold flex items-center justify-center">
                      INVERSION CHANNEL
                    </div>
                    <div className="h-12 rounded bg-emerald-500/85 text-[10px] font-mono-tech font-bold flex items-center justify-center">
                      N+ DRAIN
                    </div>
                  </div>
                  <div className="h-8 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono-tech text-slate-300 flex items-center justify-center">
                    P-TYPE SILICON SUBSTRATE
                  </div>
                </div>
              )}

              {activeView === "3d" && (
                <div className="my-4 flex items-center justify-center">
                  <div className="relative w-44 h-44 rounded-full bg-gradient-to-tr from-sky-900 via-cyan-600 to-indigo-500 p-1 shadow-xl shadow-sky-500/20 animate-vf-float">
                    <div className="w-full h-full rounded-full bg-slate-900/80 border border-sky-300/40 flex flex-col items-center justify-center text-center p-4">
                      <Cpu className="w-8 h-8 text-sky-400 mb-1.5" />
                      <div className="text-xs font-mono-tech font-bold text-white">300 mm WAFER</div>
                      <div className="text-[10px] font-mono-tech text-sky-300">PBR + INSTANCED MESH</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-400 pt-2 border-t border-slate-800">
                <span>Orbit · Zoom · Section Clipping · Exploded View</span>
                <Link href="/campus" className="text-sky-400 hover:underline font-semibold">
                  Try in Any Lab →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

const SCHOOLS_BENTO = [
  {
    code: "SCHOOL A",
    title: "Semiconductor & Microelectronics",
    labs: "LAB-01 · LAB-02 · LAB-15 · LAB-16 · LAB-19 · LAB-20",
    summary:
      "Master the complete physical lifecycle of silicon: Deal-Grove oxidation, photolithography, MOSFET channel inversion, MEMS pull-in accelerometers, laser diodes & waveguides, WKB quantum tunneling, and ΔIDDQ / Black's Law reliability.",
    href: "/campus",
    span: "lg:col-span-7",
    bg: "bg-gradient-to-br from-sky-50 to-white border-sky-200",
  },
  {
    code: "SCHOOL B",
    title: "Digital & Integrated Systems",
    labs: "LAB-03 · LAB-04 · LAB-07 · LAB-08",
    summary:
      "Build live Boolean circuits in 2D/3D, synthesize Verilog RTL onto 7 nm–180 nm dies, inspect 6T SRAM & 1T1C DRAM arrays, and balance SoC Area, Power & Performance.",
    href: "/labs/vlsi-studio",
    span: "lg:col-span-5",
    bg: "bg-gradient-to-br from-indigo-50 to-white border-indigo-200",
  },
  {
    code: "SCHOOL C",
    title: "Analog, Power & PCB",
    labs: "LAB-05 · LAB-13 · LAB-17",
    summary:
      "Analyze RLC resonance and op-amp Bode plots, size Buck/Boost/Inverter converters, and compute FR-4 microstrip Z₀, thermal via arrays, and package junction temperatures.",
    href: "/labs/power-electronics",
    span: "lg:col-span-4",
    bg: "bg-gradient-to-br from-emerald-50 to-white border-emerald-200",
  },
  {
    code: "SCHOOL D",
    title: "Signals, RF & Communications",
    labs: "LAB-06 · LAB-09 · LAB-10 · LAB-11 · LAB-18",
    summary:
      "Explore Nyquist aliasing & 64-pt FFTs, match impedances on Smith Charts, visualize 3D Yagi/Patch antenna lobes, decode 16-QAM over AWGN, and design FIR/IIR filters.",
    href: "/labs/rf-microwave",
    span: "lg:col-span-4",
    bg: "bg-gradient-to-br from-amber-50 to-white border-amber-200",
  },
  {
    code: "SCHOOL E",
    title: "Electromagnetics & Control",
    labs: "LAB-12 · LAB-14",
    summary:
      "Visualize orthogonal E × H TEM electromagnetic waves and Faraday induction, then tune PID loops for overshoot, settling time, and Nyquist phase margin.",
    href: "/labs/control-systems",
    span: "lg:col-span-4",
    bg: "bg-gradient-to-br from-rose-50 to-white border-rose-200",
  },
];

export function FiveSchoolsBentoChapter() {
  return (
    <section className="bg-white border-y border-slate-200 py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-4 space-y-10">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono-tech font-bold text-sky-700 uppercase tracking-wider">
                CHAPTER 03 · 20 LABORATORIES · 5 ENGINEERING SCHOOLS
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
                A complete ECE curriculum in your browser.
              </h2>
            </div>
            <Link
              href="/campus"
              className="text-xs font-mono-tech font-bold text-sky-700 hover:underline flex items-center gap-1"
            >
              EXPLORE ALL 20 LABS IN /CAMPUS <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SCHOOLS_BENTO.map((s, idx) => (
            <RevealOnScroll key={s.code} delayMs={idx * 70} className={s.span}>
              <Link
                href={s.href}
                className={`block rounded-2xl border p-6 sm:p-7 h-full hover:shadow-lg transition-all hover:-translate-y-0.5 ${s.bg}`}
              >
                <div className="text-[11px] font-mono-tech font-bold text-sky-800 mb-1">
                  {s.code}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {s.summary}
                </p>
                <div className="text-[11px] font-mono-tech text-slate-500 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                  <span>{s.labs}</span>
                  <span className="text-sky-700 font-bold">OPEN →</span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AcademyAndToolkitChapters() {
  return (
    <>
      {/* Chapter 04: Engineering Academy */}
      <section className="max-w-[1400px] mx-auto px-4 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealOnScroll direction="left" className="lg:col-span-6 space-y-5">
            <div className="text-xs font-mono-tech font-bold text-sky-700 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              CHAPTER 04 · VOLT FORGE ENGINEERING ACADEMY
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              204 Textbook Chapters. Zero Repetitive Filler.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every laboratory is paired with a university-grade textbook course in{" "}
              <Link href="/learn" className="text-sky-700 font-semibold underline">/learn</Link>.
              Each chapter teaches first-principles physics, step-by-step KaTeX derivations,
              a unique worked numerical example, failure analysis, and a 5-question knowledge check.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="vf-panel rounded-xl p-3.5">
                <div className="font-bold text-slate-900 mb-1">Test in LAB-XX Bridge</div>
                <p className="text-slate-600">
                  Launch any lab pre-configured with the chapter&apos;s exact parameters.
                </p>
              </div>
              <div className="vf-panel rounded-xl p-3.5">
                <div className="font-bold text-slate-900 mb-1">Infinite Practice Drills</div>
                <p className="text-slate-600">
                  Randomized numerical templates &amp; 10-Q spaced-repetition exams at{" "}
                  <Link href="/learn/practice" className="text-sky-700 underline">/learn/practice</Link>.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" className="lg:col-span-6">
            <div className="vf-panel rounded-3xl p-6 sm:p-8 space-y-4 bg-gradient-to-br from-white to-sky-50/70">
              <div className="flex items-center justify-between text-xs font-mono-tech text-slate-500">
                <span>ACADEMIC_CONTENT_AUDIT.MD</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                  20 / 20 APPROVED
                </span>
              </div>
              <div className="rounded-xl bg-slate-900 text-sky-100 p-5 font-mono-tech text-xs space-y-2">
                <div className="text-slate-400">{"// Canonical Formula Registry"}</div>
                <div className="text-cyan-300">x_o² + A·x_o = B·(t + τ)</div>
                <div className="text-emerald-300">I_D = ½ μₙC_ox (W/L)(V_GS − V_th)²</div>
                <div className="text-amber-300">MTTF = A_em · J⁻ⁿ · exp(E_a / k_B T)</div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                <span className="text-slate-600">
                  Includes 204 unique worked examples &amp; printable PDF certificates
                </span>
                <Link href="/learn" className="font-bold text-sky-700 hover:underline">
                  Enter Academy →
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Chapter 05: Forensics, Exports & Classroom Mode */}
      <section className="bg-slate-900 text-white py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 space-y-10">
          <RevealOnScroll>
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono-tech font-bold text-sky-400 uppercase tracking-wider">
                CHAPTER 05 · PROFESSIONAL WORKFLOW &amp; ACCESSIBILITY
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Debug broken silicon. Export real EDA files. Run anywhere.
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Bug,
                title: "Broken Chip Forensics",
                desc: "Inject realistic faults—contaminated wafers, subthreshold starvation, 180 nm setup violations, detuned RLC—and fix them live.",
                color: "text-amber-400",
              },
              {
                icon: Wrench,
                title: "FF / TT / SS PVT Corners",
                desc: "Sweep Fast, Typical, and Slow silicon corners in LAB-02 to see how temperature and V_th shift drive current.",
                color: "text-sky-400",
              },
              {
                icon: Download,
                title: "Real EDA & Lab Exports",
                desc: "Download .v Verilog RTL, .cir SPICE netlists, .csv wafer/I-V sweeps, and formatted .md Lab Reports.",
                color: "text-emerald-400",
              },
              {
                icon: Monitor,
                title: "Chromebook Classroom Mode",
                desc: "One-click LOW-GPU toggle in the top navbar keeps 3D scenes smooth on school Chromebooks and tablets.",
                color: "text-indigo-400",
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <RevealOnScroll key={card.title} delayMs={i * 80}>
                  <div className="rounded-2xl bg-slate-800/80 border border-slate-700 p-5 space-y-3 h-full">
                    <Icon className={`w-6 h-6 ${card.color}`} />
                    <h3 className="text-base font-bold text-white">{card.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{card.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
