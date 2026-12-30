"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Database, RefreshCw, ZapOff } from "lucide-react";
import {
  computeMemoryMetrics,
  createMemoryArray,
  MemoryCell,
  MemoryType,
} from "@/lib/simulators/memoryArchitecture";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const MemoryArchitectureScene = dynamic(
  () =>
    import("@/scenes/memory/MemoryArchitectureScene").then(
      (m) => m.MemoryArchitectureScene
    ),
  { ssr: false }
);

export function MemoryArchitectureLab() {
  const [memType, setMemType] = useState<MemoryType>("SRAM_6T");
  const [vdd, setVdd] = useState(1.1);
  const [cells, setCells] = useState<MemoryCell[]>(() => createMemoryArray(4, 4));
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number }>({
    row: 0,
    col: 0,
  });
  const [didRefreshDram, setDidRefreshDram] = useState(false);
  const [lastOpLog, setLastOpLog] = useState("6T SRAM array initialized.");
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);

  const metrics = useMemo(() => computeMemoryMetrics(memType, vdd, cells), [memType, vdd, cells]);

  const toggleCellWrite = (row: number, col: number) => {
    setSelectedCell({ row, col });
    setCells((prev) =>
      prev.map((c) => {
        if (c.row === row && c.col === col) {
          const nextVal: 0 | 1 = c.value === 1 ? 0 : 1;
          return {
            ...c,
            value: nextVal,
            chargePct: nextVal === 1 ? 100 : 0,
            lastAccessed: true,
          };
        }
        return { ...c, lastAccessed: false };
      })
    );
    setLastOpLog(`WRITE @ WL[${row}], BL[${col}] completed in ${metrics.accessLatencyNs} ns.`);
  };

  const simulateLeakage = () => {
    setCells((prev) =>
      prev.map((c) =>
        c.value === 1
          ? { ...c, chargePct: Math.max(25, c.chargePct - (memType === "DRAM_1T1C" ? 35 : 2)) }
          : c
      )
    );
    setLastOpLog(
      memType === "DRAM_1T1C"
        ? "DRAM capacitor leakage simulated (-35% charge on stored 1s)."
        : "SRAM cross-coupled inverters hold static state."
    );
  };

  const refreshArray = () => {
    setCells((prev) =>
      prev.map((c) => (c.value === 1 ? { ...c, chargePct: 100 } : { ...c, chargePct: 0 }))
    );
    if (memType === "DRAM_1T1C") setDidRefreshDram(true);
    setLastOpLog("Sense amplifiers restored full charge across all rows.");
  };

  const objectiveStatus = useMemo(
    () => ({
      "obj-dram": memType === "DRAM_1T1C" && didRefreshDram,
    }),
    [memType, didRefreshDram]
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left Controls */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3 text-xs">
          <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
            <Database className="w-4 h-4 text-sky-600" />
            Memory Cell Architecture
          </h2>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["SRAM_6T", "6T SRAM"],
                ["DRAM_1T1C", "1T1C DRAM"],
              ] as [MemoryType, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setMemType(t)}
                className={`py-2 rounded-lg font-mono-tech border ${
                  memType === t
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
              <span>Supply Voltage V_DD</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{vdd.toFixed(2)} V</span>
            </div>
            <input
              type="range"
              min={0.7}
              max={1.5}
              step={0.05}
              value={vdd}
              onChange={(e) => setVdd(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={simulateLeakage}
              className="flex-1 py-2 px-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 flex items-center justify-center gap-1.5 hover:bg-amber-100"
            >
              <ZapOff className="w-3.5 h-3.5" />
              Simulate Leakage
            </button>
            <button
              type="button"
              onClick={refreshArray}
              className="flex-1 py-2 px-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-center gap-1.5 hover:bg-emerald-100"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Array
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">ACCESS LATENCY</div>
              <div className="text-sm font-bold font-mono-tech text-sky-700">
                {metrics.accessLatencyNs} ns
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">CELL AREA</div>
              <div className="text-sm font-bold font-mono-tech text-slate-800">
                {metrics.cellAreaF2} F²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">SENSE MARGIN</div>
              <div className="text-sm font-bold font-mono-tech text-emerald-700">
                {metrics.senseMarginMv} mV
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">REFRESH</div>
              <div className="text-sm font-bold font-mono-tech text-amber-700">
                {metrics.refreshRequired ? "REQUIRED" : "NONE"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center: 3D / 2D Addressable 4x4 Array */}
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
              labId="memory-architecture"
              defaultName={`${memType} Array`}
              summary={`Latency ${metrics.accessLatencyNs}ns · Margin ${metrics.senseMarginMv}mV`}
              payload={{ memType, vdd, metrics }}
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
              <SceneCanvas settings={sceneSettings} labId="memory-architecture" heightClass="h-[290px]">
                <MemoryArchitectureScene
                  memType={memType}
                  cells={cells}
                  selectedCell={selectedCell}
                  onToggleCell={toggleCellWrite}
                  settings={sceneSettings}
                />
              </SceneCanvas>
            </>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 bg-slate-100 border border-slate-200 rounded-xl p-4">
              {cells.map((cell) => {
                const isSelected =
                  selectedCell.row === cell.row && selectedCell.col === cell.col;
                return (
                  <button
                    key={`${cell.row}-${cell.col}`}
                    type="button"
                    onClick={() => toggleCellWrite(cell.row, cell.col)}
                    className={`rounded-xl p-3 border text-center transition ${
                      isSelected
                        ? "border-sky-500 bg-sky-50"
                        : cell.value === 1
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    <div className="text-[10px] font-mono-tech text-slate-500">
                      WL{cell.row}·BL{cell.col}
                    </div>
                    <div className="text-xl font-bold font-mono-tech text-slate-900 mt-0.5">
                      {cell.value}
                    </div>
                    <div className="w-full h-1 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                      <div
                        className="h-full bg-sky-600 transition-all"
                        style={{ width: `${cell.chargePct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-2 text-xs font-mono-tech text-sky-900">
            {lastOpLog} (Click any cell to flip/write)
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="memory-architecture" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
