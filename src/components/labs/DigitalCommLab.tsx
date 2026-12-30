"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Wifi } from "lucide-react";
import { analyzeDigitalComm, DigitalCommParams, ModulationScheme } from "@/lib/simulators/digitalComm";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const DigitalCommScene = dynamic(
  () => import("@/scenes/comm/DigitalCommScene").then((m) => m.DigitalCommScene),
  { ssr: false }
);

export function DigitalCommLab() {
  const [params, setParams] = useState<DigitalCommParams>({
    scheme: "QPSK",
    ebN0Db: 10,
    symbolRateKbps: 100,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeDigitalComm(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-comm-qpsk": params.scheme === "QPSK" && params.ebN0Db >= 10 && analysis.theoreticalBer < 0.005,
      "obj-comm-qam": params.scheme === "QAM16" && params.ebN0Db >= 14,
      "obj-comm-fsk": params.scheme === "FSK" && params.ebN0Db >= 4 && params.ebN0Db <= 8,
    }),
    [params, analysis.theoreticalBer]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Wifi className="w-4 h-4 text-sky-600" />
            Modulation & AWGN Channel
          </h2>

          <div className="grid grid-cols-3 gap-1.5">
            {(["ASK", "FSK", "BPSK", "QPSK", "QAM16"] as ModulationScheme[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setParams({ ...params, scheme: s })}
                className={`py-1.5 rounded-lg font-mono-tech text-[11px] border ${
                  params.scheme === s ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Channel SNR (Eb/N0)</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.ebN0Db} dB</span>
            </div>
            <input
              type="range"
              min={0}
              max={18}
              step={1}
              value={params.ebN0Db}
              onChange={(e) => setParams({ ...params, ebN0Db: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">SPECTRAL EFF.</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">
                {analysis.spectralEfficiencyBpsHz} bps/Hz
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">THEORETICAL BER</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">
                {analysis.theoreticalBer.toExponential(2)}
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
              labId="digital-comm"
              defaultName={`${params.scheme} @ ${params.ebN0Db}dB`}
              summary={`BER ${analysis.theoreticalBer.toExponential(2)}`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="digital-comm" heightClass="h-[240px]">
                <DigitalCommScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis type="number" dataKey="i" name="In-Phase (I)" domain={[-1.5, 1.5]} stroke="#475569" fontSize={10} />
                  <YAxis type="number" dataKey="q" name="Quadrature (Q)" domain={[-1.5, 1.5]} stroke="#475569" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                  <Scatter name="Symbols" data={analysis.constellation} fill="#2563eb" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            BER vs Eb/N0 Curve
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.berCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="ebN0Db" stroke="#475569" fontSize={10} unit="dB" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="ber" name="BER" stroke="#2563eb" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="digital-comm" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
