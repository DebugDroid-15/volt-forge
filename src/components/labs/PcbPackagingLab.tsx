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
import { Layers } from "lucide-react";
import { analyzePcbPackaging, PcbParams } from "@/lib/simulators/pcbPackaging";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const PcbPackagingScene = dynamic(
  () => import("@/scenes/pcb/PcbPackagingScene").then((m) => m.PcbPackagingScene),
  { ssr: false }
);

export function PcbPackagingLab() {
  const [params, setParams] = useState<PcbParams>({
    layers: 4,
    traceWidthMm: 0.25,
    dielectricHeightMm: 0.2,
    er: 4.3,
    thermalVias: 4,
    packagePowerW: 2.0,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzePcbPackaging(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-pcb-z0": analysis.microstripZ0Ohm >= 47 && analysis.microstripZ0Ohm <= 53,
      "obj-pcb-layers": params.layers === 6 && params.thermalVias >= 4,
      "obj-pcb-temp": params.packagePowerW >= 2.5 && analysis.junctionTempC <= 75,
    }),
    [analysis, params]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-sky-600" />
            Stackup, Trace & Thermal Controls
          </h2>

          <div className="grid grid-cols-3 gap-1.5">
            {([2, 4, 6] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setParams({ ...params, layers: l })}
                className={`py-2 rounded-lg font-mono-tech border ${
                  params.layers === l ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {l}-Layer
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Trace Width w</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.traceWidthMm.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.6}
              step={0.02}
              value={params.traceWidthMm}
              onChange={(e) => setParams({ ...params, traceWidthMm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Dielectric Height h</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.dielectricHeightMm.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              min={0.08}
              max={0.4}
              step={0.02}
              value={params.dielectricHeightMm}
              onChange={(e) => setParams({ ...params, dielectricHeightMm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Thermal Vias</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.thermalVias}</span>
            </div>
            <input
              type="range"
              min={0}
              max={16}
              step={2}
              value={params.thermalVias}
              onChange={(e) => setParams({ ...params, thermalVias: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Package Power</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.packagePowerW.toFixed(1)} W</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.5}
              step={0.5}
              value={params.packagePowerW}
              onChange={(e) => setParams({ ...params, packagePowerW: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">MICROSTRIP Z0</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.microstripZ0Ohm} Ω</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">JUNCTION TEMP</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.junctionTempC} °C</div>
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
              labId="pcb-packaging"
              defaultName={`${params.layers}-Layer PCB`}
              summary={`Z0=${analysis.microstripZ0Ohm}Ω, Tj=${analysis.junctionTempC}°C`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="pcb-packaging" heightClass="h-[240px]">
                <PcbPackagingScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Trace Impedance Z0 vs Width
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.impedanceSweep}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="widthMm" stroke="#475569" fontSize={10} unit="mm" />
                <YAxis stroke="#475569" fontSize={10} unit="Ω" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="z0Ohm" name="Z0 (Ω)" stroke="#16a34a" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="pcb-packaging" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
