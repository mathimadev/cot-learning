/**
 * App-managed RBAC helpers (STUDENT | INSTRUCTOR | ADMIN).
 */

import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { getAppUser, type AppUser } from "@/lib/session";

export type StaffRole = "INSTRUCTOR" | "ADMIN";

export function isStaffRole(role: string): role is StaffRole {
  return role === "INSTRUCTOR" || role === "ADMIN";
}

export function isAdminRole(role: string): boolean {
  return role === "ADMIN";
}

/** Require signed-in instructor or admin; otherwise redirect to login or home. */
export async function requireStaff(): Promise<AppUser> {
  const user = await getAppUser();
  if (!user) {
    redirect("/login?next=%2Fadmin");
  }
  if (!isStaffRole(user.role)) {
    redirect("/");
  }
  return user;
}

/** Require ADMIN; instructors are redirected to /admin. */
export async function requireAdmin(): Promise<AppUser> {
  const user = await requireStaff();
  if (!isAdminRole(user.role)) {
    redirect("/admin");
  }
  return user;
}

/** Instructor owns the course, or caller is admin. */
export function canManageCourse(
  user: { id: string; role: string },
  instructorId: string | null | undefined,
): boolean {
  if (isAdminRole(user.role)) return true;
  if (user.role === "INSTRUCTOR" && instructorId === user.id) return true;
  return false;
}

export const ROLE_LABELS: Record<Role, string> = {
  STUDENT: "Estudiante",
  INSTRUCTOR: "Instructor",
  ADMIN: "Admin",
};

export const COURSE_STATUS_LABELS = {
  DRAFT: "Borrador",
  PUBLISHED: "Publicado",
  ARCHIVED: "Archivado",
} as const;

export const LEVEL_LABELS = {
  BEGINNER: "Principiante",
  INTERMEDIATE: "Intermedio",
  ADVANCED: "Avanzado",
} as const;

export const CONTENT_TYPE_LABELS = {
  VIDEO: "Video",
  H5P: "H5P",
  SCORM: "SCORM",
  MODEL3D: "Modelo 3D",
  PDF: "PDF",
  QUIZ: "Quiz",
  CUSTOM: "Otro",
} as const;
