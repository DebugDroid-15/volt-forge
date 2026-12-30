"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { ShieldCheck, Zap } from "lucide-react";
import { analyzeIcTesting, IcTestingParams } from "@/lib/simulators/icTesting";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const IcTestingScene = dynamic(
  () => import("@/scenes/testing/IcTestingScene").then((m) => m.IcTestingScene),
  { ssr: false }
);

export function IcTestingLab() {
  const [params, setParams] = useState<IcTestingParams>({
    defectDensityPerCm2: 0.2,
    dieAreaCm2: 1.0,
    currentDensityMaCm2: 1.0,
    operatingTempK: 360,
    burnInExecuted: false,
  });
  const [selectedDieId, setSelectedDieId] = useState<number | null>(0);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const analysis = useMemo(() => analyzeIcTesting(params), [params]);
  const selectedDie = analysis.dies.find((d) => d.id === selectedDieId) ?? analysis.dies[0];

  const objectiveStatus = useMemo(
    () => ({
      "obj-tst-yield": analysis.yieldPct >= 80,
      "obj-tst-mttf": analysis.emMttfHours >= 100000,
      "obj-tst-burn": params.burnInExecuted,
    }),
    [analysis, params.burnInExecuted]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            Wafer Probing & Reliability
          </h2>

          <div>
            <div className="flex justify-between mb-1">
              <span>Defect Density D0</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.defectDensityPerCm2.toFixed(2)} /cm²</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.8}
              step={0.05}
              value={params.defectDensityPerCm2}
              onChange={(e) => setParams({ ...params, defectDensityPerCm2: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Current Density J</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.currentDensityMaCm2.toFixed(1)} MA/cm²</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={2.4}
              step={0.2}
              value={params.currentDensityMaCm2}
              onChange={(e) => setParams({ ...params, currentDensityMaCm2: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>Operating Temp T</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{params.operatingTempK} K</span>
            </div>
            <input
              type="range"
              min={300}
              max={420}
              step={10}
              value={params.operatingTempK}
              onChange={(e) => setParams({ ...params, operatingTempK: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <button
            type="button"
            onClick={() => setParams({ ...params, burnInExecuted: true })}
            className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-mono-tech flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            {params.burnInExecuted ? "Burn-In Screen Completed" : "Run Burn-In Screen"}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">DIE YIELD</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">{analysis.yieldPct}%</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">EM MTTF</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">{analysis.emMttfHours.toLocaleString()} h</div>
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
              labId="ic-testing"
              defaultName={`Wafer Probe (${analysis.yieldPct}% Yield)`}
              summary={`Pass=${analysis.binCounts.pass}, MTTF=${analysis.emMttfHours}h`}
              payload={{ params, analysis }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} showExplode={false} showSection={false} showPause={false} />
              <SceneCanvas settings={sceneSettings} labId="ic-testing" heightClass="h-[260px]">
                <IcTestingScene
                  analysis={analysis}
                  selectedDieId={selectedDieId}
                  onSelectDie={setSelectedDieId}
                  settings={sceneSettings}
                />
              </SceneCanvas>
            </>
          ) : (
            <div className="grid grid-cols-4 gap-2 bg-slate-100 border border-slate-200 rounded-xl p-4">
              {analysis.dies.map((die) => (
                <button
                  key={die.id}
                  type="button"
                  onClick={() => setSelectedDieId(die.id)}
                  className={`p-2.5 rounded-lg border text-xs font-mono-tech ${
                    die.bin === "PASS"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : die.bin === "SPEED_BIN"
                      ? "bg-amber-50 border-amber-300 text-amber-800"
                      : "bg-rose-50 border-rose-300 text-rose-800"
                  }`}
                >
                  D{die.id} · {die.bin === "PASS" ? "OK" : die.bin === "SPEED_BIN" ? "BIN2" : "FAIL"}
                </button>
              ))}
            </div>
          )}

          {selectedDie && (
            <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-2 text-xs font-mono-tech text-sky-900 flex justify-between">
              <span>Die #{selectedDie.id} ({selectedDie.bin})</span>
              <span>IDDQ: {selectedDie.iddqMa} mA · {selectedDie.tempC}°C</span>
            </div>
          )}
        </div>
      </div>

      <div className="xl:col-span-3">
        <MissionPanel labId="ic-testing" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
