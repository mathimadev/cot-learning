/**
 * Per-user course learning status for list UIs (LST-05).
 */

import { DEMO_COURSES, flattenLessons } from "@/lib/demo-data";
import { listProgressForUser } from "@/lib/progress-store";

export type CourseLearningStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED";

export const COURSE_STATUS_LABEL: Record<CourseLearningStatus, string> = {
  NOT_STARTED: "No iniciado",
  IN_PROGRESS: "En progreso",
  COMPLETED: "Completado",
};

export function getCourseLearningStatus(
  userId: string,
  courseId: string,
): CourseLearningStatus {
  const course = DEMO_COURSES.find((c) => c.id === courseId);
  const lessons = course ? flattenLessons(course) : [];
  const rows = listProgressForUser(userId).filter((r) => r.courseId === courseId);

  if (rows.length === 0) return "NOT_STARTED";

  if (lessons.length > 0) {
    const done = new Set(
      rows.filter((r) => r.completed).map((r) => r.lessonId),
    );
    if (done.size >= lessons.length) return "COMPLETED";
  } else if (rows.every((r) => r.completed)) {
    return "COMPLETED";
  }

  const anyProgress = rows.some((r) => r.completed || r.progress > 0);
  return anyProgress ? "IN_PROGRESS" : "NOT_STARTED";
}
