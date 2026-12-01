/**
 * In-memory catalog for demos / MVP without full CMS content.
 * Only España (Viticultura) is a full interactive course; the rest are cards.
 */

import { WINE_COURSES } from "@/lib/wine-courses";
import {
  CATALOG_CATEGORY_ORDER,
  FEATURED_COURSE_SLUG,
  type CatalogCategory,
} from "@/lib/catalog-categories";

export type DemoLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type DemoLesson = {
  id: string;
  slug: string;
  title: string;
  order: number;
  contentType: "VIDEO" | "INTERACTIVE";
  durationSec: number;
  /** Public sample MP4 for HTML5 player stub (empty for INTERACTIVE / coming soon) */
  videoUrl: string;
  isPreview: boolean;
  summary: string;
};

export type DemoModule = {
  id: string;
  title: string;
  order: number;
  lessons: DemoLesson[];
};

export type DemoCourse = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: DemoLevel;
  durationMin: number;
  status: "PUBLISHED";
  instructor: string;
  modules: DemoModule[];
  /** Catalog card only — no playable lessons yet */
  comingSoon?: boolean;
};

function placeholder(
  id: string,
  slug: string,
  title: string,
  description: string,
  category: CatalogCategory,
  durationMin = 45,
): DemoCourse {
  return {
    id,
    title,
    slug,
    description,
    category,
    level: "BEGINNER",
    durationMin,
    status: "PUBLISHED",
    instructor: "Escuela COT",
    comingSoon: true,
    modules: [],
  };
}

const PLACEHOLDER_COURSES: DemoCourse[] = [
  placeholder(
    "crs_eno_rioja",
    "espana-rioja-ribera-priorat",
    "España: Rioja, Ribera y Priorat",
    "Recorrido por tres denominaciones icónicas: estilos, terroir y lectura de etiqueta.",
    "Enología",
    60,
  ),
  placeholder(
    "crs_vit_precision",
    "viticultura-de-precision",
    "Viticultura de precisión",
    "Sensores, datos de parcela y decisiones de manejo en el viñedo moderno.",
    "Viticultura",
    50,
  ),
  placeholder(
    "crs_vit_maridaje",
    "diseno-de-maridaje",
    "Diseño de Maridaje",
    "Principios para armonizar vino y cocina desde la mesa y la carta.",
    "Viticultura",
    40,
  ),
  placeholder(
    "crs_vit_sommelier",
    "el-rol-del-sommelier",
    "El rol del Sommelier",
    "Servicio, narrativa y criterio profesional en sala.",
    "Viticultura",
    45,
  ),
  placeholder(
    "crs_dest_whisky",
    "whisky",
    "Whisky",
    "Orígenes, estilos y cata de whiskies del mundo.",
    "Destilados y espirituosos",
    55,
  ),
  placeholder(
    "crs_dest_ron",
    "ron-y-cachaca",
    "Ron y cachaça",
    "Caña, envejecimiento y perfiles de ron y cachaça.",
    "Destilados y espirituosos",
    50,
  ),
  placeholder(
    "crs_dest_tequila",
    "tequila-y-mezcal",
    "Tequila y mezcal",
    "Agave, denominaciones y rituales de servicio.",
    "Destilados y espirituosos",
    50,
  ),
  placeholder(
    "crs_mix_fund",
    "fundamentos-de-mixologia",
    "Fundamentos",
    "Técnica básica, herramientas y estructura de un cóctel.",
    "Mixología",
    40,
  ),
  placeholder(
    "crs_mix_eq",
    "equilibrio-sensorial",
    "Equilibrio sensorial",
    "Dulzor, acidez, amargor y textura en la barra.",
    "Mixología",
    40,
  ),
  placeholder(
    "crs_mix_autor",
    "cocteles-de-autor",
    "Cócteles de autor",
    "Creatividad, firma y consistencia en la carta.",
    "Mixología",
    45,
  ),
  placeholder(
    "crs_srv_excel",
    "excelencia-en-el-servicio",
    "Excelencia",
    "Estándares de servicio y experiencia del comensal.",
    "Servicio y hospitalidad",
    35,
  ),
  placeholder(
    "crs_srv_com",
    "comunicacion-y-quejas",
    "Comunicación y quejas",
    "Escucha activa, recuperación de servicio y tono profesional.",
    "Servicio y hospitalidad",
    35,
  ),
  placeholder(
    "crs_srv_proto",
    "protocolos-de-servicio",
    "Protocolos",
    "Secuencias, mesa y hospitalidad protocolaria.",
    "Servicio y hospitalidad",
    35,
  ),
  {
    id: "crs_admin_barras_ia",
    title: "Administración de Barras asistido por inteligencia artificial",
    slug: FEATURED_COURSE_SLUG,
    description:
      "Operación de barra con apoyo de IA: costos, carta, turnos y calidad de servicio. Próximamente contenido completo.",
    category: "Servicio y hospitalidad",
    level: "INTERMEDIATE",
    durationMin: 90,
    status: "PUBLISHED",
    instructor: "Escuela COT · Hospitalidad",
    comingSoon: true,
    modules: [],
  },
];

/** Interactive España first within Viticultura; placeholders + featured card. */
export const DEMO_COURSES: DemoCourse[] = [
  ...WINE_COURSES,
  ...PLACEHOLDER_COURSES,
];

export const DEMO_CATEGORIES = [...CATALOG_CATEGORY_ORDER];

export const DEMO_LEVELS: DemoLevel[] = [
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
];

export function flattenLessons(course: DemoCourse): DemoLesson[] {
  return course.modules
    .slice()
    .sort((a, b) => a.order - b.order)
    .flatMap((m) => m.lessons.slice().sort((a, b) => a.order - b.order));
}

export function findCourse(slug: string): DemoCourse | undefined {
  return DEMO_COURSES.find((c) => c.slug === slug);
}

export function findLesson(
  courseSlug: string,
  lessonSlug: string,
): { course: DemoCourse; module: DemoModule; lesson: DemoLesson } | null {
  const course = findCourse(courseSlug);
  if (!course) return null;
  for (const mod of course.modules) {
    const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
    if (lesson) return { course, module: mod, lesson };
  }
  return null;
}

export function nextLesson(
  course: DemoCourse,
  lessonId: string,
): DemoLesson | null {
  const all = flattenLessons(course);
  const idx = all.findIndex((l) => l.id === lessonId);
  if (idx < 0 || idx >= all.length - 1) return null;
  return all[idx + 1] ?? null;
}

export function courseProgressPct(
  course: DemoCourse,
  completedLessonIds: Set<string>,
): number {
  const all = flattenLessons(course);
  if (all.length === 0) return 0;
  const done = all.filter((l) => completedLessonIds.has(l.id)).length;
  return Math.round((done / all.length) * 100);
}

export function coursesByCategory(category: string): DemoCourse[] {
  return DEMO_COURSES.filter((c) => c.category === category);
}
