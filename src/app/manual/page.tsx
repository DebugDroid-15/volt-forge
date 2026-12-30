"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Bug,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  Download,
  FlaskConical,
  HelpCircle,
  Layers,
  Monitor,
  Search,
  Sparkles,
  Unlock,
  UserCircle2,
  Wrench,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";

const MANUAL_SECTIONS = [
  { id: "quickstart", title: "1. Quick-Start Guide" },
  { id: "navbar", title: "2. Top Bar & Global Tools" },
  { id: "campus", title: "3. Exploring the 20-Lab Campus" },
  { id: "labs", title: "4. Operating the Laboratories & 3D View" },
  { id: "toolkit", title: "5. Forensics, PVT & File Exports" },
  { id: "academy", title: "6. Using the Engineering Academy (/learn)" },
  { id: "practice", title: "7. Practice Drills, Badges & Certificates" },
  { id: "troubleshooting", title: "8. Performance & Troubleshooting" },
];

export default function ManualPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const matches = (text: string) => !q || text.toLowerCase().includes(q);

  return (
    <AppShell>
      <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sticky Table of Contents */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="vf-panel rounded-2xl p-4 space-y-3 sticky top-20">
            <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-sky-800 uppercase">
              <Compass className="w-4 h-4 text-sky-600" />
              User Manual Contents
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter manual topics..."
                className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-sky-500 outline-none"
              />
            </div>

            <nav className="space-y-1">
              {MANUAL_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-700 hover:bg-sky-50 hover:text-sky-800 transition"
                >
                  {s.title}
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-slate-200 space-y-1.5">
              <Link
                href="/campus"
                className="w-full px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                Enter Practical Labs
              </Link>
              <Link
                href="/learn"
                className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                Enter Theory Campus
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Manual Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* Header Banner */}
          <div className="vf-panel rounded-2xl p-6 space-y-2">
            <div className="text-xs font-mono-tech font-bold text-sky-700 uppercase tracking-wider">
              VOLT FORGE DOCUMENTATION · COMPLETE USER MANUAL
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              How to Use VOLT FORGE
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
              VOLT FORGE combines <strong>20 interactive 2D/2.5D/3D engineering laboratories</strong> with
              a <strong>20-course, 204-chapter university textbook academy</strong>. Everything runs locally
              in your browser with zero external API keys required.
            </p>
          </div>

          {/* Section 1: Quick-Start */}
          {matches("quick start theory practical lab missions xp credits") && (
            <section id="quickstart" className="vf-panel rounded-2xl p-6 space-y-4 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">1. Quick-Start Guide (5-Step Workflow)</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {[
                  {
                    step: "STEP 1",
                    title: "Pick Your Entry",
                    desc: "Start with Theory (/learn) or jump straight into simulation (/campus).",
                  },
                  {
                    step: "STEP 2",
                    title: "Study a Chapter",
                    desc: "Read derivations, worked examples, and click 'Test in LAB-XX'.",
                  },
                  {
                    step: "STEP 3",
                    title: "Simulate in 3D",
                    desc: "Adjust bias, geometry, or process parameters and watch live 3D & graph updates.",
                  },
                  {
                    step: "STEP 4",
                    title: "Complete Missions",
                    desc: "Meet engineering targets to earn XP, levels, and Research Credits (CR).",
                  },
                  {
                    step: "STEP 5",
                    title: "Unlock & Certify",
                    desc: "Unlock advanced labs, pass chapter quizzes, and print your Academy Certificate.",
                  },
                ].map((item) => (
                  <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1">
                    <div className="text-[10px] font-mono-tech font-bold text-sky-700">{item.step}</div>
                    <div className="text-xs font-bold text-slate-900">{item.title}</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 2: Top Bar & Global Tools */}
          {matches("navbar top bar formulas converter classroom mode sandbox profile vault") && (
            <section id="navbar" className="vf-panel rounded-2xl p-6 space-y-4 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">2. Top Bar &amp; Global Tools</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-sky-600" />
                    FORMULAS Button (Slide-Over Drawer)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Available on every page. Search canonical equations from <code>FORMULA_REGISTRY</code> or switch
                    to the <strong>Engineering Unit Converter</strong> tab to convert eV ↔ nm, dBm ↔ mW, oz/ft² ↔ µm,
                    °C ↔ K, and nm ↔ Å.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-sky-600" />
                    CLASSROOM Toggle (Low-GPU Mode)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Locks every 3D laboratory viewport to the lightweight <code>LOW</code> GPU preset (reduced pixel ratio,
                    no expensive post-processing/volumetrics) for smooth performance on school Chromebooks and tablets.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Unlock className="w-4 h-4 text-emerald-600" />
                    PROGRESSION vs. SANDBOX Mode
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    By default, LAB-01, LAB-02, and LAB-03 are unlocked and you spend Research Credits (CR) to unlock
                    LAB-04 through LAB-20. Click <strong>PROGRESSION MODE</strong> in the header to toggle{" "}
                    <strong>SANDBOX: ALL LABS</strong> and explore all 20 labs immediately.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-sky-600" />
                    ? Orientation Tour &amp; Profile Vault
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Click the <strong>?</strong> icon anytime for a 4-step guided tour, or click your{" "}
                    <strong>LVL / Callsign</strong> badge (<UserCircle2 className="w-3.5 h-3.5 inline" />{" "}
                    <Link href="/profile" className="text-sky-700 underline">/profile</Link>) to rename your callsign,
                    reload saved experiments, or reset local progress.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Section 3: Campus Directory */}
          {matches("campus 20 labs schools semiconductor digital analog signals electromagnetics") && (
            <section id="campus" className="vf-panel rounded-2xl p-6 space-y-3 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">3. Exploring the 20-Lab Campus (`/campus`)</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The <Link href="/campus" className="text-sky-700 font-semibold underline">Campus Directory</Link> organizes
                all 20 laboratories into 5 engineering schools:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>School A — Semiconductor &amp; Microelectronics:</strong> LAB-01, LAB-02, LAB-15, LAB-16, LAB-19, LAB-20
                </li>
                <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>School B — Digital &amp; Integrated Systems:</strong> LAB-03, LAB-04, LAB-07, LAB-08
                </li>
                <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>School C — Analog &amp; Electronics:</strong> LAB-05, LAB-13, LAB-17
                </li>
                <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>School D — Signals &amp; Communication:</strong> LAB-06, LAB-09, LAB-10, LAB-11, LAB-18
                </li>
                <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2">
                  <strong>School E — Electromagnetics &amp; Automation:</strong> LAB-12, LAB-14
                </li>
              </ul>
            </section>
          )}

          {/* Section 4: Operating Labs & 3D View */}
          {matches("3d camera orbit explode section clipping view mode 2d 2.5d missions") && (
            <section id="labs" className="vf-panel rounded-2xl p-6 space-y-4 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">4. Operating the Laboratories &amp; 3D Controls</h2>
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>
                  Every laboratory follows a consistent three-column layout: <strong>Process / Parameter Controls</strong> on the left,
                  the <strong>Interactive 2D / 2.5D / 3D Viewport + Live Recharts Telemetry</strong> in the center, and{" "}
                  <strong>Missions &amp; Objectives</strong> on the right.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-sky-600" />
                      Mouse &amp; Touch 3D Navigation
                    </div>
                    <p className="text-slate-600">
                      Left-drag to orbit around the wafer, MOSFET, die, or antenna; scroll/pinch to zoom; right-drag to pan.
                      Use camera preset buttons (<code>ISO</code>, <code>TOP</code>, <code>SIDE</code>, <code>MICRO</code>) to snap viewpoints.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-sky-600" />
                      Exploded View, Section &amp; Quality
                    </div>
                    <p className="text-slate-600">
                      Toggle <strong>Exploded</strong> to separate material layers vertically, <strong>Section</strong> to slice
                      cross-sections, <strong>Grid/Labels</strong> to inspect dimensions, and <strong>LOW/MED/HIGH</strong> quality presets.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Section 5: Forensics, PVT & Exports */}
          {matches("debug broken chip forensics pvt corner export spice verilog csv report") && (
            <section id="toolkit" className="vf-panel rounded-2xl p-6 space-y-4 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">5. Forensics Mode, PVT Corners &amp; File Exports</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/60 space-y-1.5">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Bug className="w-4 h-4 text-amber-700" />
                    Debug Broken Chip
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    Available in flagship labs (LAB-01, LAB-02, LAB-04, LAB-05). Click <strong>Debug Broken Chip</strong> in
                    the Engineering Toolkit bar to inject a realistic failure (e.g., contaminated wafer, setup violation, or detuned RLC),
                    inspect telemetry, and fix the parameters.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-sky-600" />
                    PVT Corner Sweeps
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    In <strong>LAB-02 Device Physics</strong>, switch between <strong>FF</strong> (Fast-Fast, 275 K),{" "}
                    <strong>TT</strong> (Typical, 300 K), and <strong>SS</strong> (Slow-Slow, 375 K) corners to observe how
                    threshold voltage and drain current shift across foundry corners.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-sky-200 bg-sky-50/60 space-y-1.5">
                  <div className="font-bold text-sky-900 flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-sky-700" />
                    Industry Exports
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    Download your simulation data directly as <code>.csv</code> (wafer stack / I-V curves),{" "}
                    <code>.v</code> (Verilog RTL), <code>.cir</code> (SPICE netlist), or a formatted{" "}
                    <code>.md</code> Lab Report for coursework submissions.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Section 6: Engineering Academy */}
          {matches("learn academy textbook chapters katex test in lab quiz knowledge check") && (
            <section id="academy" className="vf-panel rounded-2xl p-6 space-y-3 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">6. Using the Engineering Academy (`/learn`)</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Visit <Link href="/learn" className="text-sky-700 font-semibold underline">/learn</Link> to study 20 full-length
                courses (204 chapters). Inside each chapter:
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-5">
                <li>
                  <strong>Test in LAB-XX Button:</strong> Opens the corresponding simulator pre-loaded with parameters matching the chapter topic.
                </li>
                <li>
                  <strong>Mark Chapter Read + Pass Knowledge Check (≥70%):</strong> Completing both marks the chapter done (
                  <CheckCircle2 className="w-3.5 h-3.5 inline text-emerald-600" />) and awards a chapter badge + Academy XP.
                </li>
                <li>
                  <strong>Bookmarks &amp; TOC:</strong> Bookmark difficult chapters for quick return from your timeline, and use the right-hand table of contents on desktop.
                </li>
              </ul>
            </section>
          )}

          {/* Section 7: Practice Drills & Certificates */}
          {matches("practice drill randomized exam spaced repetition badges certificates pdf") && (
            <section id="practice" className="vf-panel rounded-2xl p-6 space-y-3 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">7. Practice Drills, Badges &amp; Certificates</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    Practice &amp; Exam Drill (<Link href="/learn/practice" className="text-sky-700 underline">/learn/practice</Link>)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Generate unlimited randomized numerical problems (+20 XP per solved problem) or take a 10-question
                    spaced-repetition mock exam filtered by Engineering School.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-sky-600" />
                    Certificates (<Link href="/learn/certificates" className="text-sky-700 underline">/learn/certificates</Link>)
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Track your overall completion in <Link href="/learn/progress" className="text-sky-700 underline">/learn/progress</Link>.
                    Once eligible, enter your name and print/save your local VOLT FORGE Engineering Academy Certificate as PDF.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Section 8: Troubleshooting */}
          {matches("troubleshooting performance webgl slow lag localstorage reset locked lab") && (
            <section id="troubleshooting" className="vf-panel rounded-2xl p-6 space-y-3 scroll-mt-20">
              <h2 className="text-lg font-bold text-slate-900">8. Performance &amp; Troubleshooting</h2>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>3D scene feels slow on laptop/tablet:</strong> Enable <strong>CLASSROOM</strong> in the top navbar,
                  switch the 3D toolbar preset to <code>LOW</code>, or switch the viewport to <code>2D</code> / <code>2.5D</code>.
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>A laboratory is locked:</strong> Earn Research Credits (CR) by completing missions in unlocked labs,
                  or toggle <strong>SANDBOX: ALL LABS</strong> in the top navbar for unrestricted access.
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong>Where is my progress saved?</strong> All XP, missions, badges, bookmarks, and saved experiments are
                  persisted locally in your browser&apos;s <code>localStorage</code>. Clearing browser site data will reset progress.
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
}
