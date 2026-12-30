import { CourseCurriculum } from "@/types/learning";
import { LabId } from "@/types/progression";
import { SCHOOL_A_COURSES } from "./semiconductor/courses";
import { SCHOOL_B_COURSES } from "./digital/courses";
import { SCHOOL_C_COURSES } from "./analog/courses";
import { SCHOOL_D_COURSES } from "./communication/courses";
import { SCHOOL_E_COURSES } from "./electromagnetics/courses";

export const ALL_COURSES: CourseCurriculum[] = [
  ...SCHOOL_A_COURSES,
  ...SCHOOL_B_COURSES,
  ...SCHOOL_C_COURSES,
  ...SCHOOL_D_COURSES,
  ...SCHOOL_E_COURSES,
];

export function getCourseById(courseId: string): CourseCurriculum | undefined {
  return ALL_COURSES.find((c) => c.id === (courseId as LabId));
}
