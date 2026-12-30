"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AssessmentAttempt, IssuedCertificate, LearningBadge } from "@/types/learning";
import { LabId } from "@/types/progression";
import { makeChapterKey } from "@/engines/learning/progressEngine";
import { createChapterBadge, createCourseBadge } from "@/engines/learning/badgeEngine";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";

export interface RecentChapterEntry {
  courseId: LabId;
  chapterId: string;
  title: string;
  visitedAt: string;
}

interface LearningState {
  startedChapters: string[];
  readCompletedChapters: string[];
  passedChapters: string[];
  passedFinalCourses: string[];
  bestScores: Record<string, number>;
  assessmentHistory: AssessmentAttempt[];
  earnedBadges: LearningBadge[];
  bookmarks: string[];
  studyMinutes: number;
  streakDays: number;
  lastStudiedDate: string | null;
  recentChapters: RecentChapterEntry[];
  issuedCertificate: IssuedCertificate | null;

  markChapterStarted: (courseId: LabId, chapterId: string, title: string) => void;
  markChapterRead: (courseId: LabId, chapterId: string) => void;
  addStudyMinutes: (mins: number) => void;
  toggleBookmark: (courseId: LabId, chapterId: string) => void;
  recordChapterAssessment: (params: {
    courseId: LabId;
    courseCode: string;
    chapterId: string;
    chapterNumber: number;
    badgeTitle: string;
    scorePct: number;
    passed: boolean;
  }) => { newlyAwardedBadge: LearningBadge | null };
  recordFinalAssessment: (params: {
    courseId: LabId;
    courseCode: string;
    courseTitle: string;
    badgeTitle: string;
    scorePct: number;
    passed: boolean;
  }) => { newlyAwardedBadge: LearningBadge | null };
  saveIssuedCertificate: (cert: IssuedCertificate) => void;
  resetLearningProgress: () => void;
}

const INITIAL_LEARNING = {
  startedChapters: [] as string[],
  readCompletedChapters: [] as string[],
  passedChapters: [] as string[],
  passedFinalCourses: [] as string[],
  bestScores: {} as Record<string, number>,
  assessmentHistory: [] as AssessmentAttempt[],
  earnedBadges: [] as LearningBadge[],
  bookmarks: [] as string[],
  studyMinutes: 0,
  streakDays: 1,
  lastStudiedDate: null as string | null,
  recentChapters: [] as RecentChapterEntry[],
  issuedCertificate: null as IssuedCertificate | null,
};

function updateStreak(lastDate: string | null, currentStreak: number): { streakDays: number; today: string } {
  const today = new Date().toISOString().slice(0, 10);
  if (!lastDate) return { streakDays: Math.max(1, currentStreak), today };
  if (lastDate === today) return { streakDays: currentStreak, today };
  const diffDays = Math.round(
    (new Date(today).getTime() - new Date(lastDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  return {
    streakDays: diffDays === 1 ? currentStreak + 1 : 1,
    today,
  };
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      ...INITIAL_LEARNING,

      markChapterStarted: (courseId, chapterId, title) => {
        const key = makeChapterKey(courseId, chapterId);
        const state = get();
        const { streakDays, today } = updateStreak(state.lastStudiedDate, state.streakDays);
        const recent: RecentChapterEntry[] = [
          { courseId, chapterId, title, visitedAt: new Date().toISOString() },
          ...state.recentChapters.filter(
            (r) => !(r.courseId === courseId && r.chapterId === chapterId)
          ),
        ].slice(0, 8);

        set({
          startedChapters: state.startedChapters.includes(key)
            ? state.startedChapters
            : [...state.startedChapters, key],
          recentChapters: recent,
          streakDays,
          lastStudiedDate: today,
        });
      },

      markChapterRead: (courseId, chapterId) => {
        const key = makeChapterKey(courseId, chapterId);
        set((s) => ({
          readCompletedChapters: s.readCompletedChapters.includes(key)
            ? s.readCompletedChapters
            : [...s.readCompletedChapters, key],
        }));
      },

      addStudyMinutes: (mins) =>
        set((s) => ({ studyMinutes: s.studyMinutes + Math.max(0, mins) })),

      toggleBookmark: (courseId, chapterId) => {
        const key = makeChapterKey(courseId, chapterId);
        set((s) => ({
          bookmarks: s.bookmarks.includes(key)
            ? s.bookmarks.filter((b) => b !== key)
            : [...s.bookmarks, key],
        }));
      },

      recordChapterAssessment: (params) => {
        const key = makeChapterKey(params.courseId, params.chapterId);
        const state = get();
        const prevBest = state.bestScores[key] ?? 0;
        const attempt: AssessmentAttempt = {
          targetId: key,
          scorePct: params.scorePct,
          passed: params.passed,
          submittedAt: new Date().toISOString(),
        };

        let newlyAwardedBadge: LearningBadge | null = null;
        const nextPassed = [...state.passedChapters];
        const nextBadges = [...state.earnedBadges];

        if (params.passed) {
          if (!nextPassed.includes(key)) nextPassed.push(key);
          const badge = createChapterBadge({
            courseId: params.courseId,
            courseCode: params.courseCode,
            chapterId: params.chapterId,
            chapterNumber: params.chapterNumber,
            badgeTitle: params.badgeTitle,
            scorePct: params.scorePct,
          });
          if (!nextBadges.some((b) => b.id === badge.id)) {
            nextBadges.push(badge);
            newlyAwardedBadge = badge;
            useVoltForgeStore.getState().awardAcademyXp(badge.xpAwarded);
          }
        }

        set({
          passedChapters: nextPassed,
          bestScores: {
            ...state.bestScores,
            [key]: Math.max(prevBest, params.scorePct),
          },
          assessmentHistory: [attempt, ...state.assessmentHistory].slice(0, 80),
          earnedBadges: nextBadges,
          readCompletedChapters: state.readCompletedChapters.includes(key)
            ? state.readCompletedChapters
            : [...state.readCompletedChapters, key],
        });

        return { newlyAwardedBadge };
      },

      recordFinalAssessment: (params) => {
        const state = get();
        const prevBest = state.bestScores[params.courseId] ?? 0;
        const attempt: AssessmentAttempt = {
          targetId: params.courseId,
          scorePct: params.scorePct,
          passed: params.passed,
          submittedAt: new Date().toISOString(),
        };

        let newlyAwardedBadge: LearningBadge | null = null;
        const nextFinal = [...state.passedFinalCourses];
        const nextBadges = [...state.earnedBadges];

        if (params.passed) {
          if (!nextFinal.includes(params.courseId)) nextFinal.push(params.courseId);
          const badge = createCourseBadge({
            courseId: params.courseId,
            courseCode: params.courseCode,
            courseTitle: params.courseTitle,
            badgeTitle: params.badgeTitle,
            scorePct: params.scorePct,
          });
          if (!nextBadges.some((b) => b.id === badge.id)) {
            nextBadges.push(badge);
            newlyAwardedBadge = badge;
            useVoltForgeStore.getState().awardAcademyXp(badge.xpAwarded);
          }
        }

        set({
          passedFinalCourses: nextFinal,
          bestScores: {
            ...state.bestScores,
            [params.courseId]: Math.max(prevBest, params.scorePct),
          },
          assessmentHistory: [attempt, ...state.assessmentHistory].slice(0, 80),
          earnedBadges: nextBadges,
        });

        return { newlyAwardedBadge };
      },

      saveIssuedCertificate: (cert) => set({ issuedCertificate: cert }),

      resetLearningProgress: () => set({ ...INITIAL_LEARNING }),
    }),
    {
      name: "volt-forge-learning-v1",
    }
  )
);
