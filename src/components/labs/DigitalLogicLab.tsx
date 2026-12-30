"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import * as PIXI from "pixi.js";
import { Plus, RotateCcw, Table2, Trash2 } from "lucide-react";
import {
  evaluateCircuit,
  generateTruthTable,
  getGatePortCounts,
  getPresetCircuit,
} from "@/lib/simulators/digitalLogic";
import { GateType, LogicNode, LogicWire } from "@/types/simulations";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";

const DigitalLogicScene = dynamic(
  () => import("@/scenes/digital-logic/DigitalLogicScene").then((m) => m.DigitalLogicScene),
  { ssr: false }
);

const PALETTE: GateType[] = ["INPUT", "AND", "OR", "NOT", "NAND", "NOR", "XOR", "MUX2", "OUTPUT"];

export function DigitalLogicLab() {
  const initial = useMemo(() => getPresetCircuit("xor-gate"), []);
  const [nodes, setNodes] = useState<LogicNode[]>(initial.nodes);
  const [wires, setWires] = useState<LogicWire[]>(initial.wires);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [selectedWireStart, setSelectedWireStart] = useState<{
    nodeId: string;
    port: number;
  } | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const pixiHostRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);

  const evalResult = useMemo(() => evaluateCircuit(nodes, wires), [nodes, wires]);
  const truthTable = useMemo(() => generateTruthTable(nodes, wires), [nodes, wires]);

  useEffect(() => {
    if (viewMode !== "2d") return;
    const host = pixiHostRef.current;
    if (!host) return;
    let destroyed = false;
    const app = new PIXI.Application();

    app
      .init({
        width: host.clientWidth || 640,
        height: 360,
        backgroundColor: 0xf8fafc,
        antialias: true,
      })
      .then(() => {
        if (destroyed || !pixiHostRef.current) {
          app.destroy(true);
          return;
        }
        pixiHostRef.current.innerHTML = "";
        pixiHostRef.current.appendChild(app.canvas);

        const g = new PIXI.Graphics();
        for (let x = 0; x < app.screen.width; x += 24) {
          g.moveTo(x, 0).lineTo(x, app.screen.height);
        }
        for (let y = 0; y < app.screen.height; y += 24) {
          g.moveTo(0, y).lineTo(app.screen.width, y);
        }
        g.stroke({ width: 1, color: 0xcbd5e1, alpha: 0.7 });
        app.stage.addChild(g);
      })
      .catch(() => {});

    return () => {
      destroyed = true;
      try {
        app.destroy(true);
      } catch {}
    };
  }, [viewMode]);

  const addNode = (type: GateType) => {
    const id = `${type.toLowerCase()}-${nextIdRef.current++}`;
    const counts = getGatePortCounts(type);
    const newNode: LogicNode = {
      id,
      type,
      label: type === "INPUT" ? `IN${nodes.filter((n) => n.type === "INPUT").length + 1}` : type,
      x: 160 + ((nodes.length * 37) % 240),
      y: 70 + ((nodes.length * 43) % 200),
      inputs: Array(counts.inputs).fill(false),
      outputs: Array(counts.outputs).fill(false),
      state: type === "INPUT" ? false : undefined,
    };
    setNodes((prev) => [...prev, newNode]);
  };

  const toggleInputNode = (nodeId: string) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === nodeId && n.type === "INPUT" ? { ...n, state: !n.state } : n))
    );
  };

  const deleteSelectedNode = () => {
    if (!selectedNodeId) return;
    setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId));
    setWires((prev) =>
      prev.filter((w) => w.fromNodeId !== selectedNodeId && w.toNodeId !== selectedNodeId)
    );
    setSelectedNodeId(null);
  };

  const handleLoadPreset = (preset: "xor-gate" | "half-adder" | "mux-2to1") => {
    const p = getPresetCircuit(preset);
    setNodes(p.nodes);
    setWires(p.wires);
    setSelectedWireStart(null);
    setSelectedNodeId(null);
  };

  const handleDragNode = (nodeId: string, dx: number, dy: number) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              x: Math.max(16, Math.min(520, n.x + dx)),
              y: Math.max(16, Math.min(300, n.y + dy)),
            }
          : n
      )
    );
  };

  const connectToInputPort = (toNodeId: string, toPort: number) => {
    if (!selectedWireStart || selectedWireStart.nodeId === toNodeId) return;
    setWires((prev) => [
      ...prev.filter((w) => !(w.toNodeId === toNodeId && w.toPort === toPort)),
      {
        id: `w-${nextIdRef.current++}`,
        fromNodeId: selectedWireStart.nodeId,
        fromPort: selectedWireStart.port,
        toNodeId,
        toPort,
      },
    ]);
    setSelectedWireStart(null);
  };

  const objectiveStatus = useMemo(() => {
    const hasNand = nodes.some((n) => n.type === "NAND");
    const inputs = nodes.filter((n) => n.type === "INPUT");
    const outputs = nodes.filter((n) => n.type === "OUTPUT");
    const allInputsHigh = inputs.length >= 2 && inputs.every((n) => Boolean(n.state));
    const anyOutputLow = outputs.some((o) => evalResult.nodeOutputs[o.id]?.[0] === false);

    const hasXor = nodes.some((n) => n.type === "XOR");
    const hasAnd = nodes.some((n) => n.type === "AND");
    const outSum = outputs.find((o) => o.label.toUpperCase().includes("SUM")) ?? outputs[0];
    const outCarry = outputs.find((o) => o.label.toUpperCase().includes("CARRY")) ?? outputs[1];
    const ha11 =
      allInputsHigh &&
      outputs.length >= 2 &&
      evalResult.nodeOutputs[outSum?.id]?.[0] === false &&
      evalResult.nodeOutputs[outCarry?.id]?.[0] === true;

    const hasMux = nodes.some((n) => n.type === "MUX2");
    const selNode = nodes.find((n) => n.label.toUpperCase().includes("SEL"));
    const d0Node = nodes.find((n) => n.label.toUpperCase() === "D0");
    const d1Node = nodes.find((n) => n.label.toUpperCase() === "D1");
    const muxOk =
      hasMux &&
      Boolean(selNode?.state) &&
      !d0Node?.state &&
      Boolean(d1Node?.state) &&
      outputs.some((o) => evalResult.nodeOutputs[o.id]?.[0] === true);

    return {
      "obj-nand": hasNand && outputs.length >= 1,
      "obj-nand-11": hasNand && allInputsHigh && anyOutputLow,
      "obj-ha-struct": hasXor && hasAnd && outputs.length >= 2,
      "obj-ha-11": hasXor && hasAnd && ha11,
      "obj-mux": hasMux && outputs.length >= 1,
      "obj-mux-sel": muxOk,
    };
  }, [nodes, evalResult]);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left: Gate Palette & Truth Table */}
      <div className="xl:col-span-3 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Circuit Presets
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => handleLoadPreset("xor-gate")}
              className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs text-left text-slate-800"
            >
              Reset NAND Gate
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset("half-adder")}
              className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs text-left text-slate-800"
            >
              Load Half Adder (XOR + AND)
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset("mux-2to1")}
              className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs text-left text-slate-800"
            >
              Load 2:1 Multiplexer
            </button>
          </div>

          <div className="pt-2 border-t border-slate-200">
            <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold mb-2">
              Add Gate Block
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {PALETTE.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => addNode(g)}
                  className="px-2 py-1.5 rounded bg-slate-50 hover:bg-sky-50 border border-slate-200 text-[11px] font-mono-tech text-slate-800 flex items-center justify-center gap-1"
                >
                  <Plus className="w-3 h-3 text-sky-600" />
                  {g}
                </button>
              ))}
            </div>
          </div>

          {selectedNodeId && (
            <button
              type="button"
              onClick={deleteSelectedNode}
              className="w-full py-1.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-700 text-xs flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove Selected Node
            </button>
          )}
        </div>

        {/* Truth Table */}
        <div className="vf-panel rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            <Table2 className="w-3.5 h-3.5 text-sky-600" />
            Live Truth Table
          </div>
          {truthTable.headers.length === 0 ? (
            <div className="text-[11px] text-slate-500">
              Add 1–4 INPUTs and at least 1 OUTPUT to compute truth table.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] font-mono-tech text-center border-collapse">
                <thead>
                  <tr className="border-b border-slate-300 text-sky-800">
                    {truthTable.headers.map((h, i) => (
                      <th key={i} className="py-1 px-1.5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {truthTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-slate-200">
                      {row.map((val, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-1 px-1.5 ${val ? "text-emerald-700 font-bold" : "text-slate-500"}`}
                        >
                          {val ? "1" : "0"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Center: 3D Spatial / 2D PixiJS Circuit */}
      <div className="xl:col-span-6 space-y-4">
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
                  {m} {m === "2d" ? "(PixiJS Editor)" : "(Spatial 3D)"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleLoadPreset("xor-gate")}
                className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-600 hover:text-sky-700"
                title="Reset circuit"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <SaveExperimentButton
                labId="digital-logic"
                defaultName={`Logic Circuit (${nodes.length} nodes)`}
                summary={`${nodes.length} gates, ${wires.length} wires`}
                payload={{ nodes, wires }}
              />
            </div>
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls
                settings={sceneSettings}
                onChange={setSceneSettings}
                showSection={false}
              />
              <SceneCanvas
                settings={sceneSettings}
                labId="digital-logic"
                heightClass="h-[360px]"
              >
                <DigitalLogicScene
                  nodes={nodes}
                  wires={wires}
                  evalResult={evalResult}
                  onToggleInput={toggleInputNode}
                  settings={sceneSettings}
                />
              </SceneCanvas>
              <div className="text-[11px] text-slate-600 flex flex-wrap justify-between gap-2">
                <span>Click any 3D INPUT module to toggle 0/1 · Switch to 2D to drag & wire gates.</span>
                <span className="font-mono-tech text-sky-700 font-semibold">
                  Prop Steps: {evalResult.propagationSteps}
                </span>
              </div>
            </>
          ) : (
            <div className="relative rounded-xl border border-slate-300 overflow-hidden h-[360px] bg-slate-50">
              <div ref={pixiHostRef} className="absolute inset-0 pointer-events-none" />

              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {wires.map((w) => {
                  const from = nodes.find((n) => n.id === w.fromNodeId);
                  const to = nodes.find((n) => n.id === w.toNodeId);
                  if (!from || !to) return null;
                  const active = Boolean(evalResult.nodeOutputs[from.id]?.[w.fromPort]);
                  const x1 = from.x + 96;
                  const y1 = from.y + 22 + w.fromPort * 14;
                  const x2 = to.x;
                  const y2 = to.y + 16 + w.toPort * 14;
                  const mx = (x1 + x2) / 2;
                  return (
                    <path
                      key={w.id}
                      d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={active ? "#0284c7" : "#94a3b8"}
                      strokeWidth={active ? 2.8 : 2}
                    />
                  );
                })}
              </svg>

              {nodes.map((node) => {
                const { inputs: inCount, outputs: outCount } = getGatePortCounts(node.type);
                const outVals = evalResult.nodeOutputs[node.id] ?? [];
                const isHigh = Boolean(outVals[0]);
                const isSelected = selectedNodeId === node.id;

                return (
                  <div
                    key={node.id}
                    style={{ left: node.x, top: node.y }}
                    onMouseDown={(e) => {
                      setSelectedNodeId(node.id);
                      let lastX = e.clientX;
                      let lastY = e.clientY;
                      const onMove = (ev: MouseEvent) => {
                        handleDragNode(node.id, ev.clientX - lastX, ev.clientY - lastY);
                        lastX = ev.clientX;
                        lastY = ev.clientY;
                      };
                      const onUp = () => {
                        window.removeEventListener("mousemove", onMove);
                        window.removeEventListener("mouseup", onUp);
                      };
                      window.addEventListener("mousemove", onMove);
                      window.addEventListener("mouseup", onUp);
                    }}
                    className={`absolute w-24 rounded-lg border px-2 py-2 select-none cursor-grab active:cursor-grabbing transition-colors shadow-sm ${
                      isSelected
                        ? "border-sky-600 bg-white"
                        : isHigh
                        ? "border-sky-400 bg-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    <div className="absolute -left-2 top-3 flex flex-col gap-2">
                      {Array.from({ length: inCount }).map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            connectToInputPort(node.id, idx);
                          }}
                          className="w-3 h-3 rounded-full bg-slate-200 border border-slate-500 hover:bg-sky-500"
                        />
                      ))}
                    </div>

                    <div className="text-center">
                      <div className="text-[10px] font-mono-tech text-slate-500">{node.type}</div>
                      <div className="text-xs font-bold text-slate-900 truncate">{node.label}</div>
                      {node.type === "INPUT" && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleInputNode(node.id);
                          }}
                          className={`mt-1 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold ${
                            node.state
                              ? "bg-sky-600 text-white"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {node.state ? "1 (HIGH)" : "0 (LOW)"}
                        </button>
                      )}
                      {node.type === "OUTPUT" && (
                        <div
                          className={`mt-1 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold ${
                            isHigh
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {isHigh ? "LED: 1" : "LED: 0"}
                        </div>
                      )}
                    </div>

                    <div className="absolute -right-2 top-3 flex flex-col gap-2">
                      {Array.from({ length: outCount }).map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWireStart({ nodeId: node.id, port: idx });
                          }}
                          className={`w-3 h-3 rounded-full border ${
                            selectedWireStart?.nodeId === node.id && selectedWireStart.port === idx
                              ? "bg-amber-400 border-slate-900"
                              : outVals[idx]
                              ? "bg-sky-500 border-sky-700"
                              : "bg-slate-200 border-slate-500 hover:bg-sky-500"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="digital-logic" objectiveStatus={objectiveStatus} />
      </div>
    </div>
  );
}
