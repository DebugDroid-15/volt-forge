"use client";

import React, { useState } from "react";
import { BookmarkPlus, Check } from "lucide-react";
import { LabId } from "@/types/progression";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";

interface SaveExperimentButtonProps {
  labId: LabId;
  defaultName: string;
  summary: string;
  payload: Record<string, unknown>;
}

export function SaveExperimentButton({
  labId,
  defaultName,
  summary,
  payload,
}: SaveExperimentButtonProps) {
  const saveExperiment = useVoltForgeStore((s) => s.saveExperiment);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveExperiment({
      labId,
      name: defaultName,
      summary,
      payload,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleSave}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition ${
        saved
          ? "bg-emerald-50 border-emerald-300 text-emerald-800"
          : "bg-white border-slate-300 text-slate-700 hover:border-sky-400 hover:text-sky-800"
      }`}
    >
      {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
      {saved ? "Saved to Vault" : "Save Experiment"}
    </button>
  );
}
