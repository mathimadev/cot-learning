/**
 * Catalog access — demo data first; Prisma when a real DB has published rows.
 */

import {
  DEMO_COURSES,
  DEMO_CATEGORIES,
  DEMO_LEVELS,
  findCourse,
  findLesson,
  flattenLessons,
  type DemoCourse,
  type DemoLevel,
  type DemoLesson,
} from "@/lib/demo-data";

export type CatalogCourse = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: DemoLevel;
  durationMin: number;
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
  instructor?: string;
  lessonCount?: number;
};

export type CatalogFilters = {
  q?: string;
  category?: string;
  level?: DemoLevel | "";
};

export { DEMO_CATEGORIES, DEMO_LEVELS, findCourse, findLesson, flattenLessons };
export type { DemoCourse, DemoLesson };

function toCatalogCourse(c: DemoCourse): CatalogCourse {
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
    lessonCount: flattenLessons(c).length,
  };
}

export function filterDemoCourses(filters: CatalogFilters = {}): CatalogCourse[] {
  const q = filters.q?.trim().toLowerCase() ?? "";
  return DEMO_COURSES.filter((c) => {
    if (filters.category && c.category !== filters.category) return false;
    if (filters.level && c.level !== filters.level) return false;
    if (!q) return true;
    const hay = `${c.title} ${c.description} ${c.category} ${c.instructor}`.toLowerCase();
    return hay.includes(q);
  }).map(toCatalogCourse);
}

export async function listPublishedCourses(
  filters: CatalogFilters = {},
): Promise<CatalogCourse[]> {
  if (!process.env.DATABASE_URL) {
    return filterDemoCourses(filters);
  }
  try {
    const { prisma } = await import("@/lib/prisma");
    const rows = await prisma.course.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { title: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        category: true,
        level: true,
        durationMin: true,
        status: true,
      },
    });
    if (rows.length === 0) {
      return filterDemoCourses(filters);
    }
    let mapped = rows.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      description: r.description ?? "",
      category: r.category ?? "General",
      level: r.level as DemoLevel,
      durationMin: r.durationMin ?? 0,
      status: r.status as CatalogCourse["status"],
    }));
    const q = filters.q?.trim().toLowerCase() ?? "";
    if (filters.category) {
      mapped = mapped.filter((c) => c.category === filters.category);
    }
    if (filters.level) {
      mapped = mapped.filter((c) => c.level === filters.level);
    }
    if (q) {
      mapped = mapped.filter((c) =>
        `${c.title} ${c.description} ${c.category}`.toLowerCase().includes(q),
      );
    }
    return mapped;
  } catch {
    return filterDemoCourses(filters);
  }
}

export async function getCourseBySlug(
  slug: string,
): Promise<CatalogCourse | null> {
  const demo = findCourse(slug);
  if (demo) return toCatalogCourse(demo);
  const courses = await listPublishedCourses();
  return courses.find((c) => c.slug === slug) ?? null;
}

export function getDemoCourseDetail(slug: string): DemoCourse | null {
  return findCourse(slug) ?? null;
}
