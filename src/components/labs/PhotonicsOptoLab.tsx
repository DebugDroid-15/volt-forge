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
import { Sun } from "lucide-react";
import { analyzePhotonics, OptoDevice, PhotonicsParams } from "@/lib/simulators/photonicsOpto";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const PhotonicsOptoScene = dynamic(
  () => import("@/scenes/photonics/PhotonicsOptoScene").then((m) => m.PhotonicsOptoScene),
  { ssr: false }
);

export function PhotonicsOptoLab() {
  const [params, setParams] = useState<PhotonicsParams>({
    device: "LED",
    bandgapEv: 2.2,
    driveCurrentMa: 25,
    coreIndexN1: 1.52,
    claddingIndexN2: 1.42,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzePhotonics(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-pho-blue": params.device === "LED" && analysis.wavelengthNm <= 500,
      "obj-pho-laser": params.device === "LASER_DIODE" && analysis.opticalPowerMw >= 8,
      "obj-pho-na": analysis.numericalAperture >= 0.45,
    }),
    [params.device, analysis]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Sun className="w-4 h-4 text-sky-600" />
            Bandgap & Waveguide Optics
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(["LED", "LASER_DIODE", "PHOTODIODE", "WAVEGUIDE"] as OptoDevice[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setParams({ ...params, device: d })}
                className={`py-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.device === d ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Bandgap Energy E_g</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.bandgapEv.toFixed(1)} eV</span>
            </div>
            <input
              type="range"
              min={1.1}
              max={3.2}
              step={0.1}
              value={params.bandgapEv}
              onChange={(e) => setParams({ ...params, bandgapEv: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Drive Current</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.driveCurrentMa} mA</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={params.driveCurrentMa}
              onChange={(e) => setParams({ ...params, driveCurrentMa: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Waveguide Core Index n1</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.coreIndexN1.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.45}
              max={1.75}
              step={0.02}
              value={params.coreIndexN1}
              onChange={(e) => setParams({ ...params, coreIndexN1: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">WAVELENGTH</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.wavelengthNm} nm</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">OPTICAL POWER</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.opticalPowerMw} mW</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">NUM. APERTURE</div>
              <div className="text-sm font-bold font-mono-tech text-violet-700">{analysis.numericalAperture}</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">CRITICAL ANGLE</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">{analysis.criticalAngleDeg}°</div>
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
              labId="photonics-opto"
              defaultName={`${params.device} (${analysis.wavelengthNm}nm)`}
              summary={`P=${analysis.opticalPowerMw}mW, NA=${analysis.numericalAperture}`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} />
              <SceneCanvas settings={sceneSettings} labId="photonics-opto" heightClass="h-[240px]">
                <PhotonicsOptoScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            L-I Light-Current Characteristic
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.liCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="currentMa" stroke="#475569" fontSize={10} unit="mA" />
                <YAxis stroke="#475569" fontSize={10} unit="mW" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="powerMw" name="Power (mW)" stroke="#7c3aed" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="photonics-opto" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
