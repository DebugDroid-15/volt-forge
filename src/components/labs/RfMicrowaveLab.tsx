"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Radio } from "lucide-react";
import { analyzeRfMicrowave, RfParams } from "@/lib/simulators/rfMicrowave";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const RfMicrowaveScene = dynamic(
  () => import("@/scenes/rf/RfMicrowaveScene").then((m) => m.RfMicrowaveScene),
  { ssr: false }
);

export function RfMicrowaveLab() {
  const [params, setParams] = useState<RfParams>({
    z0Ohm: 50,
    loadResistanceOhm: 100,
    loadReactanceOhm: 10,
    frequencyGhz: 2.4,
    quarterWaveMatch: false,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeRfMicrowave(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-rf-vswr": analysis.vswr <= 1.25,
      "obj-rf-qwave": params.quarterWaveMatch && analysis.returnLossDb <= -20,
      "obj-rf-s21": analysis.s21CavityDb >= -1.5,
    }),
    [analysis, params.quarterWaveMatch]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-sky-600" />
            Transmission Line & Matching
          </h2>

          <div>
            <div className="flex justify-between mb-1">
              <span>Line Impedance Z0</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.z0Ohm} Ω</span>
            </div>
            <input
              type="range"
              min={25}
              max={100}
              step={5}
              value={params.z0Ohm}
              onChange={(e) => setParams({ ...params, z0Ohm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Load Resistance R_L</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.loadResistanceOhm} Ω</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={5}
              value={params.loadResistanceOhm}
              onChange={(e) => setParams({ ...params, loadResistanceOhm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Load Reactance X_L</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.loadReactanceOhm} Ω</span>
            </div>
            <input
              type="range"
              min={-80}
              max={80}
              step={5}
              value={params.loadReactanceOhm}
              onChange={(e) => setParams({ ...params, loadReactanceOhm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Frequency</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.frequencyGhz.toFixed(2)} GHz</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={4.0}
              step={0.1}
              value={params.frequencyGhz}
              onChange={(e) => setParams({ ...params, frequencyGhz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <button
            type="button"
            onClick={() => setParams({ ...params, quarterWaveMatch: !params.quarterWaveMatch })}
            className={`w-full py-2 rounded-lg font-mono-tech border ${
              params.quarterWaveMatch
                ? "bg-sky-600 border-sky-600 text-white"
                : "bg-slate-50 border-slate-300 text-slate-700"
            }`}
          >
            Quarter-Wave Transformer: {params.quarterWaveMatch ? "ON" : "OFF"}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">VSWR</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.vswr}</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">RETURN LOSS S11</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.returnLossDb} dB</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">CAVITY S21</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">{analysis.s21CavityDb} dB</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">|Γ|</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">{analysis.gammaMag}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="xl:col-span-5 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {(["2d", "3d"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech border uppercase ${
                    viewMode === m ? "bg-sky-600 border-sky-600 text-white" : "bg-white border-slate-300 text-slate-700"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <SaveExperimentButton
              labId="rf-microwave"
              defaultName={`RF Line Z0=${params.z0Ohm}Ω`}
              summary={`VSWR ${analysis.vswr}, S11 ${analysis.returnLossDb} dB`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} />
              <SceneCanvas settings={sceneSettings} labId="rf-microwave" heightClass="h-[240px]">
                <RfMicrowaveScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          ) : (
            <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 flex flex-col items-center">
              <div className="text-[11px] font-mono-tech text-slate-600 mb-2">
                Smith Chart Γ = ({analysis.gammaReal}, {analysis.gammaImag}j)
              </div>
              <svg width="180" height="180" viewBox="-110 -110 220 220">
                <circle cx="0" cy="0" r="100" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                <circle cx="33" cy="0" r="67" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="-100" y1="0" x2="100" y2="0" stroke="#cbd5e1" strokeWidth="1" />
                <circle cx={analysis.gammaReal * 95} cy={-analysis.gammaImag * 95} r="6" fill="#0284c7" />
              </svg>
            </div>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            S-Parameters Sweep (dB)
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.sSweep}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqGhz" stroke="#475569" fontSize={10} unit="GHz" />
                <YAxis stroke="#475569" fontSize={10} unit="dB" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="s11Db" name="S11 (dB)" stroke="#e11d48" dot={false} />
                <Line type="monotone" dataKey="s21Db" name="S21 (dB)" stroke="#0284c7" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="rf-microwave" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
