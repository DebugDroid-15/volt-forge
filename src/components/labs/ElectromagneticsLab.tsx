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
import { Magnet } from "lucide-react";
import { analyzeElectromagnetics, EmMode, EmParams } from "@/lib/simulators/electromagnetics";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const ElectromagneticsScene = dynamic(
  () => import("@/scenes/em/ElectromagneticsScene").then((m) => m.ElectromagneticsScene),
  { ssr: false }
);

export function ElectromagneticsLab() {
  const [params, setParams] = useState<EmParams>({
    mode: "WAVE_PROPAGATION",
    chargeNc: 5,
    coilTurns: 80,
    magneticFieldMt: 60,
    frequencyGhz: 2.0,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeElectromagnetics(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-em-charge": params.mode === "ELECTROSTATICS" && params.chargeNc >= 6,
      "obj-em-emf": params.mode === "FARADAY" && analysis.inducedEmfPeakV >= 2.0,
      "obj-em-wave": params.mode === "WAVE_PROPAGATION" && params.frequencyGhz >= 2.0,
    }),
    [params, analysis.inducedEmfPeakV]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Magnet className="w-4 h-4 text-sky-600" />
            Maxwell & Field Controls
          </h2>

          <div className="grid grid-cols-1 gap-1.5">
            {(["ELECTROSTATICS", "FARADAY", "WAVE_PROPAGATION"] as EmMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setParams({ ...params, mode: m })}
                className={`py-2 px-3 rounded-lg font-mono-tech text-[11px] border text-left ${
                  params.mode === m ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Point Charge Q</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.chargeNc} nC</span>
            </div>
            <input
              type="range"
              min={-10}
              max={10}
              step={1}
              value={params.chargeNc}
              onChange={(e) => setParams({ ...params, chargeNc: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Coil Turns N / B-Field</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.coilTurns} T / {params.magneticFieldMt} mT</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={10}
              value={params.coilTurns}
              onChange={(e) => setParams({ ...params, coilTurns: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Wave Frequency</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.frequencyGhz.toFixed(1)} GHz</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5.0}
              step={0.5}
              value={params.frequencyGhz}
              onChange={(e) => setParams({ ...params, frequencyGhz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">E-FIELD @ 10cm</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.electricFieldAt10CmVm} V/m</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">FARADAY EMF</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.inducedEmfPeakV} V</div>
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
              labId="electromagnetics"
              defaultName={`EM ${params.mode}`}
              summary={`E=${analysis.electricFieldAt10CmVm} V/m, EMF=${analysis.inducedEmfPeakV} V`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="electromagnetics" heightClass="h-[250px]">
                <ElectromagneticsScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Spatial E & H Field Profile
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.waveProfile}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="zCm" stroke="#475569" fontSize={10} unit="cm" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="eField" name="E(z)" stroke="#e11d48" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="hField" name="H(z)" stroke="#0284c7" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="electromagnetics" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
