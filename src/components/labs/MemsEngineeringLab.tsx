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
} from "recharts";
import { Cpu } from "lucide-react";
import { analyzeMems, MemsMode, MemsParams } from "@/lib/simulators/memsEngineering";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const MemsEngineeringScene = dynamic(
  () => import("@/scenes/mems/MemsEngineeringScene").then((m) => m.MemsEngineeringScene),
  { ssr: false }
);

export function MemsEngineeringLab() {
  const [params, setParams] = useState<MemsParams>({
    mode: "CANTILEVER",
    beamLengthUm: 160,
    beamThicknessUm: 2.5,
    gapUm: 2.5,
    biasVoltageV: 8,
    accelerationG: 4,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeMems(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-mems-freq": analysis.resonantFreqKhz >= 40,
      "obj-mems-cap": params.mode === "ACCELEROMETER" && analysis.deltaCapFf >= 15,
      "obj-mems-bias": params.biasVoltageV >= 10 && analysis.pullInSafe,
    }),
    [analysis, params.mode, params.biasVoltageV]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-sky-600" />
            MEMS Geometry & Actuation
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(["CANTILEVER", "ACCELEROMETER"] as MemsMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setParams({ ...params, mode: m })}
                className={`py-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.mode === m ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Beam Length L</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.beamLengthUm} µm</span>
            </div>
            <input
              type="range"
              min={60}
              max={280}
              step={10}
              value={params.beamLengthUm}
              onChange={(e) => setParams({ ...params, beamLengthUm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Bias Voltage</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.biasVoltageV} V</span>
            </div>
            <input
              type="range"
              min={0}
              max={22}
              step={1}
              value={params.biasVoltageV}
              onChange={(e) => setParams({ ...params, biasVoltageV: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          {params.mode === "ACCELEROMETER" && (
            <div>
              <div className="flex justify-between mb-1">
                <span>Acceleration</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.accelerationG} g</span>
              </div>
              <input
                type="range"
                min={0}
                max={15}
                step={1}
                value={params.accelerationG}
                onChange={(e) => setParams({ ...params, accelerationG: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">RESONANCE f0</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.resonantFreqKhz} kHz</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">DELTA-C</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.deltaCapFf} fF</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">PULL-IN V_pi</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">{analysis.pullInVoltageV} V</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">STATUS</div>
              <div className={`text-xs font-bold font-mono-tech ${analysis.pullInSafe ? "text-emerald-700" : "text-rose-600"}`}>
                {analysis.pullInSafe ? "SAFE" : "PULL-IN!"}
              </div>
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
              labId="mems-engineering"
              defaultName={`MEMS ${params.mode}`}
              summary={`f0=${analysis.resonantFreqKhz}kHz, ΔC=${analysis.deltaCapFf}fF`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="mems-engineering" heightClass="h-[240px]">
                <MemsEngineeringScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Mechanical Frequency Response
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.freqResponse}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqKhz" stroke="#475569" fontSize={10} unit="kHz" />
                <YAxis stroke="#475569" fontSize={10} unit="µm" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="amplitudeUm" name="Deflection (µm)" stroke="#0284c7" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="mems-engineering" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
