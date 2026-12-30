"use client";

import React from "react";
import {
  Grid3X3,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  Sun,
  Tag,
} from "lucide-react";
import { CameraPreset } from "./CameraController";
import { Scene3DSettings } from "./SceneCanvas";
import { GraphicsQuality } from "./GraphicsConfig";

interface InspectionControlsProps {
  settings: Scene3DSettings;
  onChange: (next: Scene3DSettings) => void;
  showExplode?: boolean;
  showSection?: boolean;
  showPause?: boolean;
}

const QUALITY_ORDER: GraphicsQuality[] = ["LOW", "MEDIUM", "HIGH"];

export function InspectionControls({
  settings,
  onChange,
  showExplode = true,
  showSection = true,
  showPause = true,
}: InspectionControlsProps) {
  const setPreset = (preset: CameraPreset) =>
    onChange({
      ...settings,
      preset,
      presetVersion: settings.presetVersion + 1,
    });

  const cycleQuality = () => {
    const idx = QUALITY_ORDER.indexOf(settings.quality);
    const next = QUALITY_ORDER[(idx + 1) % QUALITY_ORDER.length];
    onChange({ ...settings, quality: next });
  };

  const btn = (active: boolean) =>
    `px-2 py-1.5 sm:py-1 min-h-[30px] sm:min-h-0 rounded text-[10px] font-mono-tech border flex items-center gap-1 transition touch-manipulation ${
      active
        ? "bg-sky-600 border-sky-600 text-white"
        : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
    }`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-1.5 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-2 sm:py-1.5">
      <div className="flex flex-wrap items-center gap-1">
        {(["iso", "top", "side", "micro"] as CameraPreset[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPreset(p)}
            className={btn(settings.preset === p)}
            title={`Camera preset: ${p.toUpperCase()}`}
          >
            {p.toUpperCase()}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPreset("iso")}
          className={btn(false)}
          title="Reset camera"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1">
        {showExplode && (
          <button
            type="button"
            onClick={() => onChange({ ...settings, exploded: !settings.exploded })}
            className={btn(settings.exploded)}
            title="Toggle Exploded View"
          >
            <Layers className="w-3 h-3" />
            Explode
          </button>
        )}
        {showSection && (
          <button
            type="button"
            onClick={() => onChange({ ...settings, sectionView: !settings.sectionView })}
            className={btn(settings.sectionView)}
            title="Toggle Section Cut"
          >
            <Scissors className="w-3 h-3" />
            Section
          </button>
        )}
        <button
          type="button"
          onClick={() => onChange({ ...settings, showLabels: !settings.showLabels })}
          className={btn(settings.showLabels)}
          title="Toggle 3D Labels"
        >
          <Tag className="w-3 h-3" />
          Labels
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...settings, showGrid: !settings.showGrid })}
          className={btn(settings.showGrid)}
          title="Toggle Reference Grid"
        >
          <Grid3X3 className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={() => onChange({ ...settings, studioLights: !settings.studioLights })}
          className={btn(settings.studioLights)}
          title="Toggle Studio Lighting"
        >
          <Sun className="w-3 h-3" />
        </button>
        {showPause && (
          <button
            type="button"
            onClick={() => onChange({ ...settings, paused: !settings.paused })}
            className={btn(!settings.paused)}
            title="Pause / Play Simulation Animation"
          >
            {settings.paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        )}
        <button
          type="button"
          onClick={cycleQuality}
          className={btn(settings.quality === "HIGH")}
          title="Cycle Graphics Quality: LOW / MEDIUM / HIGH"
        >
          <Sparkles className="w-3 h-3" />
          {settings.quality}
        </button>
      </div>
    </div>
  );
}
