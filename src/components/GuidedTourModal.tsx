"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Cpu, FlaskConical, Monitor, Sparkles, X, ArrowRight } from "lucide-react";

interface GuidedTourModalProps {
  open: boolean;
  onClose: () => void;
}

const TOUR_STEPS = [
  {
    title: "1. Dual Campus: Theory + Practical Labs",
    icon: BookOpen,
    body: "Every subject pairs a textbook course in /learn (20 courses, 204 chapters with KaTeX derivations & worked examples) with a live simulator in /labs. Click 'Test in Lab' inside any chapter to jump straight into the corresponding 3D workbench.",
    ctaLabel: "Open Engineering Academy",
    ctaHref: "/learn",
  },
  {
    title: "2. Interactive 2D / 2.5D / 3D Viewports",
    icon: Cpu,
    body: "Rotate, zoom, explode layers, and slice cross-sections across all 20 laboratories. Every visual change—oxide thickness in LAB-01, MOSFET inversion in LAB-02, or Smith Chart matching in LAB-09—is driven directly by deterministic engineering equations.",
    ctaLabel: "Launch LAB-01 Silicon Foundry",
    ctaHref: "/labs/silicon-foundry",
  },
  {
    title: "3. Missions, Practice Drills & Exports",
    icon: FlaskConical,
    body: "Complete laboratory missions to earn XP and Research Credits (CR), run infinite randomized practice problems at /learn/practice, debug broken-chip forensics scenarios, and export SPICE (.cir), Verilog (.v), CSV waveforms, or Markdown lab reports.",
    ctaLabel: "Try Practice & Exam Drill",
    ctaHref: "/learn/practice",
  },
  {
    title: "4. Chromebook / Classroom Mode",
    icon: Monitor,
    body: "Running on a school laptop or mobile tablet? Toggle 'CLASSROOM MODE' in the top bar anytime to lock all 3D viewports to lightweight LOW-GPU mode for smooth performance without draining battery.",
    ctaLabel: "Explore 20-Lab Campus",
    ctaHref: "/campus",
  },
];

export function GuidedTourModal({ open, onClose }: GuidedTourModalProps) {
  const [step, setStep] = useState(0);

  if (!open) return null;

  const current = TOUR_STEPS[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-sky-50 border-b border-sky-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-sky-600" />
            VOLT FORGE Campus Orientation ({step + 1}/{TOUR_STEPS.length})
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white"
            aria-label="Close Tour"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">{current.title}</h3>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{current.body}</p>

          <div className="flex items-center gap-1.5 pt-1">
            {TOUR_STEPS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStep(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === step ? "w-8 bg-sky-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Tour step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <Link
            href={current.ctaHref}
            onClick={onClose}
            className="text-xs font-semibold text-sky-700 hover:underline flex items-center gap-1"
          >
            {current.ctaLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 text-slate-700 hover:bg-white"
              >
                Back
              </button>
            )}
            {step < TOUR_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Start Engineering
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
