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
import { AudioWaveform } from "lucide-react";
import { analyzeDsp, DspFilterType, DspParams } from "@/lib/simulators/dspLab";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const DspLabScene = dynamic(
  () => import("@/scenes/dsp/DspLabScene").then((m) => m.DspLabScene),
  { ssr: false }
);

export function DspLab() {
  const [params, setParams] = useState<DspParams>({
    filterType: "FIR_HAMMING",
    tapCount: 11,
    cutoffNorm: 0.25,
    quantBits: 8,
    signalFreqNorm: 0.1,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeDsp(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-dsp-fir": params.filterType === "FIR_HAMMING" && params.tapCount >= 11,
      "obj-dsp-sqnr": analysis.sqnrDb >= 60,
      "obj-dsp-iir": params.filterType === "IIR_EXPONENTIAL" && params.cutoffNorm <= 0.25,
    }),
    [params, analysis.sqnrDb]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <AudioWaveform className="w-4 h-4 text-sky-600" />
            FIR / IIR & Quantization
          </h2>

          <div className="grid grid-cols-1 gap-1.5">
            {(["FIR_HAMMING", "FIR_RECT", "IIR_EXPONENTIAL"] as DspFilterType[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setParams({ ...params, filterType: f })}
                className={`py-2 px-3 rounded-lg font-mono-tech text-[11px] border text-left ${
                  params.filterType === f ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Filter Taps</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.tapCount}</span>
            </div>
            <input
              type="range"
              min={5}
              max={21}
              step={2}
              value={params.tapCount}
              onChange={(e) => setParams({ ...params, tapCount: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Normalized Cutoff</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.cutoffNorm.toFixed(2)} fs</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.45}
              step={0.05}
              value={params.cutoffNorm}
              onChange={(e) => setParams({ ...params, cutoffNorm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Quantization Depth</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.quantBits} bits</span>
            </div>
            <input
              type="range"
              min={4}
              max={14}
              step={2}
              value={params.quantBits}
              onChange={(e) => setParams({ ...params, quantBits: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
            <div className="text-[10px] font-mono-tech text-slate-500">THEORETICAL SQNR</div>
            <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.sqnrDb} dB</div>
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
              labId="dsp-lab"
              defaultName={`${params.filterType} (${params.tapCount} taps)`}
              summary={`SQNR ${analysis.sqnrDb} dB`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="dsp-lab" heightClass="h-[220px]">
                <DspLabScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Discrete Convolution Output y[n]
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.samples}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="n" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="input" name="x[n]" stroke="#94a3b8" dot={false} />
                <Line type="monotone" dataKey="filtered" name="y[n]" stroke="#d97706" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Filter Magnitude Response |H(ω)| (dB)
          </div>
          <div className="h-36 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.freqResponse}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqNorm" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} unit="dB" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Line type="monotone" dataKey="magDb" name="|H| dB" stroke="#0284c7" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="dsp-lab" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
