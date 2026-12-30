"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Menu,
  X,
  Zap,
  Award,
  Unlock,
  Lock,
  FlaskConical,
  UserCircle2,
  BookOpen,
  Calculator,
  Monitor,
  HelpCircle,
  Compass,
} from "lucide-react";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { LABS } from "@/data/labs";
import { FormulaReferenceDrawer } from "./FormulaReferenceDrawer";
import { GuidedTourModal } from "./GuidedTourModal";
import { VoltForgeLogo } from "./VoltForgeLogo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const {
    callsign,
    level,
    xp,
    researchCredits,
    unlockedLabs,
    sandboxUnlockAll,
    classroomMode,
    toggleSandboxUnlockAll,
    toggleClassroomMode,
    setTourDismissed,
    completedMissions,
  } = useVoltForgeStore();

  const xpIntoLevel = xp % 250;
  const xpPct = Math.round((xpIntoLevel / 250) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f6fa] bg-wafer-grid text-slate-900">
      {/* Top University Lab Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-1.5 rounded-lg border border-slate-300 text-slate-700 hover:text-sky-700 hover:border-sky-400"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <VoltForgeLogo
                size={34}
                className="rounded-lg shadow-sm group-hover:scale-105 transition-transform"
              />
              <div className="leading-tight">
                <div className="font-bold tracking-wider text-sm text-slate-900">
                  VOLT <span className="text-sky-600">FORGE</span>
                </div>
                <div className="text-[10px] font-mono-tech text-slate-500 hidden sm:block">
                  SEMICONDUCTOR ENGINEERING LAB
                </div>
              </div>
            </Link>
          </div>

          {/* Primary Nav */}
          <nav className="hidden lg:flex items-center gap-1.5">
            <Link
              href="/campus"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                pathname === "/campus"
                  ? "bg-sky-50 text-sky-800 border border-sky-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Campus
            </Link>
            <Link
              href="/labs/silicon-foundry"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                pathname.startsWith("/labs")
                  ? "bg-sky-50 text-sky-800 border border-sky-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Laboratories
            </Link>
            <Link
              href="/learn"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                pathname.startsWith("/learn")
                  ? "bg-sky-50 text-sky-800 border border-sky-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Learn
            </Link>
            <Link
              href="/manual"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                pathname === "/manual"
                  ? "bg-sky-50 text-sky-800 border border-sky-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Manual
            </Link>
            <Link
              href="/profile"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                pathname === "/profile"
                  ? "bg-sky-50 text-sky-800 border border-sky-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <UserCircle2 className="w-3.5 h-3.5" />
              Profile & Vault
            </Link>
          </nav>

          {/* Telemetry & Sandbox Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setFormulaOpen(true)}
              title="Open ECE & Silicon Formula Sheet + Unit Converter"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono-tech border bg-white border-slate-300 text-slate-700 hover:border-sky-400 hover:text-sky-700 transition"
            >
              <Calculator className="w-3 h-3 text-sky-600" />
              FORMULAS
            </button>

            <button
              type="button"
              onClick={toggleClassroomMode}
              title="Toggle Classroom Mode (locks 3D scenes to LOW GPU preset for Chromebooks/tablets)"
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono-tech border transition ${
                classroomMode
                  ? "bg-sky-50 border-sky-300 text-sky-800"
                  : "bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900"
              }`}
            >
              <Monitor className="w-3 h-3" />
              {classroomMode ? "CLASSROOM: LOW GPU" : "CLASSROOM"}
            </button>

            <button
              type="button"
              onClick={() => setTourOpen(true)}
              title="Open VOLT FORGE Campus Orientation"
              className="hidden sm:flex items-center justify-center p-1.5 rounded-md border bg-white border-slate-300 text-slate-600 hover:text-sky-700 hover:border-sky-400 transition"
              aria-label="Campus Orientation"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleSandboxUnlockAll}
              title="Toggle Sandbox Mode to unlock all 20 labs immediately for free exploration"
              className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono-tech border transition ${
                sandboxUnlockAll
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900"
              }`}
            >
              {sandboxUnlockAll ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              {sandboxUnlockAll ? "SANDBOX: ALL LABS" : "PROGRESSION MODE"}
            </button>

            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs font-mono-tech font-semibold text-amber-800">
                {researchCredits} CR
              </span>
            </div>

            <Link
              href="/profile"
              className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-300 hover:border-sky-400 transition"
            >
              <Award className="w-3.5 h-3.5 text-sky-600" />
              <div className="text-left leading-none">
                <div className="text-[11px] font-semibold text-slate-900">
                  LVL {level} · {callsign}
                </div>
                <div className="w-20 h-1 bg-slate-200 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-sky-600 transition-all"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 shadow-lg">
            <div className="flex items-center justify-between text-xs text-slate-600 pb-2 border-b border-slate-200">
              <span>Missions Completed: {completedMissions.length}</span>
              <button
                type="button"
                onClick={toggleSandboxUnlockAll}
                className="text-sky-700 font-medium underline"
              >
                {sandboxUnlockAll ? "Disable Sandbox" : "Unlock All Labs"}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <Link
                href="/campus"
                onClick={() => setMobileOpen(false)}
                className="px-2.5 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 text-center"
              >
                Campus
              </Link>
              <Link
                href="/learn"
                onClick={() => setMobileOpen(false)}
                className="px-2.5 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 text-center"
              >
                Learn
              </Link>
              <Link
                href="/manual"
                onClick={() => setMobileOpen(false)}
                className="px-2.5 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 text-center"
              >
                Manual
              </Link>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="px-2.5 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 text-center"
              >
                Profile
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setFormulaOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-[11px] font-semibold text-sky-800"
              >
                Formulas &amp; Units
              </button>
              <button
                type="button"
                onClick={toggleClassroomMode}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold ${
                  classroomMode
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-slate-100 border-slate-200 text-slate-700"
                }`}
              >
                {classroomMode ? "Low GPU: ON" : "Low GPU: OFF"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setTourOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700"
              >
                Campus Tour
              </button>
            </div>
            <div className="text-[11px] font-mono-tech text-slate-500 pt-1">LABORATORIES</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-60 overflow-y-auto">
              {LABS.map((lab) => {
                const isOpen = sandboxUnlockAll || unlockedLabs.includes(lab.id);
                return (
                  <Link
                    key={lab.id}
                    href={`/labs/${lab.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                      pathname === `/labs/${lab.id}`
                        ? "bg-sky-50 border-sky-300 text-sky-900 font-medium"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <span>
                      <span className="font-mono-tech text-[10px] text-sky-700 mr-1.5">
                        {lab.code}
                      </span>
                      {lab.title}
                    </span>
                    {!isOpen && <Lock className="w-3 h-3 text-slate-400" />}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <FormulaReferenceDrawer open={formulaOpen} onClose={() => setFormulaOpen(false)} />
      <GuidedTourModal
        open={tourOpen}
        onClose={() => {
          setTourOpen(false);
          setTourDismissed(true);
        }}
      />
    </div>
  );
}
