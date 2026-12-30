"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Radio } from "lucide-react";
import { analyzeSignals, SignalMode, SignalParams } from "@/lib/simulators/signalsSystems";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const SignalsSystemsScene = dynamic(
  () => import("@/scenes/signals/SignalsSystemsScene").then((m) => m.SignalsSystemsScene),
  { ssr: false }
);

export function SignalsSystemsLab() {
  const [params, setParams] = useState<SignalParams>({
    mode: "SAMPLING",
    waveform: "SINE",
    signalFreqHz: 14,
    samplingFreqHz: 22,
    carrierFreqHz: 45,
    modulationIndex: 0.9,
    noiseLevel: 0.25,
    filterWindow: 5,
  });

  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeSignals(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-nyq": params.mode === "SAMPLING" && !analysis.isAliasing,
    }),
    [params.mode, analysis.isAliasing]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left Controls */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-sky-600" />
            DSP & Modulation Controls
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ["SAMPLING", "Sampling / Alias"],
                ["AM_MOD", "AM Modulation"],
                ["FM_MOD", "FM Modulation"],
                ["FILTERING", "Noise Filter"],
              ] as [SignalMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setParams({ ...params, mode: m })}
                className={`py-2 px-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.mode === m
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-slate-50 border-slate-300 text-slate-700 hover:border-sky-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Signal Frequency</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.signalFreqHz} Hz</span>
            </div>
            <input
              type="range"
              min={2}
              max={35}
              step={1}
              value={params.signalFreqHz}
              onChange={(e) => setParams({ ...params, signalFreqHz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Sampling Rate (fs)</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.samplingFreqHz} Hz</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={2}
              value={params.samplingFreqHz}
              onChange={(e) => setParams({ ...params, samplingFreqHz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Noise Amplitude</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.noiseLevel.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.05}
              value={params.noiseLevel}
              onChange={(e) => setParams({ ...params, noiseLevel: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Moving-Avg Filter Window</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.filterWindow} samples</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              step={2}
              value={params.filterWindow}
              onChange={(e) => setParams({ ...params, filterWindow: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600">Nyquist Rate (2·f):</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{analysis.nyquistFreqHz} Hz</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Aliasing Status:</span>
              <span
                className={`font-mono-tech font-bold ${
                  analysis.isAliasing ? "text-rose-600" : "text-emerald-700"
                }`}
              >
                {analysis.isAliasing
                  ? `ALIASED (~${analysis.apparentAliasedFreqHz} Hz)`
                  : "NYQUIST SATISFIED"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D Spatial Signal + Time & FFT Charts */}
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
                    viewMode === m
                      ? "bg-sky-600 border-sky-600 text-white"
                      : "bg-white border-slate-300 text-slate-700"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <SaveExperimentButton
              labId="signals-systems"
              defaultName={`${params.mode} (${params.signalFreqHz}Hz)`}
              summary={`fs=${params.samplingFreqHz}Hz, SNR=${analysis.snrEstimateDb}dB`}
              payload={{ params }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls
                settings={sceneSettings}
                onChange={setSceneSettings}
                showExplode={false}
                showSection={false}
                showPause={false}
              />
              <SceneCanvas settings={sceneSettings} labId="signals-systems" heightClass="h-[240px]">
                <SignalsSystemsScene
                  params={params}
                  analysis={analysis}
                  settings={sceneSettings}
                />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Time-Domain Waveform
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.samples}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="tMs" stroke="#475569" fontSize={10} unit="ms" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="original" name="Baseband" stroke="#64748b" dot={false} />
                <Line type="monotone" dataKey="processed" name="Processed" stroke="#d97706" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="vf-panel rounded-xl p-4 space-y-2">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Fourier Magnitude Spectrum (64-pt DFT)
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.spectrum}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqHz" stroke="#475569" fontSize={10} unit="Hz" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }} />
                <Bar dataKey="magnitude" name="Magnitude" fill="#0284c7" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="signals-systems" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
