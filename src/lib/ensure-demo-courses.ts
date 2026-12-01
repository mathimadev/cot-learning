/**
 * Upsert catalog courses into DB so Wishlist/Favorite FKs resolve.
 * Archives any previously published courses that are no longer in DEMO_COURSES
 * (removes Aragón, legacy demos, etc. from the live catalog).
 */

import { prisma } from "@/lib/prisma";
import { DEMO_COURSES } from "@/lib/demo-data";

let ensured = false;

export async function ensureDemoCoursesInDb(): Promise<void> {
  if (ensured) return;

  const keepIds = new Set(DEMO_COURSES.map((c) => c.id));

  for (const course of DEMO_COURSES) {
    await prisma.course.upsert({
      where: { id: course.id },
      create: {
        id: course.id,
        title: course.title,
        slug: course.slug,
        description: course.description,
        status: "PUBLISHED",
        level: course.level,
        category: course.category,
        durationMin: course.durationMin,
        publishedAt: new Date(),
      },
      update: {
        title: course.title,
        slug: course.slug,
        description: course.description,
        status: "PUBLISHED",
        level: course.level,
        category: course.category,
        durationMin: course.durationMin,
        publishedAt: new Date(),
      },
    });
  }

  // Unpublish everything not in the current catalog keep-list.
  const published = await prisma.course.findMany({
    where: { status: "PUBLISHED" },
    select: { id: true },
  });
  const toArchive = published.filter((r) => !keepIds.has(r.id)).map((r) => r.id);
  if (toArchive.length > 0) {
    await prisma.course.updateMany({
      where: { id: { in: toArchive } },
      data: { status: "ARCHIVED" },
    });
  }

  ensured = true;
}
