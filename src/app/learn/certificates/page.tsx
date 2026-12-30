"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Award, CheckCircle2, Lock, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ALL_COURSES } from "@/data/courses";
import { useLearningStore } from "@/stores/useLearningStore";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import {
  checkCertificateEligibility,
  issueLocalCertificate,
} from "@/engines/learning/certificateEngine";
import { CertificatePreview } from "@/components/learning/CertificatePreview";

export default function CertificatesPage() {
  const {
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
    issuedCertificate,
    saveIssuedCertificate,
  } = useLearningStore();
  const { callsign, completedMissions } = useVoltForgeStore();

  const eligibility = useMemo(
    () =>
      checkCertificateEligibility({
        courses: ALL_COURSES,
        readCompletedChapters,
        passedChapters,
        passedFinalCourses,
        completedLabMissions: completedMissions,
      }),
    [readCompletedChapters, passedChapters, passedFinalCourses, completedMissions]
  );

  const handleIssue = () => {
    if (!eligibility.eligible) return;
    const cert = issueLocalCertificate({
      studentName: callsign,
      coursesCompleted: eligibility.coursesCompleted,
      totalChaptersPassed: eligibility.chaptersCompleted,
    });
    saveIssuedCertificate(cert);
  };

  return (
    <AppShell>
      <div className="max-w-[1100px] mx-auto px-4 py-8 space-y-6">
        <div className="print:hidden space-y-2">
          <Link href="/learn" className="text-xs font-mono-tech text-sky-700 hover:underline flex items-center gap-1 font-semibold">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Engineering Academy
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-sky-600" />
            Engineering Academy Certificate
          </h1>
        </div>

        {/* Eligibility Checklist */}
        <div className="vf-panel rounded-2xl p-6 space-y-4 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Certificate Eligibility Verification
              </h2>
              <p className="text-xs text-slate-600">
                Requires completion of all 20 textbook courses, all 20 final assessments (≥ 70%),
                and practical missions across all 20 laboratories.
              </p>
            </div>
            {eligibility.eligible ? (
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono-tech font-bold">
                ELIGIBLE
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-mono-tech font-bold flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" />
                IN PROGRESS
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2">
              {eligibility.chaptersCompleted === eligibility.totalChapters ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>
                Chapters: {eligibility.chaptersCompleted}/{eligibility.totalChapters}
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2">
              {eligibility.finalAssessmentsPassed === eligibility.totalCourses ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>
                Final Assessments: {eligibility.finalAssessmentsPassed}/{eligibility.totalCourses}
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2">
              {eligibility.labsWithMissionCompleted === eligibility.totalCourses ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span>
                Lab Missions: {eligibility.labsWithMissionCompleted}/{eligibility.totalCourses}
              </span>
            </div>
          </div>

          {!eligibility.eligible && (
            <ul className="list-disc pl-5 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-1">
              {eligibility.missingReasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}

          {eligibility.eligible && !issuedCertificate && (
            <button
              type="button"
              onClick={handleIssue}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold"
            >
              Generate Official VOLT FORGE Certificate
            </button>
          )}
        </div>

        {issuedCertificate && <CertificatePreview certificate={issuedCertificate} />}
      </div>
    </AppShell>
  );
}
