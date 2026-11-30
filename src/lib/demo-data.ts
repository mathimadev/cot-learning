/**
 * Rich in-memory catalog for demos without Postgres.
 * Video URLs use public sample assets (replace with Mux/etc. later).
 * Interactive wine courses live in wine-courses.ts and are prepended here.
 */

import { WINE_COURSES } from "@/lib/wine-courses";

export type DemoLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type DemoLesson = {
  id: string;
  slug: string;
  title: string;
  order: number;
  contentType: "VIDEO" | "INTERACTIVE";
  durationSec: number;
  /** Public sample MP4 for HTML5 player stub (empty for INTERACTIVE) */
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
};

const SAMPLES = {
  bunny:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  elephants:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  sintel:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  tears:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  subaru:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  escape:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  fun:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  joyrides:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
} as const;

function lesson(
  id: string,
  slug: string,
  title: string,
  order: number,
  durationSec: number,
  videoUrl: string,
  summary: string,
  isPreview = false,
): DemoLesson {
  return {
    id,
    slug,
    title,
    order,
    contentType: "VIDEO",
    durationSec,
    videoUrl,
    isPreview,
    summary,
  };
}

const LEGACY_DEMO_COURSES: DemoCourse[] = [
  {
    id: "crs_demo_1",
    title: "Fundamentos de aprendizaje digital",
    slug: "fundamentos-aprendizaje-digital",
    description:
      "Introducción a la plataforma COT Learning: ritmo flexible, progreso persistente y contenido multiformato.",
    category: "General",
    level: "BEGINNER",
    durationMin: 45,
    status: "PUBLISHED",
    instructor: "Equipo COT",
    modules: [
      {
        id: "mod_1_1",
        title: "Bienvenida",
        order: 1,
        lessons: [
          lesson(
            "les_1_1_1",
            "que-es-cot-learning",
            "Qué es COT Learning",
            1,
            120,
            SAMPLES.subaru,
            "Recorrido rápido por la propuesta de valor y el catálogo.",
            true,
          ),
          lesson(
            "les_1_1_2",
            "tu-perfil-y-progreso",
            "Tu perfil y el progreso",
            2,
            180,
            SAMPLES.escape,
            "Cómo se guarda el avance y se reanuda entre dispositivos.",
          ),
        ],
      },
      {
        id: "mod_1_2",
        title: "Primeros pasos",
        order: 2,
        lessons: [
          lesson(
            "les_1_2_1",
            "explorar-el-catalogo",
            "Explorar el catálogo",
            1,
            150,
            SAMPLES.fun,
            "Filtros, búsqueda y estados de curso.",
          ),
          lesson(
            "les_1_2_2",
            "completar-tu-primera-leccion",
            "Completar tu primera lección",
            2,
            210,
            SAMPLES.joyrides,
            "Reglas de completitud y el botón Continuar.",
          ),
        ],
      },
    ],
  },
  {
    id: "crs_demo_2",
    title: "Diseño de experiencias interactivas",
    slug: "diseno-experiencias-interactivas",
    description:
      "Cómo estructurar módulos, lecciones y reglas de completitud para contenido H5P, video y 3D.",
    category: "Instrucción",
    level: "INTERMEDIATE",
    durationMin: 75,
    status: "PUBLISHED",
    instructor: "Ana Diseño",
    modules: [
      {
        id: "mod_2_1",
        title: "Arquitectura de un curso",
        order: 1,
        lessons: [
          lesson(
            "les_2_1_1",
            "curso-modulo-leccion",
            "Curso → Módulo → Lección",
            1,
            200,
            SAMPLES.bunny,
            "Jerarquía de contenido y orden pedagógico.",
            true,
          ),
          lesson(
            "les_2_1_2",
            "tipos-de-contenido",
            "Tipos de contenido",
            2,
            240,
            SAMPLES.elephants,
            "Video, H5P, SCORM, 3D y quizzes nativos.",
          ),
        ],
      },
      {
        id: "mod_2_2",
        title: "Reglas de completitud",
        order: 2,
        lessons: [
          lesson(
            "les_2_2_1",
            "definir-reglas",
            "Definir reglas por lección",
            1,
            190,
            SAMPLES.sintel,
            "Porcentaje visto, score mínimo y eventos completed.",
          ),
          lesson(
            "les_2_2_2",
            "evitar-fraude-basico",
            "Antifraude básico",
            2,
            160,
            SAMPLES.tears,
            "No marcar completado solo por saltar al final.",
          ),
        ],
      },
    ],
  },
  {
    id: "crs_demo_3",
    title: "Progreso y diplomas verificables",
    slug: "progreso-diplomas-verificables",
    description:
      "Modelo de progreso granular, reanudación multi-dispositivo y emisión de diplomas con QR.",
    category: "Producto",
    level: "ADVANCED",
    durationMin: 60,
    status: "PUBLISHED",
    instructor: "Luis Producto",
    modules: [
      {
        id: "mod_3_1",
        title: "Tracking unificado",
        order: 1,
        lessons: [
          lesson(
            "les_3_1_1",
            "learning-event-schema",
            "Learning Event Schema",
            1,
            220,
            SAMPLES.sintel,
            "Contrato único de eventos inspirado en xAPI.",
            true,
          ),
          lesson(
            "les_3_1_2",
            "reanudacion-y-conflictos",
            "Reanudación y conflictos",
            2,
            170,
            SAMPLES.bunny,
            "Última posición, timestamp de servidor e idempotencia.",
          ),
        ],
      },
      {
        id: "mod_3_2",
        title: "Diplomas",
        order: 2,
        lessons: [
          lesson(
            "les_3_2_1",
            "emision-automatica",
            "Emisión automática",
            1,
            140,
            SAMPLES.elephants,
            "PDF, ID único y página /verify.",
          ),
        ],
      },
    ],
  },
  {
    id: "crs_demo_4",
    title: "Video y calidad de reproducción",
    slug: "video-y-calidad-de-reproduccion",
    description:
      "Buenas prácticas para VOD en LATAM: formatos, subtítulos y experiencia del player.",
    category: "Medios",
    level: "INTERMEDIATE",
    durationMin: 55,
    status: "PUBLISHED",
    instructor: "Sofía Medios",
    modules: [
      {
        id: "mod_4_1",
        title: "Player shell",
        order: 1,
        lessons: [
          lesson(
            "les_4_1_1",
            "anatomia-del-player",
            "Anatomía del player",
            1,
            130,
            SAMPLES.subaru,
            "Controles, progreso y accesibilidad básica.",
            true,
          ),
          lesson(
            "les_4_1_2",
            "guardar-progreso",
            "Guardar progreso cada N segundos",
            2,
            155,
            SAMPLES.escape,
            "Autosave, pause flush y cola local.",
          ),
          lesson(
            "les_4_1_3",
            "proveedores-vod",
            "Proveedores VOD (visión)",
            3,
            180,
            SAMPLES.fun,
            "Mux, Cloudflare Stream y abstracción de proveedor.",
          ),
        ],
      },
    ],
  },
  {
    id: "crs_demo_5",
    title: "Backoffice para instructores",
    slug: "backoffice-para-instructores",
    description:
      "Crear borradores, publicar cursos y revisar el avance de los alumnos (visión de producto).",
    category: "Instrucción",
    level: "BEGINNER",
    durationMin: 40,
    status: "PUBLISHED",
    instructor: "Equipo COT",
    modules: [
      {
        id: "mod_5_1",
        title: "Publicar un curso",
        order: 1,
        lessons: [
          lesson(
            "les_5_1_1",
            "borrador-a-publicado",
            "De borrador a publicado",
            1,
            110,
            SAMPLES.joyrides,
            "Estados DRAFT / PUBLISHED / ARCHIVED.",
            true,
          ),
          lesson(
            "les_5_1_2",
            "ordenar-modulos",
            "Ordenar módulos y lecciones",
            2,
            125,
            SAMPLES.tears,
            "Orden estable y versionado del curso.",
          ),
        ],
      },
    ],
  },
];

/** Wine interactive courses first, then platform demos. */
export const DEMO_COURSES: DemoCourse[] = [
  ...WINE_COURSES,
  ...LEGACY_DEMO_COURSES,
];

export const DEMO_CATEGORIES = [
  ...new Set(DEMO_COURSES.map((c) => c.category)),
].sort();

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
