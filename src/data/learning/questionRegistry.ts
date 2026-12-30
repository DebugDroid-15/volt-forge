export interface QuestionRegistryRecord {
  questionId: string;
  courseId: string;
  chapterNumber: number;
  cognitiveSkill: "conceptual" | "numerical" | "sensitivity" | "diagram" | "application";
  topicTag: string;
}

export const QUESTION_REGISTRY_RULES = {
  requireUniquePromptsGlobally: true,
  minQuestionsPerChapter: 5,
  passingScorePct: 70,
  cognitiveMix: ["conceptual", "numerical", "mcq", "application"] as const,
};
