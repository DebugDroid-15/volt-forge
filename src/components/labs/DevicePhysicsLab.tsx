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
import { Cpu } from "lucide-react";
import {
  evaluateMosfet,
  generateDiodeCurve,
  generateMosfetIVCurve,
} from "@/lib/simulators/devicePhysics";
import { MosfetParams } from "@/types/simulations";
import { MissionPanel } from "@/components/MissionPanel";
import { SaveExperimentButton } from "@/components/SaveExperimentButton";
import { DEFAULT_3D_SETTINGS, Scene3DSettings, SceneCanvas } from "@/components/3d/SceneCanvas";
import { InspectionControls } from "@/components/3d/InspectionControls";
import { LabUtilityBar } from "@/components/labs/LabUtilityBar";

const DevicePhysicsScene = dynamic(
  () => import("@/scenes/semiconductor/DevicePhysicsScene").then((m) => m.DevicePhysicsScene),
  { ssr: false }
);

function getPresetParam(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("preset");
}

export function DevicePhysicsLab() {
  const [deviceMode, setDeviceMode] = useState<"MOSFET" | "DIODE">(() => {
    const preset = getPresetParam();
    return preset === "ch-6" || preset === "ch-7" ? "DIODE" : "MOSFET";
  });
  const [viewMode, setViewMode] = useState<"2.5d" | "3d">("3d");
  const [sceneSettings, setSceneSettings] = useState<Scene3DSettings>(DEFAULT_3D_SETTINGS);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const [mosfet, setMosfet] = useState<MosfetParams>(() => {
    const preset = getPresetParam();
    if (preset === "ch-9") {
      return {
        type: "PMOS",
        vgs: -2.5,
        vds: -2.5,
        vthBase: 0.7,
        oxideThicknessNm: 8,
        widthUm: 10,
        lengthUm: 0.5,
        temperatureK: 300,
      };
    }
    if (preset === "ch-10" || preset === "ch-11") {
      return {
        type: "NMOS",
        vgs: 2.8,
        vds: 3.0,
        vthBase: 0.7,
        oxideThicknessNm: 8,
        widthUm: 10,
        lengthUm: 0.5,
        temperatureK: 300,
      };
    }
    return {
      type: "NMOS",
      vgs: 2.5,
      vds: 2.5,
      vthBase: 0.7,
      oxideThicknessNm: 8,
      widthUm: 10,
      lengthUm: 0.5,
      temperatureK: 300,
    };
  });

  const [diodeVoltage, setDiodeVoltage] = useState(0.7);
  const [diodeIdeality, setDiodeIdeality] = useState(1.2);
  const [diodeRs, setDiodeRs] = useState(50);
  const [pvtCorner, setPvtCorner] = useState<"TT" | "FF" | "SS">("TT");

  const applyPvtCorner = (corner: "TT" | "FF" | "SS") => {
    setPvtCorner(corner);
    setMosfet((m) => ({
      ...m,
      vthBase: corner === "FF" ? 0.55 : corner === "SS" ? 0.85 : 0.7,
      temperatureK: corner === "FF" ? 275 : corner === "SS" ? 375 : 300,
    }));
  };

  const result = useMemo(() => evaluateMosfet(mosfet), [mosfet]);
  const ivCurve = useMemo(() => generateMosfetIVCurve(mosfet), [mosfet]);
  const diodeCurve = useMemo(
    () => generateDiodeCurve(diodeIdeality, mosfet.temperatureK, diodeRs),
    [diodeIdeality, mosfet.temperatureK, diodeRs]
  );

  const objectiveStatus = useMemo(
    () => ({
      "obj-sat": mosfet.type === "NMOS" && result.region === "SATURATION",
      "obj-id": mosfet.type === "NMOS" && result.idMa >= 2.0,
      "obj-lin":
        mosfet.type === "NMOS" && result.region === "LINEAR" && mosfet.vds >= 0.3,
      "obj-pmos": mosfet.type === "PMOS" && mosfet.oxideThicknessNm <= 6,
      "obj-pmos-sat":
        mosfet.type === "PMOS" && result.region === "SATURATION" && mosfet.vgs < 0,
    }),
    [mosfet, result]
  );

  return (
    <div className="space-y-4">
      <LabUtilityBar
        labCode="LAB-02"
        labTitle="Semiconductor Device Lab"
        debugChallenge={{
          title: "Subthreshold Cut-Off & Thick-Oxide Starvation",
          symptom: "MOSFET output drive is stuck near 0 mA despite V_DS = 2.5 V.",
          hint: "Check V_GS relative to V_th and thin the gate oxide (≤ 8 nm) to boost transconductance.",
          fixCriteria: "Bias NMOS into SATURATION with I_D ≥ 1.5 mA.",
          isFixed: mosfet.type === "NMOS" && result.region === "SATURATION" && result.idMa >= 1.5,
          onLoadFault: () => {
            setDeviceMode("MOSFET");
            setMosfet({
              type: "NMOS",
              vgs: 0.3,
              vds: 2.5,
              vthBase: 1.1,
              oxideThicknessNm: 22,
              widthUm: 10,
              lengthUm: 0.5,
              temperatureK: 300,
            });
          },
        }}
        artifacts={[
          {
            label: "I-V Sweep (.csv)",
            filename: "mosfet-iv-curve.csv",
            mimeType: "text/csv;charset=utf-8",
            getContent: () =>
              [
                `V_DS (V),I_D@${ivCurve.vgsLevels[0]}V (mA),I_D@${ivCurve.vgsLevels[1]}V (mA),I_D@${ivCurve.vgsLevels[2]}V (mA)`,
                ...ivCurve.points.map((pt) => `${pt.vds},${pt.idVgs1},${pt.idVgs2},${pt.idVgs3}`),
              ].join("\n"),
          },
        ]}
        getReportMarkdown={() =>
          [
            `# LAB-02 Semiconductor Device Lab Report`,
            `- **Mode:** ${deviceMode} (${mosfet.type})`,
            `- **PVT Corner:** ${pvtCorner} (T = ${mosfet.temperatureK} K, V_th0 = ${mosfet.vthBase} V)`,
            `- **Bias:** V_GS = ${mosfet.vgs} V, V_DS = ${mosfet.vds} V`,
            `- **Region:** ${result.region}`,
            `- **Drain Current I_D:** ${result.idMa.toFixed(3)} mA`,
          ].join("\n")
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Left Controls */}
      <div className="xl:col-span-4 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono-tech text-slate-600">PVT CORNER:</span>
            <div className="flex gap-1">
              {(["FF", "TT", "SS"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => applyPvtCorner(c)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono-tech border font-semibold ${
                    pvtCorner === c
                      ? "bg-sky-600 border-sky-600 text-white"
                      : "bg-slate-50 border-slate-300 text-slate-700 hover:border-sky-400"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-sky-600" />
              Device Bias & Geometry
            </h2>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setDeviceMode("MOSFET")}
                className={`px-2 py-1 rounded text-[11px] font-mono-tech border ${
                  deviceMode === "MOSFET"
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                MOSFET
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode("DIODE")}
                className={`px-2 py-1 rounded text-[11px] font-mono-tech border ${
                  deviceMode === "DIODE"
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-slate-50 border-slate-300 text-slate-700"
                }`}
              >
                PN Diode
              </button>
            </div>
          </div>

          {deviceMode === "MOSFET" ? (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                {(["NMOS", "PMOS"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      setMosfet((m) => ({
                        ...m,
                        type: t,
                        vgs: t === "NMOS" ? Math.abs(m.vgs) : -Math.abs(m.vgs || 2.5),
                      }))
                    }
                    className={`py-1.5 rounded-lg font-mono-tech border ${
                      mosfet.type === t
                        ? "bg-sky-600 border-sky-600 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-700"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Gate-Source V_GS</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.vgs.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={4.5}
                  step={0.1}
                  value={mosfet.vgs}
                  onChange={(e) => setMosfet({ ...mosfet, vgs: Number(e.target.value) })}
                  className="w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Drain-Source V_DS</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.vds.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={0.1}
                  value={mosfet.vds}
                  onChange={(e) => setMosfet({ ...mosfet, vds: Number(e.target.value) })}
                  className="w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Oxide Thickness t_ox</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.oxideThicknessNm} nm</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  step={1}
                  value={mosfet.oxideThicknessNm}
                  onChange={(e) =>
                    setMosfet({ ...mosfet, oxideThicknessNm: Number(e.target.value) })
                  }
                  className="w-full accent-sky-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex justify-between mb-1 text-slate-700">
                    <span>Width W</span>
                    <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.widthUm} µm</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={mosfet.widthUm}
                    onChange={(e) => setMosfet({ ...mosfet, widthUm: Number(e.target.value) })}
                    className="w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-slate-700">
                    <span>Length L</span>
                    <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.lengthUm} µm</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={2.0}
                    step={0.1}
                    value={mosfet.lengthUm}
                    onChange={(e) => setMosfet({ ...mosfet, lengthUm: Number(e.target.value) })}
                    className="w-full accent-sky-600"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Bias Voltage V_a</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{diodeVoltage.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min={-1.5}
                  max={1.0}
                  step={0.05}
                  value={diodeVoltage}
                  onChange={(e) => setDiodeVoltage(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Ideality Factor (n)</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{diodeIdeality.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={2.0}
                  step={0.1}
                  value={diodeIdeality}
                  onChange={(e) => setDiodeIdeality(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1 text-slate-700">
                  <span>Series Resistance Rs</span>
                  <span className="font-mono-tech text-sky-700 font-semibold">{diodeRs} Ω</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={10}
                  value={diodeRs}
                  onChange={(e) => setDiodeRs(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
            </div>
          )}

          <div>
            <div className="flex justify-between text-xs mb-1 text-slate-700">
              <span>Lattice Temp T</span>
              <span className="font-mono-tech text-sky-700 font-semibold">{mosfet.temperatureK} K</span>
            </div>
            <input
              type="range"
              min={250}
              max={400}
              step={10}
              value={mosfet.temperatureK}
              onChange={(e) => setMosfet({ ...mosfet, temperatureK: Number(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>
        </div>
      </div>

      {/* Center: 3D / 2.5D Device + Recharts I-V */}
      <div className="xl:col-span-5 space-y-4">
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {(["2.5d", "3d"] as const).map((m) => (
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
              labId="device-physics"
              defaultName={`${mosfet.type} (${result.region})`}
              summary={`Vgs=${mosfet.vgs}V, Vds=${mosfet.vds}V, Id=${result.idMa}mA`}
              payload={{ mosfet, result }}
            />
          </div>

          {viewMode === "3d" ? (
            <>
              <InspectionControls settings={sceneSettings} onChange={setSceneSettings} />
              <SceneCanvas
                settings={sceneSettings}
                labId="device-physics"
                heightClass="h-[270px]"
                milestoneActive={result.region === "SATURATION"}
              >
                <DevicePhysicsScene
                  mode={deviceMode}
                  mosfet={mosfet}
                  result={result}
                  diodeVoltage={diodeVoltage}
                  selectedPart={selectedPart}
                  onSelectPart={setSelectedPart}
                  settings={sceneSettings}
                />
              </SceneCanvas>
              {selectedPart && (
                <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-mono-tech text-sky-900">
                  Inspected Region: {selectedPart}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 h-[250px] flex flex-col justify-between">
              <div className="flex justify-between text-[11px] font-mono-tech text-slate-600">
                <span>{mosfet.type} CROSS-SECTION</span>
                <span className="text-sky-700 font-semibold">REGION: {result.region}</span>
              </div>
              <div className="relative flex-1 flex items-center justify-center">
                <div className="w-full max-w-md space-y-1">
                  <div className="mx-auto w-1/2 h-6 bg-amber-500 border border-amber-600 rounded-t flex items-center justify-center text-[10px] font-mono-tech text-slate-950 font-bold">
                    GATE ({mosfet.vgs.toFixed(1)}V)
                  </div>
                  <div
                    className="mx-auto w-1/2 bg-sky-300 border border-sky-400 flex items-center justify-center text-[9px] font-mono-tech text-slate-900"
                    style={{ height: `${Math.max(8, Math.round(mosfet.oxideThicknessNm * 0.9))}px` }}
                  >
                    SiO2 ({mosfet.oxideThicknessNm}nm)
                  </div>
                  <div className="relative h-20 bg-slate-200 border border-slate-300 rounded-b flex justify-between px-3 pt-1">
                    <div className="w-16 h-10 bg-emerald-600 rounded-b flex items-center justify-center text-[10px] font-mono-tech text-white">
                      SOURCE
                    </div>
                    <div className="flex-1 mx-1 relative">
                      {result.channelStrength > 0.02 && (
                        <div
                          className="w-full rounded-b transition-all"
                          style={{
                            height: `${Math.max(4, Math.round(result.channelStrength * 22))}px`,
                            background:
                              result.pinchOffFactor > 0.85
                                ? "linear-gradient(90deg, #0284c7 40%, rgba(2,132,199,0.2) 100%)"
                                : "#0284c7",
                          }}
                        />
                      )}
                      <div className="text-center text-[10px] font-mono-tech text-slate-600 mt-3">
                        {result.channelStrength > 0.02
                          ? `Inversion Channel (${Math.round(result.channelStrength * 100)}%)`
                          : "Depleted (Cutoff)"}
                      </div>
                    </div>
                    <div className="w-16 h-10 bg-emerald-600 rounded-b flex items-center justify-center text-[10px] font-mono-tech text-white">
                      DRAIN
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">REGION</div>
              <div className="text-xs font-bold font-mono-tech text-sky-700">{result.region}</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">DRAIN I_D</div>
              <div className="text-xs font-bold font-mono-tech text-emerald-700">
                {result.idMa} mA
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">V_th (EFF)</div>
              <div className="text-xs font-bold font-mono-tech text-amber-700">
                {result.vthEffective} V
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
              <div className="text-[10px] font-mono-tech text-slate-500">g_m</div>
              <div className="text-xs font-bold font-mono-tech text-slate-800">{result.gmMs} mS</div>
            </div>
          </div>
        </div>

        <div className="vf-panel rounded-xl p-4 space-y-2">
          <div className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            {deviceMode === "MOSFET" ? "I_D vs V_DS Family Curves" : "PN Diode I-V Characteristic"}
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {deviceMode === "MOSFET" ? (
                <LineChart data={ivCurve.points}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis dataKey="vds" stroke="#475569" fontSize={10} unit="V" />
                  <YAxis stroke="#475569" fontSize={10} unit="mA" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Line type="monotone" dataKey="idVgs1" name={`Vgs=${ivCurve.vgsLevels[0]}V`} stroke="#0ea5e9" dot={false} />
                  <Line type="monotone" dataKey="idVgs2" name={`Vgs=${ivCurve.vgsLevels[1]}V`} stroke="#0284c7" dot={false} strokeWidth={2} />
                  <Line type="monotone" dataKey="idVgs3" name={`Vgs=${ivCurve.vgsLevels[2]}V`} stroke="#059669" dot={false} strokeWidth={2} />
                </LineChart>
              ) : (
                <LineChart data={diodeCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis dataKey="voltage" stroke="#475569" fontSize={10} unit="V" />
                  <YAxis stroke="#475569" fontSize={10} unit="mA" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", fontSize: 11, color: "#0f172a" }}
                  />
                  <Line type="monotone" dataKey="currentMa" name="I_diode (mA)" stroke="#0284c7" dot={false} strokeWidth={2} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Right: Missions */}
      <div className="xl:col-span-3">
        <MissionPanel labId="device-physics" objectiveStatus={objectiveStatus} />
      </div>
    </div>
    </div>
  );
}
