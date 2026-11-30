/**
 * Catalog data access with an in-memory demo fallback when Postgres is empty
 * or unavailable. Replace seed data once migrations + seed run against a DB.
 */

export type CatalogCourse = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  durationMin: number;
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
};

export const DEMO_COURSES: CatalogCourse[] = [
  {
    id: "crs_demo_1",
    title: "Fundamentos de aprendizaje digital",
    slug: "fundamentos-aprendizaje-digital",
    description:
      "Introducción a la plataforma COT Learning: ritmo flexible, progreso persistente y contenido multiformato.",
    category: "General",
    level: "BEGINNER",
    durationMin: 90,
    status: "PUBLISHED",
  },
  {
    id: "crs_demo_2",
    title: "Diseño de experiencias interactivas",
    slug: "diseno-experiencias-interactivas",
    description:
      "Cómo estructurar módulos, lecciones y reglas de completitud para contenido H5P, video y 3D.",
    category: "Instrucción",
    level: "INTERMEDIATE",
    durationMin: 180,
    status: "PUBLISHED",
  },
  {
    id: "crs_demo_3",
    title: "Progreso y diplomas verificables",
    slug: "progreso-diplomas-verificables",
    description:
      "Modelo de progreso granular, reanudación multi-dispositivo y emisión de diplomas con QR.",
    category: "Producto",
    level: "ADVANCED",
    durationMin: 120,
    status: "PUBLISHED",
  },
];

export async function listPublishedCourses(): Promise<CatalogCourse[]> {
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
      return DEMO_COURSES;
    }
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      description: r.description ?? "",
      category: r.category ?? "General",
      level: r.level,
      durationMin: r.durationMin ?? 0,
      status: r.status,
    }));
  } catch {
    // No DB yet — foundation shell uses demo catalog.
    return DEMO_COURSES;
  }
}

export async function getCourseBySlug(
  slug: string,
): Promise<CatalogCourse | null> {
  const courses = await listPublishedCourses();
  return courses.find((c) => c.slug === slug) ?? null;
}
