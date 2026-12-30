"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { VoltForgeLogo } from "@/components/VoltForgeLogo";
import {
  AnimatedCounter,
  RevealOnScroll,
  ScrollProgressBeam,
} from "@/components/landing/ScrollMotionPrimitives";
import {
  AcademyAndToolkitChapters,
  FiveSchoolsBentoChapter,
  InteractiveViewportShowcase,
  StickySiliconStackChapter,
} from "@/components/landing/AppleProductSections";

const WaferHero3D = dynamic(
  () => import("@/components/WaferHero3D").then((m) => m.WaferHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[340px] sm:h-[400px] rounded-2xl vf-panel flex items-center justify-center text-xs font-mono-tech text-sky-700">
        INITIALIZING 3D WAFER RENDERER...
      </div>
    ),
  }
);

const MARQUEE_TOP = [
  "LAB-01 SILICON FOUNDRY",
  "LAB-02 MOSFET & PN JUNCTION",
  "LAB-03 DIGITAL LOGIC",
  "LAB-04 VERILOG VLSI",
  "LAB-05 ANALOG RLC",
  "LAB-06 SIGNALS & FFT",
  "LAB-07 6T SRAM & DRAM",
  "LAB-08 SOC ARCHITECT",
  "LAB-09 SMITH CHART RF",
  "LAB-10 ANTENNA ARRAYS",
];

const MARQUEE_BOTTOM = [
  "LAB-11 QAM & AWGN BER",
  "LAB-12 MAXWELL TEM WAVES",
  "LAB-13 BUCK/BOOST POWER",
  "LAB-14 PID & NYQUIST",
  "LAB-15 MEMS CANTILEVERS",
  "LAB-16 LASERS & PHOTONICS",
  "LAB-17 MICROSTRIP PCB",
  "LAB-18 FIR/IIR & SQNR",
  "LAB-19 QUANTUM TUNNELING",
  "LAB-20 IDDQ & RELIABILITY",
];

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const heroParallax = Math.min(48, scrollY * 0.08);

  return (
    <AppShell>
      <ScrollProgressBeam />

      {/* 1. APPLE-STYLE PRODUCT HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/80">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M-40 160 H260 L320 220 H560 L610 170 H880"
            stroke="#0284c7"
            strokeOpacity="0.28"
            strokeWidth="2"
            className="animate-vf-dash"
          />
          <path
            d="M1480 520 H1120 L1060 460 H780 L720 520 H440"
            stroke="#0ea5e9"
            strokeOpacity="0.3"
            strokeWidth="2"
            className="animate-vf-dash"
          />
          <path
            d="M120 680 V440 L180 380 V120"
            stroke="#6366f1"
            strokeOpacity="0.18"
            strokeWidth="1.5"
            className="animate-vf-dash"
          />
          <circle cx="320" cy="220" r="4.5" fill="#0284c7" fillOpacity="0.5" />
          <circle cx="1060" cy="460" r="4.5" fill="#0ea5e9" fillOpacity="0.5" />
          <circle cx="180" cy="380" r="4" fill="#6366f1" fillOpacity="0.4" />
        </svg>

        <div className="relative max-w-[1400px] mx-auto px-4 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <RevealOnScroll delayMs={40}>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-sky-300 shadow-xs text-sky-800 text-xs font-mono-tech font-semibold">
                  <VoltForgeLogo size={18} />
                  <span>VOLT FORGE · SILICON &amp; ECE ENGINEERING PLATFORM</span>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delayMs={120}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                  Silicon Engineering.{" "}
                  <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">
                    Reimagined.
                  </span>
                </h1>
              </RevealOnScroll>

              <RevealOnScroll delayMs={200}>
                <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
                  From bare 300 mm crystal wafers to MOSFET inversion channels, Verilog RTL,
                  Smith Charts, and 204 university textbook chapters—experience the entire
                  semiconductor and ECE stack in one interactive browser laboratory.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delayMs={280}>
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/learn"
                    className="px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm flex items-center gap-2 transition hover:-translate-y-0.5 vf-glow-cyan"
                  >
                    <BookOpen className="w-4 h-4" />
                    Enter Theory Campus
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/campus"
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 hover:border-sky-400 text-slate-800 font-semibold text-sm flex items-center gap-2 transition hover:-translate-y-0.5 shadow-sm"
                  >
                    <Terminal className="w-4 h-4 text-sky-600" />
                    Enter Practical Laboratory
                  </Link>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delayMs={360}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-2xl">
                  <div className="vf-panel rounded-xl p-3.5">
                    <div className="text-xl font-bold font-mono-tech text-sky-700">
                      <AnimatedCounter target={20} /> LABS
                    </div>
                    <div className="text-[11px] text-slate-600">5 Engineering Schools</div>
                  </div>
                  <div className="vf-panel rounded-xl p-3.5">
                    <div className="text-xl font-bold font-mono-tech text-indigo-700">
                      <AnimatedCounter target={204} /> CH
                    </div>
                    <div className="text-[11px] text-slate-600">Textbook Chapters</div>
                  </div>
                  <div className="vf-panel rounded-xl p-3.5">
                    <div className="text-xl font-bold font-mono-tech text-emerald-700">
                      <AnimatedCounter target={1020} suffix="+" />
                    </div>
                    <div className="text-[11px] text-slate-600">Verified Questions</div>
                  </div>
                  <div className="vf-panel rounded-xl p-3.5">
                    <div className="text-xl font-bold font-mono-tech text-amber-700">2D + 3D</div>
                    <div className="text-[11px] text-slate-600">Zero API Keys</div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            <div
              className="lg:col-span-5 will-change-transform"
              style={{ transform: `translate3d(0, ${-heroParallax * 0.45}px, 0)` }}
            >
              <div className="animate-vf-float">
                <WaferHero3D />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC DUAL-TRACK MARQUEE */}
      <section className="py-5 bg-white border-b border-slate-200 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-vf-marquee gap-4 mb-2.5">
          {[...MARQUEE_TOP, ...MARQUEE_TOP].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-mono-tech font-semibold text-slate-700"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              {item}
            </span>
          ))}
        </div>
        <div className="flex whitespace-nowrap animate-vf-marquee-reverse gap-4">
          {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50/70 border border-sky-200 text-xs font-mono-tech font-semibold text-sky-900"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. STICKY SCROLL-SCRUBBED SILICON STACK CHAPTER */}
      <StickySiliconStackChapter />

      {/* 4. INTERACTIVE 2D / 2.5D / 3D VIEWPORT ARCHITECTURE */}
      <InteractiveViewportShowcase />

      {/* 5. FIVE ENGINEERING SCHOOLS BENTO GRID */}
      <FiveSchoolsBentoChapter />

      {/* 6. ENGINEERING ACADEMY & PROFESSIONAL TOOLKIT */}
      <AcademyAndToolkitChapters />

      {/* 7. SCIENTIFIC TRANSPARENCY & FINAL CTA */}
      <section className="max-w-[1400px] mx-auto px-4 py-16 lg:py-24">
        <RevealOnScroll>
          <div className="vf-panel rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-white via-sky-50/60 to-indigo-50/60 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-sky-700 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                EDUCATIONAL PHYSICS · LOCAL-FIRST · CHROMEBOOK READY
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Ready to Forge Your First Integrated Circuit?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All simulators use deterministic, explicitly documented educational models
                (Deal-Grove oxidation, Square-Law MOSFETs, heuristic Verilog synthesis, 64-pt DFT)
                for deep intuition—not industrial TCAD/SPICE signoff. Progress, XP, badges, and
                certificates persist locally in your browser with zero API keys.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/campus"
                className="px-5 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition vf-glow-cyan"
              >
                <FlaskConical className="w-4 h-4" />
                Browse 20 Labs
              </Link>
              <Link
                href="/learn/practice"
                className="px-5 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
              >
                <Zap className="w-4 h-4 text-amber-600" />
                Practice Drill
              </Link>
              <Link
                href="/manual"
                className="px-5 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
              >
                <Compass className="w-4 h-4 text-sky-600" />
                Read Manual
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </AppShell>
  );
}
