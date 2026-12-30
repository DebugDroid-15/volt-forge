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
import { Sliders } from "lucide-react";
import { analyzeControlSystem, ControlParams } from "@/lib/simulators/controlSystems";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const ControlSystemsScene = dynamic(
  () => import("@/scenes/control/ControlSystemsScene").then((m) => m.ControlSystemsScene),
  { ssr: false }
);

export function ControlSystemsLab() {
  const [params, setParams] = useState<ControlParams>({
    kp: 2.2,
    ki: 1.0,
    kd: 0.8,
    plantDamping: 0.5,
    setpoint: 1.0,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeControlSystem(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-ctrl-os": analysis.overshootPct <= 12 && analysis.steadyStateError <= 0.05,
      "obj-ctrl-sse": params.ki >= 0.5 && analysis.steadyStateError <= 0.02,
      "obj-ctrl-pm": analysis.phaseMarginDeg >= 45,
    }),
    [analysis, params.ki]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-sky-600" />
            PID Controller Gains
          </h2>

          <div>
            <div className="flex justify-between mb-1">
              <span>Proportional Kp</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.kp.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={6.0}
              step={0.2}
              value={params.kp}
              onChange={(e) => setParams({ ...params, kp: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Integral Ki</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.ki.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={3.5}
              step={0.1}
              value={params.ki}
              onChange={(e) => setParams({ ...params, ki: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Derivative Kd</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.kd.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={2.5}
              step={0.1}
              value={params.kd}
              onChange={(e) => setParams({ ...params, kd: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">OVERSHOOT</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.overshootPct}%</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">STEADY ERR</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.steadyStateError}</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">SETTLING</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">{analysis.settlingTimeSec} s</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">PHASE MARGIN</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">{analysis.phaseMarginDeg}°</div>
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
              labId="control-systems"
              defaultName={`PID (${params.kp}, ${params.ki}, ${params.kd})`}
              summary={`OS ${analysis.overshootPct}%, PM ${analysis.phaseMarginDeg}°`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} />
              <SceneCanvas settings={sceneSettings} labId="control-systems" heightClass="h-[240px]">
                <ControlSystemsScene analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Closed-Loop Step Response
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.stepResponse}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="tSec" stroke="#475569" fontSize={10} unit="s" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="setpoint" name="Setpoint" stroke="#64748b" dot={false} />
                <Line type="monotone" dataKey="output" name="Plant y(t)" stroke="#0d9488" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="control-systems" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
