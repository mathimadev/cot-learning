/**
 * Catalog access — demo catalog is source of truth for MVP course cards;
 * Prisma rows are synced via ensureDemoCoursesInDb for list FKs.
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
  comingSoon?: boolean;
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
    comingSoon: Boolean(c.comingSoon),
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
  if (process.env.DATABASE_URL) {
    try {
      const { ensureDemoCoursesInDb } = await import("@/lib/ensure-demo-courses");
      await ensureDemoCoursesInDb();
    } catch {
      // fall through to in-memory catalog
    }
  }
  return filterDemoCourses(filters);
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
