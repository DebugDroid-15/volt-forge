import { LearningBadge } from "@/types/learning";
import { LabId } from "@/types/progression";

export function createChapterBadge(params: {
  courseId: LabId;
  courseCode: string;
  chapterId: string;
  chapterNumber: number;
  badgeTitle: string;
  scorePct: number;
}): LearningBadge {
  return {
    id: `badge-ch-${params.courseId}-${params.chapterId}`,
    kind: "chapter",
    courseId: params.courseId,
    chapterId: params.chapterId,
    title: params.badgeTitle,
    subtitle: `${params.courseCode} | Chapter ${String(params.chapterNumber).padStart(2, "0")}`,
    scorePct: params.scorePct,
    xpAwarded: 45,
    earnedAt: new Date().toISOString(),
  };
}

export function createCourseBadge(params: {
  courseId: LabId;
  courseCode: string;
  courseTitle: string;
  badgeTitle: string;
  scorePct: number;
}): LearningBadge {
  return {
    id: `badge-course-${params.courseId}`,
    kind: "course",
    courseId: params.courseId,
    title: params.badgeTitle,
    subtitle: `${params.courseCode} · ${params.courseTitle}`,
    scorePct: params.scorePct,
    xpAwarded: 200,
    earnedAt: new Date().toISOString(),
  };
}
