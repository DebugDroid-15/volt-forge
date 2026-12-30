"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Cpu, Plus, Trash2 } from "lucide-react";
import {
  CHIP_BLOCK_CATALOG,
  ChipBlockType,
  evaluateChipArchitecture,
  PlacedChipBlock,
} from "@/lib/simulators/chipArchitect";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const ChipArchitectScene = dynamic(
  () => import("@/scenes/chip/ChipArchitectScene").then((m) => m.ChipArchitectScene),
  { ssr: false }
);

export function ChipArchitectLab() {
  const [blocks, setBlocks] = useState<PlacedChipBlock[]>([
    { id: "b1", type: "CPU_CORE", label: "RISC-V Core", x: 0, y: 0 },
    { id: "b2", type: "L2_CACHE", label: "L2 Cache", x: 1, y: 0 },
    { id: "b3", type: "PLL_CLK", label: "PLL & PMU", x: 0, y: 1 },
  ]);
  const [clockGhz, setClockGhz] = useState(1.8);
  const [nodeNm, setNodeNm] = useState<28 | 14 | 7 | 5>(7);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [selectedBlock, setSelectedBlock] = useState<PlacedChipBlock | null>(null);

  const evalRes = useMemo(
    () => evaluateChipArchitecture(blocks, clockGhz, nodeNm),
    [blocks, clockGhz, nodeNm]
  );

  const addBlock = (type: ChipBlockType) => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        if (!blocks.some((b) => b.x === x && b.y === y)) {
          setBlocks((prev) => [
            ...prev,
            {
              id: `blk-${x}-${y}-${prev.length}`,
              type,
              label: CHIP_BLOCK_CATALOG[type].label,
              x,
              y,
            },
          ]);
          return;
        }
      }
    }
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    if (selectedBlock?.id === id) setSelectedBlock(null);
  };

  const objectiveStatus = useMemo(
    () => ({
      "obj-soc":
        evalRes.architectureScore >= 85 &&
        evalRes.hasCompute &&
        evalRes.hasMemory &&
        evalRes.hasIoOrCtrl,
    }),
    [evalRes]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left: IP Block Catalog */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-sky-600" />
            SoC IP Block Catalog
          </h2>

          <div className="space-y-1.5">
            {(Object.keys(CHIP_BLOCK_CATALOG) as ChipBlockType[]).map((type) => {
              const spec = CHIP_BLOCK_CATALOG[type];
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => addBlock(type)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 flex items-center justify-between transition"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: spec.color }}
                    />
                    <span className="font-medium text-slate-900">{spec.label}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono-tech text-slate-500">
                    <span>{spec.areaMm2}mm²</span>
                    <Plus className="w-3.5 h-3.5 text-sky-600" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">Process Node</label>
              <select
                value={nodeNm}
                onChange={(e) => setNodeNm(Number(e.target.value) as 28 | 14 | 7 | 5)}
                className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs text-slate-900"
              >
                <option value={28}>28 nm</option>
                <option value={14}>14 nm</option>
                <option value={7}>7 nm</option>
                <option value={5}>5 nm</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-600 mb-1">
                Clock ({clockGhz.toFixed(1)} GHz)
              </label>
              <input
                type="range"
                min={0.8}
                max={3.6}
                step={0.2}
                value={clockGhz}
                onChange={(e) => setClockGhz(Number(e.target.value))}
                className="w-full accent-sky-600 mt-2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D Package / 2D Die Floorplan + PPA */}
      <div className="xl:col-span-5 space-y-4">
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
              labId="chip-architect"
              defaultName={`SoC ${nodeNm}nm (${blocks.length} blocks)`}
              summary={`${evalRes.totalAreaMm2}mm², ${evalRes.totalPowerMw}mW, ${evalRes.peakGops} GOPS`}
              payload={{ blocks, clockGhz, nodeNm, evalRes }}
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
              <SceneCanvas
                settings={sceneSettings}
                labId="chip-architect"
                heightClass="h-[280px]"
                milestoneActive={evalRes.architectureScore >= 85}
              >
                <ChipArchitectScene
                  blocks={blocks}
                  nodeNm={nodeNm}
                  selectedBlockId={selectedBlock?.id ?? null}
                  onSelectBlock={setSelectedBlock}
                  settings={sceneSettings}
                />
              </SceneCanvas>
              {selectedBlock && (
                <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-mono-tech text-sky-900 flex items-center justify-between">
                  <span>
                    Selected: {selectedBlock.label} ({CHIP_BLOCK_CATALOG[selectedBlock.type].areaMm2}mm²)
                  </span>
                  <button
                    type="button"
                    onClick={() => removeBlock(selectedBlock.id)}
                    className="text-rose-600 hover:text-rose-700 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-4 gap-2 bg-slate-100 border border-slate-200 rounded-xl p-3 min-h-[250px]">
              {Array.from({ length: 16 }).map((_, idx) => {
                const x = idx % 4;
                const y = Math.floor(idx / 4);
                const blk = blocks.find((b) => b.x === x && b.y === y);
                if (!blk) {
                  return (
                    <div
                      key={idx}
                      className="rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-[10px] font-mono-tech text-slate-400"
                    >
                      EMPTY
                    </div>
                  );
                }
                const spec = CHIP_BLOCK_CATALOG[blk.type];
                return (
                  <div
                    key={blk.id}
                    style={{ borderColor: spec.color, backgroundColor: `${spec.color}18` }}
                    className="rounded-lg border p-2 flex flex-col justify-between relative group"
                  >
                    <button
                      type="button"
                      onClick={() => removeBlock(blk.id)}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-rose-600"
                      title="Remove block"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    <div className="text-[10px] font-mono-tech text-slate-900 font-semibold leading-tight">
                      {blk.label}
                    </div>
                    <div className="text-[9px] font-mono-tech text-slate-600">
                      {spec.throughputGops > 0 ? `${spec.throughputGops} GOPS` : "INFRA"}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PPA Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">DIE AREA</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">
                {evalRes.totalAreaMm2} mm²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">POWER</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">
                {evalRes.totalPowerMw} mW
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">THROUGHPUT</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">
                {evalRes.peakGops} GOPS
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">ARCH SCORE</div>
              <div className="text-sm font-bold font-mono-tech text-slate-900">
                {evalRes.architectureScore}/100
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="chip-architect" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
