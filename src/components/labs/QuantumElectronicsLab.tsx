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
import { Atom } from "lucide-react";
import { analyzeQuantum, QuantumParams } from "@/lib/simulators/quantumElectronics";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const QuantumElectronicsScene = dynamic(
  () => import("@/scenes/quantum/QuantumElectronicsScene").then((m) => m.QuantumElectronicsScene),
  { ssr: false }
);

export function QuantumElectronicsLab() {
  const [params, setParams] = useState<QuantumParams>({
    wellWidthNm: 6.0,
    barrierHeightEv: 1.4,
    barrierWidthNm: 1.5,
    electronEnergyEv: 0.6,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeQuantum(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-qnt-well": params.wellWidthNm <= 4.0 && analysis.groundStateE1Ev >= 0.15,
      "obj-qnt-tun": analysis.tunnelingProbPct >= 10,
      "obj-qnt-sub": params.wellWidthNm >= 6.0 && params.barrierHeightEv >= 1.2 && analysis.boundStatesCount >= 3,
    }),
    [params, analysis]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Atom className="w-4 h-4 text-sky-600" />
            Quantum Well & Tunneling Barrier
          </h2>

          <div>
            <div className="flex justify-between mb-1">
              <span>Well Width L</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.wellWidthNm.toFixed(1)} nm</span>
            </div>
            <input
              type="range"
              min={2.0}
              max={10.0}
              step={0.5}
              value={params.wellWidthNm}
              onChange={(e) => setParams({ ...params, wellWidthNm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Barrier Height V0</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.barrierHeightEv.toFixed(1)} eV</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.1}
              value={params.barrierHeightEv}
              onChange={(e) => setParams({ ...params, barrierHeightEv: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Barrier Width b</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.barrierWidthNm.toFixed(1)} nm</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3.0}
              step={0.1}
              value={params.barrierWidthNm}
              onChange={(e) => setParams({ ...params, barrierWidthNm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Electron Energy E</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.electronEnergyEv.toFixed(2)} eV</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={2.0}
              step={0.05}
              value={params.electronEnergyEv}
              onChange={(e) => setParams({ ...params, electronEnergyEv: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">GROUND STATE E1</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.groundStateE1Ev} eV</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">TUNNELING T(E)</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.tunnelingProbPct}%</div>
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
              labId="quantum-electronics"
              defaultName={`Quantum Well (${params.wellWidthNm}nm)`}
              summary={`E1=${analysis.groundStateE1Ev}eV, T=${analysis.tunnelingProbPct}%`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="quantum-electronics" heightClass="h-[230px]">
                <QuantumElectronicsScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Eigenstates ψ1, ψ2 & 2D Density of States
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.wavefunction}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="xNm" stroke="#475569" fontSize={10} unit="nm" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="psi1" name="ψ1(x)" stroke="#0284c7" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="psi2" name="ψ2(x)" stroke="#7c3aed" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="quantum-electronics" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
