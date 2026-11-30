/**
 * Upsert demo catalog courses into SQLite so Wishlist/Favorite FKs resolve.
 * Demo lessons stay in-memory; only Course rows are needed for list tables.
 */

import { prisma } from "@/lib/prisma";
import { DEMO_COURSES } from "@/lib/demo-data";

let ensured = false;

export async function ensureDemoCoursesInDb(): Promise<void> {
  if (ensured) return;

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
      },
    });
  }

  ensured = true;
}
