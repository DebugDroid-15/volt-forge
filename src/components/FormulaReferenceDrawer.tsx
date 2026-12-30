"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { X, Search, Calculator, BookOpen, ArrowRightLeft } from "lucide-react";
import { FORMULA_REGISTRY } from "@/data/learning/formulaRegistry";
import { MathFormula } from "@/components/learning/MathFormula";

interface FormulaReferenceDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function FormulaReferenceDrawer({ open, onClose }: FormulaReferenceDrawerProps) {
  const [tab, setTab] = useState<"formulas" | "converter">("formulas");
  const [query, setQuery] = useState("");

  // Unit converter states
  const [evVal, setEvVal] = useState("1.55");
  const [dbmVal, setDbmVal] = useState("10");
  const [ozVal, setOzVal] = useState("1");
  const [tempC, setTempC] = useState("85");
  const [oxideNm, setOxideNm] = useState("8");

  const formulas = useMemo(() => {
    const all = Object.values(FORMULA_REGISTRY);
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (f) =>
        f.topic.toLowerCase().includes(q) ||
        f.equationId.toLowerCase().includes(q) ||
        f.primaryCourse.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const evNum = Number(evVal) || 0;
  const nmFromEv = evNum > 0 ? (1239.84 / evNum).toFixed(1) : "—";
  const dbmNum = Number(dbmVal);
  const mwFromDbm = Number.isFinite(dbmNum) ? Math.pow(10, dbmNum / 10).toPrecision(4) : "—";
  const ozNum = Number(ozVal) || 0;
  const umFromOz = (ozNum * 35).toFixed(1);
  const milFromOz = (ozNum * 1.378).toFixed(2);
  const cNum = Number(tempC);
  const kFromC = Number.isFinite(cNum) ? (cNum + 273.15).toFixed(2) : "—";
  const nmNum = Number(oxideNm) || 0;
  const angFromNm = (nmNum * 10).toFixed(0);
  const umFromNm = (nmNum / 1000).toFixed(4);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-sky-600" />
              ECE &amp; Silicon Formula Sheet &amp; Unit Converter
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Canonical equations from <code>FORMULA_REGISTRY</code> + instant engineering conversions
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            aria-label="Close Formula Drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 flex gap-2 border-b border-slate-200 bg-white">
          <button
            type="button"
            onClick={() => setTab("formulas")}
            className={`px-3 py-2 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              tab === "formulas"
                ? "border-sky-600 text-sky-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Canonical Formulas ({formulas.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("converter")}
            className={`px-3 py-2 text-xs font-semibold border-b-2 transition flex items-center gap-1.5 ${
              tab === "converter"
                ? "border-sky-600 text-sky-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Engineering Unit Converter
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === "formulas" ? (
            <>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search formula (e.g. Deal-Grove, MOSFET, Friis, Smith, FAB-OX)..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-sky-500 outline-none"
                />
              </div>

              <div className="space-y-3">
                {formulas.map((f) => (
                  <div
                    key={f.equationId}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 font-semibold">
                          {f.equationId}
                        </span>
                        <h3 className="text-xs font-bold text-slate-900 mt-1">{f.topic}</h3>
                      </div>
                      <Link
                        href={`/learn/${f.primaryCourse}`}
                        onClick={onClose}
                        className="text-[11px] font-mono-tech text-sky-700 hover:underline shrink-0"
                      >
                        {f.primaryCourse} · Ch.{f.primaryChapter}
                      </Link>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 px-3 py-2 overflow-x-auto">
                      <MathFormula latex={f.latex} displayMode />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-600">
                      {f.variables.map((v) => (
                        <div key={v.symbol} className="truncate">
                          <span className="font-mono-tech font-semibold text-slate-800">
                            {v.symbol}
                          </span>
                          : {v.meaning} ({v.unit})
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-500 italic">
                      Assumptions: {f.assumptions}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  1. Photon Energy ↔ Optical Wavelength (E = hc / λ)
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="0.05"
                    value={evVal}
                    onChange={(e) => setEvVal(e.target.value)}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono-tech rounded border border-slate-300 bg-white"
                  />
                  <span className="text-xs text-slate-600">eV</span>
                  <span className="text-xs font-mono-tech font-bold text-sky-700 ml-auto">
                    = {nmFromEv} nm ({evNum > 0 ? (1.23984 / evNum).toFixed(3) : "—"} µm)
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  2. RF / Optical Power (dBm ↔ mW)
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="1"
                    value={dbmVal}
                    onChange={(e) => setDbmVal(e.target.value)}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono-tech rounded border border-slate-300 bg-white"
                  />
                  <span className="text-xs text-slate-600">dBm</span>
                  <span className="text-xs font-mono-tech font-bold text-sky-700 ml-auto">
                    = {mwFromDbm} mW
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  3. PCB Copper Weight (oz/ft² ↔ µm ↔ mil)
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="0.5"
                    value={ozVal}
                    onChange={(e) => setOzVal(e.target.value)}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono-tech rounded border border-slate-300 bg-white"
                  />
                  <span className="text-xs text-slate-600">oz/ft²</span>
                  <span className="text-xs font-mono-tech font-bold text-sky-700 ml-auto">
                    = {umFromOz} µm ({milFromOz} mil)
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  4. Thermal &amp; Arrhenius Temperature (°C ↔ K)
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="5"
                    value={tempC}
                    onChange={(e) => setTempC(e.target.value)}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono-tech rounded border border-slate-300 bg-white"
                  />
                  <span className="text-xs text-slate-600">°C</span>
                  <span className="text-xs font-mono-tech font-bold text-sky-700 ml-auto">
                    = {kFromC} K
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  5. Gate Oxide / Film Thickness (nm ↔ Å ↔ µm)
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    step="1"
                    value={oxideNm}
                    onChange={(e) => setOxideNm(e.target.value)}
                    className="w-28 px-2.5 py-1.5 text-xs font-mono-tech rounded border border-slate-300 bg-white"
                  />
                  <span className="text-xs text-slate-600">nm</span>
                  <span className="text-xs font-mono-tech font-bold text-sky-700 ml-auto">
                    = {angFromNm} Å ({umFromNm} µm)
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
