import { CourseCurriculum } from "@/types/learning";

export interface CourseQaReport {
  courseId: string;
  code: string;
  title: string;
  chapterCount: number;
  uniqueEquationsInCourse: number;
  uniqueExamplesInCourse: number;
  duplicateEquationsDetected: number;
  duplicateExamplesDetected: number;
  duplicateQuestionsDetected: number;
  status: "Approved" | "Repetition detected";
}

export interface GlobalQaSummary {
  totalCourses: number;
  totalChapters: number;
  approvedCourses: number;
  coursesWithRepetition: number;
  globalDuplicateQuestions: number;
  courseReports: CourseQaReport[];
}

export function auditCurriculumQuality(courses: CourseCurriculum[]): GlobalQaSummary {
  const globalPrompts = new Set<string>();
  let globalDuplicateQuestions = 0;
  const courseReports: CourseQaReport[] = [];

  for (const course of courses) {
    const eqSet = new Set<string>();
    const exSet = new Set<string>();
    let dupEq = 0;
    let dupEx = 0;
    let dupQ = 0;

    for (const ch of course.chapters) {
      const eqSig = ch.equations.map((e) => e.latex.replace(/\s+/g, "")).join("|");
      if (eqSet.has(eqSig)) dupEq++;
      else eqSet.add(eqSig);

      const exSig = `${ch.workedExample.formulaLatex.replace(/\s+/g, "")}::${ch.workedExample.finalAnswer}`;
      if (exSet.has(exSig)) dupEx++;
      else exSet.add(exSig);

      for (const q of ch.knowledgeCheck) {
        const qNorm = q.prompt.trim().toLowerCase();
        if (globalPrompts.has(qNorm)) {
          dupQ++;
          globalDuplicateQuestions++;
        } else {
          globalPrompts.add(qNorm);
        }
      }
    }

    const status: CourseQaReport["status"] =
      dupEq === 0 && dupEx === 0 && dupQ === 0 ? "Approved" : "Repetition detected";

    courseReports.push({
      courseId: course.id,
      code: course.code,
      title: course.title,
      chapterCount: course.chapters.length,
      uniqueEquationsInCourse: eqSet.size,
      uniqueExamplesInCourse: exSet.size,
      duplicateEquationsDetected: dupEq,
      duplicateExamplesDetected: dupEx,
      duplicateQuestionsDetected: dupQ,
      status,
    });
  }

  return {
    totalCourses: courses.length,
    totalChapters: courses.reduce((acc, c) => acc + c.chapters.length, 0),
    approvedCourses: courseReports.filter((r) => r.status === "Approved").length,
    coursesWithRepetition: courseReports.filter((r) => r.status === "Repetition detected").length,
    globalDuplicateQuestions,
    courseReports,
  };
}
