/**
 * Wishlist + favorites (PRD E4) backed by Prisma/SQLite.
 * Requires Auth.js session user id; guests must sign in first.
 */

import { prisma } from "@/lib/prisma";
import { DEMO_COURSES } from "@/lib/demo-data";
import { ensureDemoCoursesInDb } from "@/lib/ensure-demo-courses";
import {
  COURSE_STATUS_LABEL,
  getCourseLearningStatus,
  type CourseLearningStatus,
} from "@/lib/course-status";
import type { CatalogCourse } from "@/lib/catalog";

export type ListKind = "wishlist" | "favorites";

export type ListedCourse = CatalogCourse & {
  listCreatedAt: string;
  learningStatus: CourseLearningStatus;
  learningStatusLabel: string;
  inWishlist: boolean;
  inFavorites: boolean;
};

function demoToCatalog(courseId: string): CatalogCourse | null {
  const c = DEMO_COURSES.find((d) => d.id === courseId);
  if (!c) return null;
  return {
    id: c.id,
    title: c.title,
    slug: c.slug,
    description: c.description,
    category: c.category,
    level: c.level,
    durationMin: c.durationMin,
    status: c.status,
    instructor: c.instructor,
    lessonCount: c.modules.reduce((n, m) => n + m.lessons.length, 0),
    comingSoon: Boolean(c.comingSoon),
  };
}

export async function getListMembership(
  userId: string,
  courseId: string,
): Promise<{ inWishlist: boolean; inFavorites: boolean }> {
  const [wish, fav] = await Promise.all([
    prisma.wishlistItem.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    }),
    prisma.favorite.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    }),
  ]);
  return { inWishlist: Boolean(wish), inFavorites: Boolean(fav) };
}

export async function getMembershipMap(
  userId: string,
  courseIds: string[],
): Promise<Map<string, { inWishlist: boolean; inFavorites: boolean }>> {
  if (courseIds.length === 0) return new Map();

  const [wishes, favs] = await Promise.all([
    prisma.wishlistItem.findMany({
      where: { userId, courseId: { in: courseIds } },
      select: { courseId: true },
    }),
    prisma.favorite.findMany({
      where: { userId, courseId: { in: courseIds } },
      select: { courseId: true },
    }),
  ]);

  const wishSet = new Set(wishes.map((w) => w.courseId));
  const favSet = new Set(favs.map((f) => f.courseId));
  const map = new Map<string, { inWishlist: boolean; inFavorites: boolean }>();
  for (const id of courseIds) {
    map.set(id, {
      inWishlist: wishSet.has(id),
      inFavorites: favSet.has(id),
    });
  }
  return map;
}

async function assertKnownCourse(courseId: string): Promise<boolean> {
  await ensureDemoCoursesInDb();
  if (DEMO_COURSES.some((c) => c.id === courseId)) return true;
  const row = await prisma.course.findUnique({
    where: { id: courseId },
    select: { id: true },
  });
  return Boolean(row);
}

export async function addToList(
  kind: ListKind,
  userId: string,
  courseId: string,
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const known = await assertKnownCourse(courseId);
  if (!known) {
    return { ok: false, error: "Curso no encontrado", status: 404 };
  }

  if (kind === "wishlist") {
    await prisma.wishlistItem.upsert({
      where: { userId_courseId: { userId, courseId } },
      create: { userId, courseId },
      update: {},
    });
  } else {
    await prisma.favorite.upsert({
      where: { userId_courseId: { userId, courseId } },
      create: { userId, courseId },
      update: {},
    });
  }
  return { ok: true };
}

export async function removeFromList(
  kind: ListKind,
  userId: string,
  courseId: string,
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  if (kind === "wishlist") {
    await prisma.wishlistItem.deleteMany({ where: { userId, courseId } });
  } else {
    await prisma.favorite.deleteMany({ where: { userId, courseId } });
  }
  return { ok: true };
}

export async function listCoursesForUser(
  kind: ListKind,
  userId: string,
): Promise<ListedCourse[]> {
  await ensureDemoCoursesInDb();

  const rows =
    kind === "wishlist"
      ? await prisma.wishlistItem.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
          select: { courseId: true, createdAt: true },
        })
      : await prisma.favorite.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
          select: { courseId: true, createdAt: true },
        });

  const membership = await getMembershipMap(
    userId,
    rows.map((r) => r.courseId),
  );

  const out: ListedCourse[] = [];
  for (const row of rows) {
    const base = demoToCatalog(row.courseId);
    if (!base) continue;
    const learningStatus = getCourseLearningStatus(userId, row.courseId);
    const flags = membership.get(row.courseId) ?? {
      inWishlist: kind === "wishlist",
      inFavorites: kind === "favorites",
    };
    out.push({
      ...base,
      listCreatedAt: row.createdAt.toISOString(),
      learningStatus,
      learningStatusLabel: COURSE_STATUS_LABEL[learningStatus],
      inWishlist: flags.inWishlist,
      inFavorites: flags.inFavorites,
    });
  }
  return out;
}
