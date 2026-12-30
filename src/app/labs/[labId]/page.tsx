"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, Info, Lock, Sparkles, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LABS } from "@/data/labs";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { LabId } from "@/types/progression";
import { SiliconFoundryLab } from "@/components/labs/SiliconFoundryLab";
import { DevicePhysicsLab } from "@/components/labs/DevicePhysicsLab";
import { DigitalLogicLab } from "@/components/labs/DigitalLogicLab";
import { VlsiStudioLab } from "@/components/labs/VlsiStudioLab";
import { AnalogCircuitLab } from "@/components/labs/AnalogCircuitLab";
import { SignalsSystemsLab } from "@/components/labs/SignalsSystemsLab";
import { MemoryArchitectureLab } from "@/components/labs/MemoryArchitectureLab";
import { ChipArchitectLab } from "@/components/labs/ChipArchitectLab";
import { RfMicrowaveLab } from "@/components/labs/RfMicrowaveLab";
import { AntennaEngineeringLab } from "@/components/labs/AntennaEngineeringLab";
import { DigitalCommLab } from "@/components/labs/DigitalCommLab";
import { ElectromagneticsLab } from "@/components/labs/ElectromagneticsLab";
import { PowerElectronicsLab } from "@/components/labs/PowerElectronicsLab";
import { ControlSystemsLab } from "@/components/labs/ControlSystemsLab";
import { MemsEngineeringLab } from "@/components/labs/MemsEngineeringLab";
import { PhotonicsOptoLab } from "@/components/labs/PhotonicsOptoLab";
import { PcbPackagingLab } from "@/components/labs/PcbPackagingLab";
import { DspLab } from "@/components/labs/DspLab";
import { QuantumElectronicsLab } from "@/components/labs/QuantumElectronicsLab";
import { IcTestingLab } from "@/components/labs/IcTestingLab";

export default function LabWorkspacePage() {
  const params = useParams<{ labId: string }>();
  const labId = params?.labId as LabId;
  const lab = LABS.find((l) => l.id === labId);

  const {
    unlockedLabs,
    sandboxUnlockAll,
    toggleSandboxUnlockAll,
    unlockLab,
    setLastActiveLab,
    researchCredits,
  } = useVoltForgeStore();

  useEffect(() => {
    if (lab) {
      setLastActiveLab(lab.id);
    }
  }, [lab, setLastActiveLab]);

  if (!lab) {
    return (
      <AppShell>
        <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
          <h1 className="text-xl font-bold text-slate-900">Laboratory Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested laboratory module does not exist on the VOLT FORGE campus.
          </p>
          <Link
            href="/campus"
            className="inline-block px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold text-xs"
          >
            Return to Campus
          </Link>
        </div>
      </AppShell>
    );
  }

  const isUnlocked = sandboxUnlockAll || unlockedLabs.includes(lab.id);

  const renderLab = () => {
    switch (lab.id) {
      case "silicon-foundry":
        return <SiliconFoundryLab />;
      case "device-physics":
        return <DevicePhysicsLab />;
      case "digital-logic":
        return <DigitalLogicLab />;
      case "vlsi-studio":
        return <VlsiStudioLab />;
      case "analog-circuit":
        return <AnalogCircuitLab />;
      case "signals-systems":
        return <SignalsSystemsLab />;
      case "memory-architecture":
        return <MemoryArchitectureLab />;
      case "chip-architect":
        return <ChipArchitectLab />;
      case "rf-microwave":
        return <RfMicrowaveLab />;
      case "antenna-engineering":
        return <AntennaEngineeringLab />;
      case "digital-comm":
        return <DigitalCommLab />;
      case "electromagnetics":
        return <ElectromagneticsLab />;
      case "power-electronics":
        return <PowerElectronicsLab />;
      case "control-systems":
        return <ControlSystemsLab />;
      case "mems-engineering":
        return <MemsEngineeringLab />;
      case "photonics-opto":
        return <PhotonicsOptoLab />;
      case "pcb-packaging":
        return <PcbPackagingLab />;
      case "dsp-lab":
        return <DspLab />;
      case "quantum-electronics":
        return <QuantumElectronicsLab />;
      case "ic-testing":
        return <IcTestingLab />;
    }
  };

  return (
    <AppShell>
      <div className="max-w-[1600px] mx-auto px-4 py-5 space-y-4">
        {/* Horizontal Lab Switcher Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {LABS.map((item) => {
            const active = item.id === lab.id;
            const open = sandboxUnlockAll || unlockedLabs.includes(item.id);
            return (
              <Link
                key={item.id}
                href={`/labs/${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech whitespace-nowrap border flex items-center gap-1.5 transition ${
                  active
                    ? "bg-sky-600 border-sky-600 text-white shadow-sm"
                    : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
                }`}
              >
                <span className={active ? "text-sky-100" : "text-sky-700 font-semibold"}>
                  {item.code}
                </span>
                <span>{item.title}</span>
                {!open && <Lock className="w-3 h-3 text-amber-600" />}
              </Link>
            );
          })}
        </div>

        {/* Lab Header + Model Note */}
        <div className="vf-panel rounded-xl px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
                {lab.code}
              </span>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">{lab.title}</h1>
              <span className="text-xs text-slate-500 hidden sm:inline">— {lab.subtitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5">
            <Info className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>{lab.modelNote}</span>
          </div>
        </div>

        {/* Locked Gate OR Active Lab */}
        {!isUnlocked ? (
          <div className="vf-panel rounded-2xl p-10 max-w-xl mx-auto text-center space-y-4 my-8">
            <Lock className="w-10 h-10 text-amber-600 mx-auto" />
            <h2 className="text-xl font-bold text-slate-900">{lab.title} is Locked</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Unlock this laboratory using{" "}
              <span className="text-amber-700 font-mono-tech font-semibold">{lab.unlockCost} Research Credits</span>{" "}
              (you currently have{" "}
              <span className="text-sky-700 font-mono-tech font-semibold">{researchCredits} CR</span>), or enable
              Sandbox Mode to explore all 20 laboratories freely.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => unlockLab(lab.id)}
                disabled={researchCredits < lab.unlockCost}
                className="px-4 py-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 text-xs font-medium disabled:opacity-40 flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Unlock ({lab.unlockCost} CR)
              </button>
              <button
                type="button"
                onClick={toggleSandboxUnlockAll}
                className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-medium flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Enable Sandbox (Unlock All)
              </button>
            </div>
          </div>
        ) : (
          renderLab()
        )}
      </div>
    </AppShell>
  );
}
