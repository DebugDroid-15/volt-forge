import { CourseCurriculum } from "@/types/learning";
import { LabId } from "@/types/progression";

export function makeChapterKey(courseId: LabId, chapterId: string): string {
  return `${courseId}::${chapterId}`;
}

export function isChapterCompleted(
  courseId: LabId,
  chapterId: string,
  readCompletedChapters: string[],
  passedChapters: string[]
): boolean {
  const key = makeChapterKey(courseId, chapterId);
  return readCompletedChapters.includes(key) && passedChapters.includes(key);
}

export function computeCourseCompletionPct(
  course: CourseCurriculum,
  readCompletedChapters: string[],
  passedChapters: string[],
  passedFinalCourses: string[]
): number {
  const totalUnits = course.chapters.length + 1; // chapters + final assessment
  let doneUnits = 0;

  for (const ch of course.chapters) {
    if (isChapterCompleted(course.id, ch.id, readCompletedChapters, passedChapters)) {
      doneUnits++;
    }
  }
  if (passedFinalCourses.includes(course.id)) {
    doneUnits++;
  }

  return Math.round((doneUnits / Math.max(1, totalUnits)) * 100);
}

export function computeOverallAcademyProgress(
  courses: CourseCurriculum[],
  readCompletedChapters: string[],
  passedChapters: string[],
  passedFinalCourses: string[]
): {
  overallPct: number;
  completedChaptersCount: number;
  totalChaptersCount: number;
  completedCoursesCount: number;
} {
  let completedChaptersCount = 0;
  let totalChaptersCount = 0;
  let completedCoursesCount = 0;

  for (const course of courses) {
    totalChaptersCount += course.chapters.length;
    let courseAllChaptersDone = true;
    for (const ch of course.chapters) {
      if (isChapterCompleted(course.id, ch.id, readCompletedChapters, passedChapters)) {
        completedChaptersCount++;
      } else {
        courseAllChaptersDone = false;
      }
    }
    if (courseAllChaptersDone && passedFinalCourses.includes(course.id)) {
      completedCoursesCount++;
    }
  }

  const totalUnits = totalChaptersCount + courses.length;
  const doneUnits = completedChaptersCount + passedFinalCourses.length;
  const overallPct = Math.round((doneUnits / Math.max(1, totalUnits)) * 100);

  return {
    overallPct,
    completedChaptersCount,
    totalChaptersCount,
    completedCoursesCount,
  };
}

export function getRecommendedNextLesson(
  courses: CourseCurriculum[],
  readCompletedChapters: string[],
  passedChapters: string[]
): { course: CourseCurriculum; chapterId: string; chapterTitle: string } | null {
  for (const course of courses) {
    for (const ch of course.chapters) {
      if (!isChapterCompleted(course.id, ch.id, readCompletedChapters, passedChapters)) {
        return { course, chapterId: ch.id, chapterTitle: ch.title };
      }
    }
  }
  return courses[0]
    ? {
        course: courses[0],
        chapterId: courses[0].chapters[0].id,
        chapterTitle: courses[0].chapters[0].title,
      }
    : null;
}
