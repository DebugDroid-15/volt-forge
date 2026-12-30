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
import { Activity } from "lucide-react";
import { analyzeAnalogCircuit, AnalogParams, AnalogTopology } from "@/lib/simulators/analogCircuit";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";
import { LabUtilityBar } from "@/components/labs/LabUtilityBar";

const AnalogCircuitScene = dynamic(
  () => import("@/scenes/analog/AnalogCircuitScene").then((m) => m.AnalogCircuitScene),
  { ssr: false }
);

export function AnalogCircuitLab() {
  const [params, setParams] = useState<AnalogParams>({
    topology: "RLC_SERIES",
    resistanceOhm: 100,
    capacitanceUf: 1,
    inductanceMh: 10,
    amplitudeV: 5,
    frequencyHz: 1000,
    feedbackResistorOhm: 2000,
  });

  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeAnalogCircuit(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-rlc": params.topology === "RLC_SERIES" && analysis.gainAtFreqDb >= -1.0,
    }),
    [params.topology, analysis.gainAtFreqDb]
  );

  return (
    <div className="space-y-4">
      <LabUtilityBar
        labCode="LAB-05"
        labTitle="Analog Circuit Lab"
        debugChallenge={{
          title: "Detuned RLC Series Resonance & Heavy Damping",
          symptom: "Passband gain at f_in has collapsed below −10 dB.",
          hint: "Tune frequency f toward resonant frequency f_0 = 1/(2π√(LC)) and lower series resistance R.",
          fixCriteria: "Achieve RLC_SERIES gain ≥ −1.0 dB.",
          isFixed: params.topology === "RLC_SERIES" && analysis.gainAtFreqDb >= -1.0,
          onLoadFault: () =>
            setParams((p) => ({
              ...p,
              topology: "RLC_SERIES",
              resistanceOhm: 850,
              frequencyHz: 12000,
            })),
        }}
        artifacts={[
          {
            label: "SPICE Netlist (.cir)",
            filename: "voltforge-analog.cir",
            mimeType: "text/plain;charset=utf-8",
            getContent: () =>
              [
                `* VOLT FORGE LAB-05 Educational SPICE Netlist`,
                `* Topology: ${params.topology}`,
                `Vin in 0 AC ${params.amplitudeV} SIN(0 ${params.amplitudeV} ${params.frequencyHz})`,
                `R1 in n1 ${params.resistanceOhm}`,
                `L1 n1 n2 ${params.inductanceMh}m`,
                `C1 n2 0 ${params.capacitanceUf}u`,
                `.ac dec 50 10 100k`,
                `.end`,
              ].join("\n"),
          },
        ]}
        getReportMarkdown={() =>
          [
            `# LAB-05 Analog Circuit Lab Report`,
            `- **Topology:** ${params.topology}`,
            `- **Components:** R = ${params.resistanceOhm} Ω, C = ${params.capacitanceUf} µF, L = ${params.inductanceMh} mH`,
            `- **Test Frequency:** ${params.frequencyHz} Hz`,
            `- **Gain at Frequency:** ${analysis.gainAtFreqDb.toFixed(2)} dB`,
          ].join("\n")
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left Controls */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-sky-600" />
            Circuit Topology & Components
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ["RC_LOWPASS", "RC Low-Pass"],
                ["RC_HIGHPASS", "RC High-Pass"],
                ["RLC_SERIES", "RLC Resonance"],
                ["OPAMP_INVERTING", "Inverting Op-Amp"],
              ] as [AnalogTopology, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setParams({ ...params, topology: t })}
                className={`py-2 px-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.topology === t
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
              <span className="font-mono-tech text-sky-700 font-semibold">{params.frequencyHz} Hz</span>
            </div>
            <input
              type="range"
              min={20}
              max={5000}
              step={10}
              value={params.frequencyHz}
              onChange={(e) => setParams({ ...params, frequencyHz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Resistance R</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.resistanceOhm} Ω</span>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={50}
              value={params.resistanceOhm}
              onChange={(e) => setParams({ ...params, resistanceOhm: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-slate-700">
              <span>Capacitance C</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.capacitanceUf} µF</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={10}
              step={0.2}
              value={params.capacitanceUf}
              onChange={(e) => setParams({ ...params, capacitanceUf: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          {params.topology === "RLC_SERIES" && (
            <div>
              <div className="flex justify-between mb-1 text-slate-700">
                <span>Inductance L</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.inductanceMh} mH</span>
              </div>
              <input
                type="range"
                min={1}
                max={50}
                step={1}
                value={params.inductanceMh}
                onChange={(e) => setParams({ ...params, inductanceMh: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </div>
          )}

          {params.topology === "OPAMP_INVERTING" && (
            <div>
              <div className="flex justify-between mb-1 text-slate-700">
                <span>Feedback R_f</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.feedbackResistorOhm} Ω</span>
              </div>
              <input
                type="range"
                min={200}
                max={5000}
                step={100}
                value={params.feedbackResistorOhm}
                onChange={(e) =>
                  setParams({ ...params, feedbackResistorOhm: Number(e.target.value) })
                }
                className="w-full accent-sky-600"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">GAIN @ f</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">
                {analysis.gainAtFreqDb} dB
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">
                {analysis.resonantFreqHz ? "RESONANCE f0" : "CUTOFF fc"}
              </div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">
                {analysis.resonantFreqHz ?? analysis.cutoffFreqHz} Hz
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D Workbench + Oscilloscope & Bode Plot */}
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
              labId="analog-circuit"
              defaultName={`${params.topology} @ ${params.frequencyHz}Hz`}
              summary={`Gain ${analysis.gainAtFreqDb} dB, Phase ${analysis.phaseAtFreqDeg}°`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls
                settings={sceneSettings}
                onChange={setSceneSettings}
                showExplode={false}
                showSection={false}
              />
              <SceneCanvas settings={sceneSettings} labId="analog-circuit" heightClass="h-[240px]">
                <AnalogCircuitScene
                  params={params}
                  analysis={analysis}
                  selectedComponent={selectedComponent}
                  onSelectComponent={setSelectedComponent}
                  settings={sceneSettings}
                />
              </SceneCanvas>
              {selectedComponent && (
                <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-mono-tech text-sky-900">
                  Inspected Component: {selectedComponent}
                </div>
              )}
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Time-Domain Oscilloscope
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.waveform}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="timeMs" stroke="#475569" fontSize={10} unit="ms" />
                <YAxis stroke="#475569" fontSize={10} unit="V" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="vin" name="Vin (V)" stroke="#64748b" dot={false} />
                <Line type="monotone" dataKey="vout" name="Vout (V)" stroke="#0284c7" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="vf-panel rounded-xl p-4 space-y-2">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Bode Magnitude Response (dB)
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.bode}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="freqHz" stroke="#475569" fontSize={10} unit="Hz" />
                <YAxis stroke="#475569" fontSize={10} unit="dB" />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }} />
                <Line type="monotone" dataKey="gainDb" name="Gain (dB)" stroke="#059669" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="analog-circuit" objectiveStatus={objectiveStatus} />
      </div>
    </div>
    </div>
  );
}
