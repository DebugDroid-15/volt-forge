"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Layers, RotateCcw, Eye, EyeOff } from "lucide-react";
import { applyFabStep, createInitialWafer } from "@/lib/simulators/siliconFoundry";
import { FabParams, FabStepType, WaferLayer, WaferMaterial, WaferState } from "@/types/simulations";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";
import { LabUtilityBar } from "@/components/labs/LabUtilityBar";

const SiliconFoundryScene = dynamic(
  () => import("@/scenes/silicon/SiliconFoundryScene").then((m) => m.SiliconFoundryScene),
  { ssr: false }
);

const MATERIAL_STYLE: Record<WaferMaterial, { color: string; short: string }> = {
  "p-silicon": { color: "#1e3a5f", short: "P-Si" },
  sio2: { color: "#38bdf8", short: "SiO2" },
  si3n4: { color: "#6366f1", short: "Si3N4" },
  polysilicon: { color: "#d97706", short: "Poly" },
  photoresist: { color: "#db2777", short: "PR" },
  "n-well": { color: "#10b981", short: "N+" },
  "p-well": { color: "#f97316", short: "P+" },
  "metal-al": { color: "#94a3b8", short: "Al/Cu" },
};

const FAB_STEPS: { step: FabStepType; label: string; desc: string }[] = [
  { step: "wafer-clean", label: "1. Wafer Clean", desc: "RCA organic/native oxide strip" },
  { step: "thermal-oxidation", label: "2. Thermal Oxidation", desc: "Grow SiO2 gate dielectric" },
  { step: "deposit-poly", label: "3. Deposit Polysilicon", desc: "LPCVD gate electrode film" },
  { step: "deposit-nitride", label: "4. Deposit Si3N4", desc: "PECVD nitride passivation" },
  { step: "coat-photoresist", label: "5. Coat Photoresist", desc: "Spin-coat positive UV resist" },
  { step: "photolithography", label: "6. Photolithography", desc: "Expose & develop UV mask" },
  { step: "etch", label: "7. Etch Pattern", desc: "Transfer mask to underlying film" },
  { step: "doping", label: "8. Ion Implantation", desc: "Dope N+ or P+ junctions" },
  { step: "metallization", label: "9. Metallization", desc: "Sputter Al/Cu contacts" },
];

export function SiliconFoundryLab() {
  const [wafer, setWafer] = useState<WaferState>(() => createInitialWafer("p-type"));
  const [viewMode, setViewMode] = useState<"2d" | "2.5d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [activeAnimation, setActiveAnimation] = useState<FabStepType | null>(null);
  const [hiddenMaterials, setHiddenMaterials] = useState<WaferMaterial[]>([]);
  const [selectedLayer, setSelectedLayer] = useState<WaferLayer | null>(null);
  const [logs, setLogs] = useState<string[]>([
    "Wafer loaded: 300mm P-Type (100) silicon substrate ready.",
  ]);

  const [params, setParams] = useState<FabParams>(() => {
    const preset =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("preset")
        : null;
    if (preset === "ch-4") {
      return {
        temperatureC: 1050,
        durationMin: 40,
        maskPattern: "gate-center",
        maskAlignmentOffsetCols: 0,
        etchMode: "anisotropic",
        dopantType: "n",
        implantEnergyKev: 55,
      };
    }
    if (preset === "ch-8") {
      return {
        temperatureC: 1000,
        durationMin: 25,
        maskPattern: "gate-center",
        maskAlignmentOffsetCols: 0,
        etchMode: "anisotropic",
        dopantType: "n",
        implantEnergyKev: 80,
      };
    }
    return {
      temperatureC: 1000,
      durationMin: 25,
      maskPattern: "gate-center",
      maskAlignmentOffsetCols: 0,
      etchMode: "anisotropic",
      dopantType: "n",
      implantEnergyKev: 55,
    };
  });

  const handleRunStep = (step: FabStepType) => {
    const { nextState, logMessage } = applyFabStep(wafer, step, params);
    setWafer(nextState);
    setLogs((prev) => [logMessage, ...prev].slice(0, 12));
    setActiveAnimation(step);
    setTimeout(() => setActiveAnimation((cur) => (cur === step ? null : cur)), 2400);
  };

  const handleReset = () => {
    setWafer(createInitialWafer("p-type"));
    setSelectedLayer(null);
    setHiddenMaterials([]);
    setActiveAnimation(null);
    setLogs(["Wafer reset to bare P-Type (100) silicon substrate."]);
  };

  const toggleMaterialVisibility = (mat: WaferMaterial) => {
    setHiddenMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  const objectiveStatus = useMemo(() => {
    const hasClean = wafer.cleaned;
    const hasOx25 = wafer.oxideThicknessNm >= 25;
    const hasGate = wafer.hasGateStack;
    const hasEtchAfterLitho =
      wafer.stepHistory.includes("photolithography") &&
      wafer.stepHistory.includes("etch") &&
      hasGate;

    return {
      "obj-clean": hasClean,
      "obj-ox": hasOx25,
      "obj-poly": hasGate,
      "obj-etch": hasEtchAfterLitho,
      "obj-dope": wafer.hasSourceDrainDoping,
      "obj-metal": wafer.hasMetallization,
    };
  }, [wafer]);

  const presentMaterials = Array.from(new Set(wafer.layers.map((l) => l.material)));

  return (
    <div className="space-y-4">
      <LabUtilityBar
        labCode="LAB-01"
        labTitle="Silicon Foundry"
        debugChallenge={{
          title: "Un-Cleaned Contaminated Wafer Before Gate Oxidation",
          symptom: "Organic & metallic surface contamination blocks clean SiO2 growth.",
          hint: "Run Step 1 (Wafer Clean) first, then grow Thermal Oxidation (Step 2).",
          fixCriteria: "Clean the wafer and grow an SiO2 dielectric layer.",
          isFixed: wafer.cleaned && wafer.layers.some((l) => l.material === "sio2"),
          onLoadFault: () => {
            const dirty = createInitialWafer("p-type");
            setWafer({ ...dirty, cleaned: false });
            setLogs(["[FAULT INJECTED] Wafer uncleaned (surface particulates present). Clean before oxidation!"]);
          },
        }}
        artifacts={[
          {
            label: "Layer Stack (.csv)",
            filename: "wafer-layers.csv",
            mimeType: "text/csv;charset=utf-8",
            getContent: () =>
              [
                "LayerId,Material,Thickness_nm",
                ...wafer.layers.map((l) => `${l.id},${l.material},${l.thicknessNm.toFixed(1)}`),
              ].join("\n"),
          },
        ]}
        getReportMarkdown={() =>
          [
            `# LAB-01 Silicon Foundry Process Report`,
            `- **Substrate:** ${wafer.substrate} | **Cleaned:** ${wafer.cleaned ? "Yes" : "No"}`,
            `- **Oxide Thickness:** ${wafer.oxideThicknessNm.toFixed(1)} nm`,
            `- **Layers Present:** ${presentMaterials.join(", ")}`,
            `## Process Log`,
            ...logs.map((l) => `- ${l}`),
          ].join("\n")
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left: Fabrication Pipeline Controls */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-sky-600" />
              Cleanroom Process Steps
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-600 hover:text-sky-700 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Wafer
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-1.5">
            {FAB_STEPS.map((item) => (
              <button
                key={item.step}
                type="button"
                onClick={() => handleRunStep(item.step)}
                className={`w-full text-left px-3 py-2 rounded-lg border transition flex items-center justify-between gap-2 ${
                  activeAnimation === item.step
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-900"
                }`}
              >
                <span className="text-xs font-medium">{item.label}</span>
                <span
                  className={`text-[10px] ${
                    activeAnimation === item.step ? "text-sky-100" : "text-slate-500"
                  }`}
                >
                  {item.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Process Parameters */}
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <h3 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Equipment Parameters
          </h3>

          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between text-slate-700 mb-1">
                <span>Furnace Temp</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.temperatureC} °C</span>
              </div>
              <input
                type="range"
                min={700}
                max={1150}
                step={25}
                value={params.temperatureC}
                onChange={(e) => setParams({ ...params, temperatureC: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-700 mb-1">
                <span>Oxidation Duration</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.durationMin} min</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                step={5}
                value={params.durationMin}
                onChange={(e) => setParams({ ...params, durationMin: Number(e.target.value) })}
                className="w-full accent-sky-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-600 mb-1">Photomask</label>
                <select
                  value={params.maskPattern}
                  onChange={(e) =>
                    setParams({
                      ...params,
                      maskPattern: e.target.value as FabParams["maskPattern"],
                    })
                  }
                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-900"
                >
                  <option value="gate-center">gate-center</option>
                  <option value="source-drain">source-drain</option>
                  <option value="contact-vias">contact-vias</option>
                  <option value="full-open">full-open</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-600 mb-1">Etch Mode</label>
                <select
                  value={params.etchMode}
                  onChange={(e) =>
                    setParams({
                      ...params,
                      etchMode: e.target.value as FabParams["etchMode"],
                    })
                  }
                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-900"
                >
                  <option value="anisotropic">Anisotropic RIE</option>
                  <option value="isotropic">Isotropic Wet</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-600 mb-1">
                  Mask Offset ({params.maskAlignmentOffsetCols})
                </label>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={1}
                  value={params.maskAlignmentOffsetCols}
                  onChange={(e) =>
                    setParams({ ...params, maskAlignmentOffsetCols: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-600 mb-1">Dopant Type</label>
                <select
                  value={params.dopantType}
                  onChange={(e) =>
                    setParams({ ...params, dopantType: e.target.value as "n" | "p" })
                  }
                  className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-900"
                >
                  <option value="n">N+ (Phosphorus)</option>
                  <option value="p">P+ (Boron)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-700 mb-1">
                <span>Implant Energy</span>
                <span className="font-mono-tech text-sky-700 font-semibold">{params.implantEnergyKev} keV</span>
              </div>
              <input
                type="range"
                min={20}
                max={120}
                step={5}
                value={params.implantEnergyKev}
                onChange={(e) =>
                  setParams({ ...params, implantEnergyKev: Number(e.target.value) })
                }
                className="w-full accent-sky-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D / 2.5D / 2D Wafer Viewport & Telemetry */}
      <div className="xl:col-span-5 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {(["2d", "2.5d", "3d"] as const).map((m) => (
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
              labId="silicon-foundry"
              defaultName={`Wafer Stack (${wafer.layers.length} layers)`}
              summary={`Yield ${wafer.yieldScore}% · Oxide ${wafer.oxideThicknessNm}nm · Xj ${wafer.junctionDepthNm}nm`}
              payload={{ wafer, params }}
            />
          </div>

          {viewMode === "3d" && (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} />
              <SceneCanvas
                settings={sceneSettings}
                labId="silicon-foundry"
                heightClass="h-[340px]"
                milestoneActive={activeAnimation !== null}
              >
                <SiliconFoundryScene
                  wafer={wafer}
                  params={params}
                  activeAnimation={activeAnimation}
                  hiddenMaterials={hiddenMaterials}
                  selectedLayerId={selectedLayer?.id ?? null}
                  onSelectLayer={setSelectedLayer}
                  settings={sceneSettings}
                />
              </SceneCanvas>

              <div className="flex flex-wrap items-center gap-1.5">
                {presentMaterials.map((mat) => {
                  const hidden = hiddenMaterials.includes(mat);
                  const st = MATERIAL_STYLE[mat];
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => toggleMaterialVisibility(mat)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono-tech border flex items-center gap-1 ${
                        hidden
                          ? "bg-slate-100 border-slate-200 text-slate-400"
                          : "bg-white border-slate-300 text-slate-800"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: st.color }}
                      />
                      {st.short}
                      {hidden ? <EyeOff className="w-2.5 h-2.5" /> : <Eye className="w-2.5 h-2.5" />}
                    </button>
                  );
                })}
              </div>

              {selectedLayer && (
                <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-2 text-xs font-mono-tech text-sky-900 flex justify-between">
                  <span>Inspected: {selectedLayer.label}</span>
                  <span>{selectedLayer.thicknessNm} nm</span>
                </div>
              )}
            </>
          )}

          {viewMode !== "3d" && (
            <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 min-h-[300px] flex flex-col justify-end gap-1.5">
              {[...wafer.layers].reverse().map((layer) => {
                const style = MATERIAL_STYLE[layer.material];
                const heightPx =
                  viewMode === "2d"
                    ? 24
                    : Math.max(20, Math.min(54, Math.round(layer.thicknessNm / 8)));
                return (
                  <div key={layer.id} className="space-y-0.5">
                    <div className="flex justify-between text-[10px] font-mono-tech text-slate-600">
                      <span>{layer.label}</span>
                      <span>{layer.thicknessNm} nm</span>
                    </div>
                    <div
                      className="grid grid-cols-16 gap-0.5 rounded overflow-hidden"
                      style={{ height: `${heightPx}px` }}
                    >
                      {layer.patternMask.map((present, idx) => (
                        <div
                          key={idx}
                          className="h-full transition-all"
                          style={{
                            backgroundColor: present ? style.color : "transparent",
                            border: present
                              ? "1px solid rgba(15,23,42,0.12)"
                              : "1px dashed rgba(148,163,184,0.45)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Metrology Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-[10px] font-mono-tech text-slate-500">YIELD</div>
              <div className="text-base font-bold font-mono-tech text-emerald-700">
                {wafer.yieldScore}%
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-[10px] font-mono-tech text-slate-500">OXIDE t_ox</div>
              <div className="text-base font-bold font-mono-tech text-sky-700">
                {wafer.oxideThicknessNm} nm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-[10px] font-mono-tech text-slate-500">JUNCTION Xj</div>
              <div className="text-base font-bold font-mono-tech text-amber-700">
                {wafer.junctionDepthNm} nm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-[10px] font-mono-tech text-slate-500">SHEET Rs</div>
              <div className="text-base font-bold font-mono-tech text-slate-800">
                {wafer.sheetResistanceOhmSq} Ω/□
              </div>
            </div>
          </div>
        </div>

        {/* Cleanroom Process Log */}
        <div className="vf-panel rounded-xl p-4 space-y-2">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Fab Telemetry Log
          </div>
          <div className="max-h-32 overflow-y-auto space-y-1 text-xs font-mono-tech">
            {logs.map((line, i) => (
              <div key={i} className="text-slate-700 border-l-2 border-sky-500 pl-2">
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="silicon-foundry" objectiveStatus={objectiveStatus} />
      </div>
    </div>
    </div>
  );
}
