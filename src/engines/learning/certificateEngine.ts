import { CourseCurriculum, IssuedCertificate } from "@/types/learning";
import { MISSIONS } from "@/data/missions";
import { isChapterCompleted } from "./progressEngine";

export interface CertificateEligibility {
  eligible: boolean;
  coursesCompleted: number;
  totalCourses: number;
  chaptersCompleted: number;
  totalChapters: number;
  finalAssessmentsPassed: number;
  labsWithMissionCompleted: number;
  missingReasons: string[];
}

export function checkCertificateEligibility(params: {
  courses: CourseCurriculum[];
  readCompletedChapters: string[];
  passedChapters: string[];
  passedFinalCourses: string[];
  completedLabMissions: string[];
}): CertificateEligibility {
  const {
    courses,
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
    completedLabMissions,
  } = params;

  let coursesCompleted = 0;
  let chaptersCompleted = 0;
  let totalChapters = 0;
  let labsWithMissionCompleted = 0;
  const missingReasons: string[] = [];

  for (const course of courses) {
    totalChapters += course.chapters.length;
    let allChDone = true;
    for (const ch of course.chapters) {
      if (isChapterCompleted(course.id, ch.id, readCompletedChapters, passedChapters)) {
        chaptersCompleted++;
      } else {
        allChDone = false;
      }
    }

    const finalPassed = passedFinalCourses.includes(course.id);
    const labMissions = MISSIONS.filter((m) => m.labId === course.id);
    const labSatisfied =
      labMissions.length === 0 ||
      labMissions.some((m) => completedLabMissions.includes(m.id));

    if (labSatisfied) labsWithMissionCompleted++;
    if (allChDone && finalPassed && labSatisfied) {
      coursesCompleted++;
    }
  }

  if (chaptersCompleted < totalChapters) {
    missingReasons.push(
      `Complete all textbook chapters (${chaptersCompleted}/${totalChapters} completed).`
    );
  }
  if (passedFinalCourses.length < courses.length) {
    missingReasons.push(
      `Pass all 20 course final assessments (${passedFinalCourses.length}/${courses.length} passed).`
    );
  }
  if (labsWithMissionCompleted < courses.length) {
    missingReasons.push(
      `Complete at least 1 practical mission in every laboratory (${labsWithMissionCompleted}/${courses.length} labs satisfied).`
    );
  }

  return {
    eligible: missingReasons.length === 0 && coursesCompleted === courses.length,
    coursesCompleted,
    totalCourses: courses.length,
    chaptersCompleted,
    totalChapters,
    finalAssessmentsPassed: passedFinalCourses.length,
    labsWithMissionCompleted,
    missingReasons,
  };
}

export function issueLocalCertificate(params: {
  studentName: string;
  coursesCompleted: number;
  totalChaptersPassed: number;
}): IssuedCertificate {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return {
    certificateId: `VF-ACADEMY-${new Date().getFullYear()}-${rand}`,
    studentName: params.studentName.trim() || "Engineer-01",
    issuedAt: new Date().toISOString(),
    coursesCompleted: params.coursesCompleted,
    totalChaptersPassed: params.totalChaptersPassed,
    verificationMode: "local",
  };
}
