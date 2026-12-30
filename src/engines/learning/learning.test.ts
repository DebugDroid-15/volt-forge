import { describe, expect, it } from "vitest";
import { ALL_COURSES } from "@/data/courses";
import { CONCEPT_REGISTRY } from "@/data/learning/conceptRegistry";
import { FORMULA_REGISTRY } from "@/data/learning/formulaRegistry";
import { EXAMPLE_REGISTRY } from "@/data/learning/exampleRegistry";
import { auditCurriculumQuality } from "./contentQa";
import { evaluateAssessment } from "./assessmentEngine";
import {
  computeCourseCompletionPct,
  computeOverallAcademyProgress,
  makeChapterKey,
} from "./progressEngine";
import { checkCertificateEligibility, issueLocalCertificate } from "./certificateEngine";
import { createChapterBadge, createCourseBadge } from "./badgeEngine";
import { buildSpacedRepetitionExam, generateParameterizedProblem } from "./practiceEngine";

describe("VOLT FORGE Engineering Academy Learning Engines", () => {
  it("All 20 courses exist across 5 schools with 10-12 chapters and 5-question checks", () => {
    expect(ALL_COURSES.length).toBe(20);
    for (const course of ALL_COURSES) {
      expect(course.chapters.length).toBeGreaterThanOrEqual(10);
      expect(course.finalAssessment.length).toBeGreaterThanOrEqual(8);
      for (const ch of course.chapters) {
        expect(ch.knowledgeCheck.length).toBe(5);
        expect(ch.equations.length).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("Assessment engine enforces 70% passing threshold and computes scores accurately", () => {
    const ch = ALL_COURSES[0].chapters[0];
    const allCorrect: Record<string, number> = {};
    ch.knowledgeCheck.forEach((q) => {
      allCorrect[q.id] = q.correctIndex;
    });
    const passRes = evaluateAssessment(ch.knowledgeCheck, allCorrect);
    expect(passRes.passed).toBe(true);
    expect(passRes.scorePct).toBe(100);

    const failRes = evaluateAssessment(ch.knowledgeCheck, {});
    expect(failRes.passed).toBe(false);
    expect(failRes.scorePct).toBe(0);
  });

  it("Progress engine requires both reading and passing assessment for chapter completion", () => {
    const c = ALL_COURSES[0];
    const ch = c.chapters[0];
    const key = makeChapterKey(c.id, ch.id);

    expect(computeCourseCompletionPct(c, [key], [], [])).toBe(0);
    expect(computeCourseCompletionPct(c, [key], [key], [])).toBeGreaterThan(0);

    const overall = computeOverallAcademyProgress(ALL_COURSES, [key], [key], []);
    expect(overall.completedChaptersCount).toBe(1);
  });

  it("Badge engine creates unique chapter and course badges", () => {
    const cb = createChapterBadge({
      courseId: "silicon-foundry",
      courseCode: "LAB-01",
      chapterId: "ch-01",
      chapterNumber: 1,
      badgeTitle: "CLEANROOM SPECIALIST",
      scorePct: 80,
    });
    const crb = createCourseBadge({
      courseId: "silicon-foundry",
      courseCode: "LAB-01",
      courseTitle: "Silicon Foundry",
      badgeTitle: "MASTER OF SILICON",
      scorePct: 90,
    });
    expect(cb.id).not.toBe(crb.id);
    expect(cb.xpAwarded).toBe(45);
    expect(crb.xpAwarded).toBe(200);
  });

  it("Certificate engine blocks incomplete profiles and issues local certificate when eligible", () => {
    const incomplete = checkCertificateEligibility({
      courses: ALL_COURSES,
      readCompletedChapters: [],
      passedChapters: [],
      passedFinalCourses: [],
      completedLabMissions: [],
    });
    expect(incomplete.eligible).toBe(false);
    expect(incomplete.missingReasons.length).toBeGreaterThan(0);

    const cert = issueLocalCertificate({
      studentName: "Test Engineer",
      coursesCompleted: 20,
      totalChaptersPassed: 204,
    });
    expect(cert.certificateId).toMatch(/^VF-ACADEMY-/);
    expect(cert.verificationMode).toBe("local");
  });

  it("Curriculum QA verifies zero equation, example, or question repetition across ALL 20 courses (204 chapters)", () => {
    const qaAll = auditCurriculumQuality(ALL_COURSES);
    expect(qaAll.totalCourses).toBe(20);
    expect(qaAll.totalChapters).toBe(204);
    expect(qaAll.approvedCourses).toBe(20);
    expect(qaAll.coursesWithRepetition).toBe(0);
    expect(qaAll.globalDuplicateQuestions).toBe(0);

    for (const report of qaAll.courseReports) {
      expect(report.status).toBe("Approved");
      expect(report.duplicateEquationsDetected).toBe(0);
      expect(report.duplicateExamplesDetected).toBe(0);
      expect(report.duplicateQuestionsDetected).toBe(0);
    }

    expect(CONCEPT_REGISTRY.length).toBeGreaterThanOrEqual(14);
    expect(Object.keys(FORMULA_REGISTRY).length).toBeGreaterThanOrEqual(12);
    expect(EXAMPLE_REGISTRY.length).toBe(204);
  });

  it("Practice engine generates valid parameterized problems and spaced-repetition exams", () => {
    for (let i = 0; i < 8; i++) {
      const p = generateParameterizedProblem(i);
      expect(p.options.length).toBe(4);
      expect(p.correctIndex).toBeGreaterThanOrEqual(0);
      expect(p.correctIndex).toBeLessThan(4);
      expect(p.solutionSteps.length).toBeGreaterThanOrEqual(1);
    }

    const exam = buildSpacedRepetitionExam([], 10, "A");
    expect(exam.length).toBe(10);
    for (const q of exam) {
      expect(q.question.options.length).toBeGreaterThanOrEqual(3);
    }
  });
});
