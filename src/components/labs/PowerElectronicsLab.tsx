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
import { Zap } from "lucide-react";
import { analyzePowerConverter, PowerParams, PowerTopology } from "@/lib/simulators/powerElectronics";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const PowerElectronicsScene = dynamic(
  () => import("@/scenes/power/PowerElectronicsScene").then((m) => m.PowerElectronicsScene),
  { ssr: false }
);

export function PowerElectronicsLab() {
  const [params, setParams] = useState<PowerParams>({
    topology: "BUCK",
    vinV: 24,
    dutyCycle: 0.5,
    switchingFreqKhz: 100,
    inductanceUh: 150,
    loadResistanceOhm: 12,
  });
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzePowerConverter(params), [params]);

  const objectiveStatus = useMemo(
    () => ({
      "obj-pwr-buck":
        params.topology === "BUCK" &&
        analysis.voutV >= 11 &&
        analysis.voutV <= 13 &&
        analysis.efficiencyPct >= 90,
      "obj-pwr-boost": params.topology === "BOOST" && analysis.voutV >= 40,
      "obj-pwr-rip": analysis.inductorRippleA <= 0.6,
    }),
    [params.topology, analysis]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-sky-600" />
            Power Stage & PWM Controls
          </h2>

          <div className="grid grid-cols-2 gap-1.5">
            {(["BUCK", "BOOST", "BUCK_BOOST", "INVERTER"] as PowerTopology[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setParams({ ...params, topology: t })}
                className={`py-2 rounded-lg font-mono-tech text-[11px] border ${
                  params.topology === t ? "bg-sky-600 border-sky-600 text-white" : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>PWM Duty Cycle (D)</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{Math.round(params.dutyCycle * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.8}
              step={0.05}
              value={params.dutyCycle}
              onChange={(e) => setParams({ ...params, dutyCycle: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Switching Freq (f_sw)</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.switchingFreqKhz} kHz</span>
            </div>
            <input
              type="range"
              min={20}
              max={250}
              step={10}
              value={params.switchingFreqKhz}
              onChange={(e) => setParams({ ...params, switchingFreqKhz: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Inductance L</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.inductanceUh} µH</span>
            </div>
            <input
              type="range"
              min={20}
              max={300}
              step={10}
              value={params.inductanceUh}
              onChange={(e) => setParams({ ...params, inductanceUh: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">V_OUT</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.voutV} V</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">EFFICIENCY</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.efficiencyPct}%</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">ΔI_L RIPPLE</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">{analysis.inductorRippleA} A</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">SWITCH LOSS</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">{analysis.switchingLossW} W</div>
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
              labId="power-electronics"
              defaultName={`${params.topology} (D=${params.dutyCycle})`}
              summary={`Vout=${analysis.voutV}V, Eff=${analysis.efficiencyPct}%`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} />
              <SceneCanvas settings={sceneSettings} labId="power-electronics" heightClass="h-[240px]">
                <PowerElectronicsScene params={params} analysis={analysis} settings={sceneSettings} />
              </SceneCanvas>
            </>
          )}

          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Switching Node V_sw & Inductor Current i_L
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.waveform}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="tUs" stroke="#475569" fontSize={10} unit="µs" />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="stepAfter" dataKey="vSw" name="Vsw (V)" stroke="#64748b" dot={false} />
                <Line type="monotone" dataKey="iL" name="iL (A)" stroke="#059669" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="power-electronics" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
