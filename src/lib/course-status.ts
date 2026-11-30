/**
 * Per-user course learning status for list UIs (LST-05).
 * Wine courses: COMPLETED only when all lessons done AND exam passed.
 */

import { DEMO_COURSES, flattenLessons } from "@/lib/demo-data";
import { listProgressForUser } from "@/lib/progress-store";
import { isWineCourse } from "@/lib/wine-courses";
import { hasPassedExam } from "@/lib/exam-store";

export type CourseLearningStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED";

export const COURSE_STATUS_LABEL: Record<CourseLearningStatus, string> = {
  NOT_STARTED: "No iniciado",
  IN_PROGRESS: "En progreso",
  COMPLETED: "Completado",
};

export function lessonsCompletedForCourse(
  userId: string,
  courseId: string,
): boolean {
  const course = DEMO_COURSES.find((c) => c.id === courseId);
  const lessons = course ? flattenLessons(course) : [];
  if (lessons.length === 0) return false;
  const rows = listProgressForUser(userId).filter((r) => r.courseId === courseId);
  const done = new Set(rows.filter((r) => r.completed).map((r) => r.lessonId));
  return done.size >= lessons.length;
}

export function getCourseLearningStatus(
  userId: string,
  courseId: string,
): CourseLearningStatus {
  const course = DEMO_COURSES.find((c) => c.id === courseId);
  const lessons = course ? flattenLessons(course) : [];
  const rows = listProgressForUser(userId).filter((r) => r.courseId === courseId);

  if (rows.length === 0 && !(isWineCourse(courseId) && hasPassedExam(userId, courseId))) {
    return "NOT_STARTED";
  }

  if (lessons.length > 0) {
    const done = new Set(
      rows.filter((r) => r.completed).map((r) => r.lessonId),
    );
    const allLessonsDone = done.size >= lessons.length;
    if (allLessonsDone) {
      if (isWineCourse(courseId)) {
        return hasPassedExam(userId, courseId) ? "COMPLETED" : "IN_PROGRESS";
      }
      return "COMPLETED";
    }
  } else if (rows.length > 0 && rows.every((r) => r.completed)) {
    return "COMPLETED";
  }

  const anyProgress =
    rows.some((r) => r.completed || r.progress > 0) ||
    (isWineCourse(courseId) && hasPassedExam(userId, courseId));
  return anyProgress ? "IN_PROGRESS" : "NOT_STARTED";
}
