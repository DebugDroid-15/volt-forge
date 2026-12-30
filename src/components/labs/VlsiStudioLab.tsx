"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AlertTriangle, CheckCircle2, Code2 } from "lucide-react";
import { synthesizeVerilog, VERILOG_PRESETS } from "@/lib/simulators/vlsiStudio";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";
import { LabUtilityBar } from "@/components/labs/LabUtilityBar";

const VlsiStudioScene = dynamic(
  () => import("@/scenes/vlsi/VlsiStudioScene").then((m) => m.VlsiStudioScene),
  { ssr: false }
);

export function VlsiStudioLab() {
  const [code, setCode] = useState(VERILOG_PRESETS.alu_4bit.code);
  const [targetClockMhz, setTargetClockMhz] = useState(250);
  const [utilizationPct, setUtilizationPct] = useState(70);
  const [techNodeNm, setTechNodeNm] = useState<180 | 65 | 28 | 7>(28);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [isolatedLayer, setIsolatedLayer] = useState<"ALL" | "CELLS" | "M1" | "M2" | "M3">("ALL");

  const metrics = useMemo(
    () => synthesizeVerilog(code, targetClockMhz, utilizationPct, techNodeNm),
    [code, targetClockMhz, utilizationPct, techNodeNm]
  );

  const objectiveStatus = useMemo(
    () => ({
      "obj-vlsi-node": (techNodeNm === 28 || techNodeNm === 7) && metrics.warnings.length === 0,
    }),
    [techNodeNm, metrics.warnings.length]
  );

  return (
    <div className="space-y-4">
      <LabUtilityBar
        labCode="LAB-04"
        labTitle="VLSI Design Studio"
        debugChallenge={{
          title: "Setup-Time Violation at Legacy 180 nm Node",
          symptom: "Static timing analysis reports negative slack warnings at 500 MHz.",
          hint: "Migrate to 28 nm or 7 nm process node or lower the target clock frequency.",
          fixCriteria: "Clear all timing & utilization warnings on 28 nm or 7 nm.",
          isFixed: (techNodeNm === 28 || techNodeNm === 7) && metrics.warnings.length === 0,
          onLoadFault: () => {
            setTechNodeNm(180);
            setTargetClockMhz(500);
            setUtilizationPct(92);
          },
        }}
        artifacts={[
          {
            label: "Verilog RTL (.v)",
            filename: "design_rtl.v",
            mimeType: "text/plain;charset=utf-8",
            getContent: () => code,
          },
        ]}
        getReportMarkdown={() =>
          [
            `# LAB-04 VLSI Design Studio Report`,
            `- **Technology Node:** ${techNodeNm} nm`,
            `- **Target Clock:** ${targetClockMhz} MHz | **Utilization:** ${utilizationPct}%`,
            `- **Estimated Gates:** ${metrics.gateCount} | **F_max:** ${metrics.maxClockMhz.toFixed(1)} MHz | **Warnings:** ${metrics.warnings.length}`,
          ].join("\n")
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left: Verilog Editor & Constraints */}
      <div className="xl:col-span-5 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-sky-600" />
              Verilog RTL Editor
            </h2>
            <div className="flex gap-1.5">
              {Object.entries(VERILOG_PRESETS).map(([key, p]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCode(p.code)}
                  className="px-2 py-1 rounded bg-slate-100 hover:bg-sky-50 border border-slate-300 text-[10px] font-mono-tech text-slate-800"
                >
                  {p.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={12}
            spellCheck={false}
            className="w-full rounded-xl bg-slate-50 border border-slate-300 p-3 text-xs font-mono-tech text-slate-900 focus:outline-none focus:border-sky-500"
          />

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">Process Node</label>
              <select
                value={techNodeNm}
                onChange={(e) => setTechNodeNm(Number(e.target.value) as 180 | 65 | 28 | 7)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-900"
              >
                <option value={180}>180 nm</option>
                <option value={65}>65 nm</option>
                <option value={28}>28 nm</option>
                <option value={7}>7 nm</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Target ({targetClockMhz} MHz)
              </label>
              <input
                type="range"
                min={50}
                max={1200}
                step={25}
                value={targetClockMhz}
                onChange={(e) => setTargetClockMhz(Number(e.target.value))}
                className="w-full accent-sky-600 mt-2"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Density ({utilizationPct}%)
              </label>
              <input
                type="range"
                min={40}
                max={90}
                step={5}
                value={utilizationPct}
                onChange={(e) => setUtilizationPct(Number(e.target.value))}
                className="w-full accent-sky-600 mt-2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D Die & 2D Floorplan */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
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
              labId="vlsi-studio"
              defaultName={`VLSI ${metrics.moduleName} @ ${techNodeNm}nm`}
              summary={`${metrics.gateCount} gates, Fmax ${metrics.maxClockMhz} MHz`}
              payload={{ techNodeNm, targetClockMhz, metrics }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls
                settings={sceneSettings}
                onChange={setSceneSettings}
                showSection={false}
                showPause={false}
              />
              <div className="flex gap-1 flex-wrap">
                {(["ALL", "CELLS", "M1", "M2", "M3"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setIsolatedLayer(l)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono-tech border ${
                      isolatedLayer === l
                        ? "bg-sky-600 border-sky-600 text-white"
                        : "bg-white border-slate-300 text-slate-700"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <SceneCanvas
                settings={sceneSettings}
                labId="vlsi-studio"
                heightClass="h-[250px]"
                milestoneActive={metrics.warnings.length === 0}
              >
                <VlsiStudioScene
                  metrics={metrics}
                  techNodeNm={techNodeNm}
                  isolatedLayer={isolatedLayer}
                  settings={sceneSettings}
                />
              </SceneCanvas>
            </>
          ) : (
            <div className="relative h-56 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden">
              {metrics.floorplanBlocks.map((b) => (
                <div
                  key={b.id}
                  style={{
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                    width: `${b.w}%`,
                    height: `${b.h}%`,
                    borderColor: b.color,
                    backgroundColor: `${b.color}20`,
                  }}
                  className="absolute border rounded flex items-center justify-center text-[10px] font-mono-tech text-slate-900 font-semibold"
                >
                  {b.label}
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">GATES / FFs</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">
                {metrics.gateCount} / {metrics.flipFlopCount}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">MAX CLOCK F_max</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">
                {metrics.maxClockMhz} MHz
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">AREA</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">
                {metrics.cellAreaUm2} µm²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">DYNAMIC POWER</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">
                {metrics.dynamicPowerMw} mW
              </div>
            </div>
          </div>

          {metrics.warnings.length === 0 ? (
            <div className="rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-2 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              Timing closure clean! Critical path: {metrics.criticalPathNs} ns.
            </div>
          ) : (
            <div className="rounded-lg bg-amber-50 border border-amber-300 px-3 py-2 text-xs text-amber-900 space-y-1">
              {metrics.warnings.map((w, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
                  <span>{w}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="vlsi-studio" objectiveStatus={objectiveStatus} />
      </div>
    </div>
    </div>
  );
}
