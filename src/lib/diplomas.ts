/**
 * Certificate (diploma) issuance for course completion (Epic E6 / CRT).
 * Demo rule: all lessons in a DEMO_COURSES course marked completed.
 */

import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { DEMO_COURSES } from "@/lib/demo-data";
import { ensureDemoCoursesInDb } from "@/lib/ensure-demo-courses";
import { getCourseLearningStatus } from "@/lib/course-status";
import { isWineCourse } from "@/lib/wine-courses";
import { hasPassedExam } from "@/lib/exam-store";

export type DiplomaView = {
  id: string;
  verificationCode: string;
  issuedName: string;
  issuedAt: Date;
  revokedAt: Date | null;
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  instructor: string | null;
};

function generateVerificationCode(): string {
  const hex = randomBytes(4).toString("hex").toUpperCase();
  return `COT-${hex.slice(0, 4)}-${hex.slice(4)}`;
}

export function resolveRecipientName(user: {
  certificateName: string | null;
  name: string | null;
  email: string;
}): string {
  const cert = user.certificateName?.trim();
  if (cert) return cert;
  const name = user.name?.trim();
  if (name) return name;
  return user.email.split("@")[0] || "Estudiante";
}

export function publicAppOrigin(): string {
  const raw =
    process.env.AUTH_URL ||
    process.env.NEXTAUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export function verificationUrl(code: string): string {
  return `${publicAppOrigin()}/verify/${encodeURIComponent(code)}`;
}

function toView(
  row: {
    id: string;
    verificationCode: string;
    issuedName: string;
    issuedAt: Date;
    revokedAt: Date | null;
    courseId: string;
  },
): DiplomaView {
  const demo = DEMO_COURSES.find((c) => c.id === row.courseId);
  return {
    id: row.id,
    verificationCode: row.verificationCode,
    issuedName: row.issuedName,
    issuedAt: row.issuedAt,
    revokedAt: row.revokedAt,
    courseId: row.courseId,
    courseTitle: demo?.title ?? "Curso",
    courseSlug: demo?.slug ?? row.courseId,
    instructor: demo?.instructor ?? null,
  };
}

/**
 * Idempotent: one certificate per user+course.
 * No-ops for anonymous demo bucket or incomplete courses.
 */
export async function maybeIssueCertificate(
  userId: string,
  courseId: string,
): Promise<DiplomaView | null> {
  if (!userId || userId === "usr_anon") return null;
  if (getCourseLearningStatus(userId, courseId) !== "COMPLETED") return null;
  // Wine interactive courses: diploma only after exam pass (≥70%)
  if (isWineCourse(courseId) && !hasPassedExam(userId, courseId)) return null;

  const existing = await prisma.certificate.findUnique({
    where: { userId_courseId: { userId, courseId } },
  });
  if (existing) return toView(existing);

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return null;

  await ensureDemoCoursesInDb();

  try {
    const created = await prisma.certificate.create({
      data: {
        userId,
        courseId,
        verificationCode: generateVerificationCode(),
        issuedName: resolveRecipientName(user),
      },
    });
    return toView(created);
  } catch {
    // Race: unique(userId, courseId) — return winner
    const again = await prisma.certificate.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    return again ? toView(again) : null;
  }
}

export async function listDiplomasForUser(
  userId: string,
): Promise<DiplomaView[]> {
  const rows = await prisma.certificate.findMany({
    where: { userId },
    orderBy: { issuedAt: "desc" },
  });
  return rows.map(toView);
}

export async function getDiplomaByCode(
  code: string,
): Promise<DiplomaView | null> {
  const trimmed = code.trim();
  if (!trimmed) return null;

  const byCode = await prisma.certificate.findUnique({
    where: { verificationCode: trimmed },
  });
  if (byCode) return toView(byCode);

  // Also accept internal cuid for /verify/{id}
  const byId = await prisma.certificate.findUnique({
    where: { id: trimmed },
  });
  return byId ? toView(byId) : null;
}

export async function getDiplomaForUser(
  userId: string,
  codeOrId: string,
): Promise<DiplomaView | null> {
  const diploma = await getDiplomaByCode(codeOrId);
  if (!diploma) return null;
  const row = await prisma.certificate.findFirst({
    where: {
      userId,
      OR: [{ id: diploma.id }, { verificationCode: diploma.verificationCode }],
    },
  });
  return row ? toView(row) : null;
}
