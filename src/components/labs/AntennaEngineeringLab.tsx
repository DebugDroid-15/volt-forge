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
import { Compass } from "lucide-react";
import { analyzeAntenna, AntennaParams, AntennaType } from "@/lib/simulators/antennaEngineering";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const AntennaEngineeringScene = dynamic(
  () => import("@/scenes/antenna/AntennaEngineeringScene").then((m) => m.AntennaEngineeringScene),
  { ssr: false }
);

export function AntennaEngineeringLab() {
  const [params, setParams] = useState<AntennaParams>({
    type: "DIPOLE",
    frequencyGhz: 2.4,
    lengthLambda: 0.5,
    yagiDirectors: 3,
    polarization: "LINEAR_V",
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeAntenna(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-ant-dip": params.type === "DIPOLE" && analysis.s11Db <= -15,
      "obj-ant-yagi": params.type === "YAGI_UDA" && analysis.gainDbi >= 9.0,
      "obj-ant-patch": params.type === "PATCH" && analysis.gainDbi >= 6.0,
    }),
    [params.type, analysis]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-sky-600" />
            Antenna Geometry & Feed
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(["DIPOLE", "MONOPOLE", "YAGI_UDA", "PATCH"] as AntennaType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setParams({ ...params, type: t })}
                className={`py-2 px-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.type === t ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Element Length (λ)</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.lengthLambda.toFixed(2)} λ</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={0.75}
              step={0.05}
              value={params.lengthLambda}
              onChange={(e) => setParams({ ...params, lengthLambda: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          {params.type === "YAGI_UDA" && (
            <div>
              <div className="flex justify-between mb-1">
                <span>Yagi Directors</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.yagiDirectors}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={params.yagiDirectors}
                onChange={(e) => setParams({ ...params, yagiDirectors: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </div>
          )}

          <div>
            <div className="flex justify-between mb-1">
              <span>Center Frequency</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.frequencyGhz.toFixed(1)} GHz</span>
            </div>
            <input
              type="range"
              min={1.4}
              max={3.4}
              step={0.1}
              value={params.frequencyGhz}
              onChange={(e) => setParams({ ...params, frequencyGhz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">GAIN</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.gainDbi} dBi</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">S11</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.s11Db} dB</div>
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
              labId="antenna-engineering"
              defaultName={`${params.type} (${analysis.gainDbi} dBi)`}
              summary={`S11 ${analysis.s11Db} dB · HPBW ${analysis.beamwidthDeg}°`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="antenna-engineering" heightClass="h-[240px]">
                <AntennaEngineeringScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analysis.radiationPattern}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis dataKey="angleDeg" stroke="#475569" fontSize={10} unit="°" />
                  <YAxis stroke="#475569" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                  <Line type="monotone" dataKey="gainNorm" name="Normalized Gain" stroke="#0284c7" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Return Loss S11 vs Frequency
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.s11Sweep}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqGhz" stroke="#475569" fontSize={10} unit="GHz" />
                <YAxis stroke="#475569" fontSize={10} unit="dB" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="s11Db" name="S11 (dB)" stroke="#0891b2" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="antenna-engineering" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
