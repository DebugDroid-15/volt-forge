"use client";

import React from "react";
import { Award, Printer, ShieldCheck } from "lucide-react";
import { IssuedCertificate } from "@/types/learning";

export function CertificatePreview({ certificate }: { certificate: IssuedCertificate }) {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-2"
        >
          <Printer className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Landscape Academic Certificate */}
      <div className="bg-white border-4 border-slate-800 rounded-xl p-8 sm:p-12 shadow-lg max-w-4xl mx-auto relative overflow-hidden">
        <div className="border-2 border-sky-600/40 p-6 sm:p-10 text-center space-y-5">
          <div className="flex items-center justify-center gap-2 text-sky-700 font-mono-tech text-xs tracking-widest uppercase font-bold">
            <Award className="w-5 h-5" />
            VOLT FORGE ENGINEERING ACADEMY
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            CERTIFICATE OF COMPLETION
          </h2>

          <p className="text-sm text-slate-600">This certifies that</p>

          <div className="text-2xl sm:text-3xl font-bold text-sky-800 border-b-2 border-slate-300 pb-2 max-w-md mx-auto">
            {certificate.studentName}
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-2xl mx-auto leading-relaxed">
            has successfully completed the VOLT FORGE Engineering Academy curriculum covering{" "}
            <span className="font-semibold">{certificate.coursesCompleted} engineering disciplines</span>{" "}
            ({certificate.totalChaptersPassed} chapters passed) across semiconductor technology,
            microelectronics, digital systems, analog electronics, communication engineering, signal
            processing, electromagnetics, and control systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs text-slate-600 border-t border-slate-200">
            <div>
              <div className="font-mono-tech text-[10px] text-slate-400">ISSUE DATE</div>
              <div className="font-semibold text-slate-900">
                {new Date(certificate.issuedAt).toLocaleDateString()}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] text-slate-400">AUTHORIZED BY</div>
              <div className="font-semibold text-slate-900">VOLT FORGE Academic Board</div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] text-slate-400">CERTIFICATE ID</div>
              <div className="font-mono-tech font-semibold text-sky-800">
                {certificate.certificateId}
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] font-mono-tech text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            Locally issued completion record (browser-verified; not an externally accredited institutional credential).
          </div>
        </div>
      </div>
    </div>
  );
}
