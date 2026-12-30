"use client";

import React, { useState } from "react";
import { Bug, CheckCircle2, Download, FileText, Wrench, X } from "lucide-react";

export interface ExportArtifactSpec {
  label: string;
  filename: string;
  mimeType: string;
  getContent: () => string;
}

export interface DebugChallengeSpec {
  title: string;
  symptom: string;
  hint: string;
  fixCriteria: string;
  isFixed: boolean;
  onLoadFault: () => void;
}

interface LabUtilityBarProps {
  labCode: string;
  labTitle: string;
  artifacts?: ExportArtifactSpec[];
  debugChallenge?: DebugChallengeSpec;
  getReportMarkdown?: () => string;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function LabUtilityBar({
  labCode,
  labTitle,
  artifacts = [],
  debugChallenge,
  getReportMarkdown,
}: LabUtilityBarProps) {
  const [debugOpen, setDebugOpen] = useState(false);
  const [faultLoaded, setFaultLoaded] = useState(false);

  const handleLoadFault = () => {
    if (!debugChallenge) return;
    debugChallenge.onLoadFault();
    setFaultLoaded(true);
    setDebugOpen(true);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 shadow-xs">
        <div className="text-[11px] font-mono-tech text-slate-600 font-semibold">
          {labCode} ENGINEERING TOOLKIT
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {debugChallenge && (
            <button
              type="button"
              onClick={handleLoadFault}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1.5 transition ${
                faultLoaded && debugChallenge.isFixed
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100"
              }`}
            >
              <Bug className="w-3.5 h-3.5" />
              {faultLoaded && debugChallenge.isFixed
                ? "Chip Debugged ✓"
                : "Debug Broken Chip"}
            </button>
          )}

          {artifacts.map((art) => (
            <button
              key={art.filename}
              type="button"
              onClick={() => triggerDownload(art.filename, art.getContent(), art.mimeType)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-300 bg-slate-50 text-slate-700 hover:border-sky-400 hover:text-sky-800 flex items-center gap-1 transition"
            >
              <Download className="w-3 h-3" />
              {art.label}
            </button>
          ))}

          {getReportMarkdown && (
            <button
              type="button"
              onClick={() =>
                triggerDownload(
                  `${labCode.toLowerCase()}-lab-report.md`,
                  getReportMarkdown(),
                  "text/markdown;charset=utf-8"
                )
              }
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100 flex items-center gap-1 transition"
            >
              <FileText className="w-3 h-3" />
              Export Lab Report (.md)
            </button>
          )}
        </div>
      </div>

      {debugChallenge && debugOpen && (
        <div
          className={`rounded-xl border p-3.5 text-xs space-y-2 ${
            debugChallenge.isFixed
              ? "bg-emerald-50 border-emerald-300 text-emerald-950"
              : "bg-amber-50/90 border-amber-300 text-amber-950"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 font-bold">
              {debugChallenge.isFixed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Wrench className="w-4 h-4 text-amber-700 shrink-0" />
              )}
              <span>
                Forensics Challenge ({labTitle}): {debugChallenge.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDebugOpen(false)}
              className="text-slate-500 hover:text-slate-900"
              aria-label="Close Debug Panel"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-700">
            <strong>Fault Symptom:</strong> {debugChallenge.symptom}
          </p>
          <p className="text-slate-700">
            <strong>Target Fix:</strong> {debugChallenge.fixCriteria}
          </p>
          {!debugChallenge.isFixed && (
            <p className="text-[11px] text-amber-800 italic">
              <strong>Hint:</strong> {debugChallenge.hint}
            </p>
          )}
          {debugChallenge.isFixed && (
            <p className="text-[11px] font-semibold text-emerald-800">
              Root cause resolved! Telemetry confirms nominal device operation.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
