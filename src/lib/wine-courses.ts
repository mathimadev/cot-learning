/**
 * Interactive wine courses: Aragón + España · Andalucía.
 * Content cleaned from OCR source markdown in Project store.
 */

import type { DemoCourse, DemoLesson } from "@/lib/demo-data";
import {
  ARAGON_COURSE_ID,
  ARAGON_LESSONS,
  ARAGON_EXAM,
} from "@/lib/wine-content-aragon";
import {
  ANDALUCIA_COURSE_ID,
  ANDALUCIA_LESSONS,
  ANDALUCIA_EXAM,
} from "@/lib/wine-content-andalucia";
import type {
  CourseExam,
  InteractiveLessonContent,
  WineTheme,
} from "@/lib/wine-types";

const CONTENT_BY_LESSON = new Map<string, InteractiveLessonContent>();
for (const lesson of [...ARAGON_LESSONS, ...ANDALUCIA_LESSONS]) {
  CONTENT_BY_LESSON.set(lesson.lessonId, lesson);
}

function interactiveLesson(
  id: string,
  slug: string,
  title: string,
  order: number,
  durationSec: number,
  summary: string,
  isPreview = false,
): DemoLesson {
  return {
    id,
    slug,
    title,
    order,
    contentType: "INTERACTIVE",
    durationSec,
    videoUrl: "",
    isPreview,
    summary,
  };
}

export const WINE_COURSES: DemoCourse[] = [
  {
    id: ARAGON_COURSE_ID,
    title: "Aragón",
    slug: "aragon-vinos",
    description:
      "Recorrido interactivo por Somontano, Campo de Borja, Calatayud y Cariñena: historia, terroir, variedades y estilos. Incluye narración, ilustraciones y examen final con diploma.",
    category: "Enología",
    level: "INTERMEDIATE",
    durationMin: 55,
    status: "PUBLISHED",
    instructor: "Escuela COT · Enología",
    modules: [
      {
        id: "mod_aragon_1",
        title: "Panorama",
        order: 1,
        lessons: [
          interactiveLesson(
            "les_aragon_intro",
            "introduccion-aragon",
            "Introducción a Aragón vinícola",
            1,
            360,
            "Cuatro D.O., clima y mapa mental de la región.",
            true,
          ),
        ],
      },
      {
        id: "mod_aragon_2",
        title: "Denominaciones",
        order: 2,
        lessons: [
          interactiveLesson(
            "les_aragon_somontano",
            "somontano",
            "D.O. Somontano",
            1,
            480,
            "Orígenes romanos, Pirineos, Macabeo y Moristel.",
          ),
          interactiveLesson(
            "les_aragon_borja",
            "campo-de-borja",
            "D.O. Campo de Borja",
            2,
            480,
            "Monasterio de Veruela, Garnacha y mercados exportadores.",
          ),
          interactiveLesson(
            "les_aragon_calatayud",
            "calatayud",
            "D.O. Calatayud",
            3,
            420,
            "Garnacha predominante, rosados y tintos de clima duro.",
          ),
          interactiveLesson(
            "les_aragon_carinena",
            "carinena",
            "D.O. Cariñena",
            4,
            420,
            "Ferrocarril, cuerpo y densidad de los tintos.",
          ),
        ],
      },
    ],
  },
  {
    id: ANDALUCIA_COURSE_ID,
    title: "España · Andalucía",
    slug: "espana-andalucia-vinos",
    description:
      "Mapa y clasificaciones de España, crianza (Origen a Gran Reserva) y deep dive andaluz: Montilla-Moriles, Condado de Huelva, Jerez-Manzanilla y Málaga. Examen final con diploma.",
    category: "Enología",
    level: "INTERMEDIATE",
    durationMin: 70,
    status: "PUBLISHED",
    instructor: "Escuela COT · Enología",
    modules: [
      {
        id: "mod_and_1",
        title: "España",
        order: 1,
        lessons: [
          interactiveLesson(
            "les_es_mapa",
            "mapa-y-denominaciones",
            "Mapa y denominaciones",
            1,
            420,
            "Límites, V.C.P.R.D. y regiones vinícolas.",
            true,
          ),
          interactiveLesson(
            "les_es_crianza",
            "crianza-origen-gran-reserva",
            "Crianza: Origen a Gran Reserva",
            2,
            480,
            "Tiempos legales de barrica y botella.",
          ),
        ],
      },
      {
        id: "mod_and_2",
        title: "Andalucía",
        order: 2,
        lessons: [
          interactiveLesson(
            "les_and_montilla",
            "montilla-moriles",
            "Montilla-Moriles",
            1,
            420,
            "Pedro Ximénez y estilos tipo jerez.",
          ),
          interactiveLesson(
            "les_and_huelva",
            "condado-de-huelva",
            "Condado de Huelva",
            2,
            360,
            "Guadalquivir, Zalema y tradición atlántica.",
          ),
          interactiveLesson(
            "les_and_jerez",
            "jerez-manzanilla",
            "Jerez y Manzanilla",
            3,
            600,
            "Albariza, flor, solera y estilos clásicos.",
          ),
          interactiveLesson(
            "les_and_malaga",
            "malaga",
            "D.O. Málaga",
            4,
            360,
            "Moscatel, asoleo y vinos de postre.",
          ),
        ],
      },
    ],
  },
];

export const WINE_EXAMS: CourseExam[] = [ARAGON_EXAM, ANDALUCIA_EXAM];

export const WINE_COURSE_IDS = new Set(WINE_COURSES.map((c) => c.id));

export function isWineCourse(courseId: string): boolean {
  return WINE_COURSE_IDS.has(courseId);
}

export function getInteractiveContent(
  lessonId: string,
): InteractiveLessonContent | null {
  return CONTENT_BY_LESSON.get(lessonId) ?? null;
}

export function getExamForCourse(courseId: string): CourseExam | null {
  return WINE_EXAMS.find((e) => e.courseId === courseId) ?? null;
}

export function wineThemeForCourse(courseId: string): WineTheme {
  return courseId === ARAGON_COURSE_ID ? "aragon" : "andalucia";
}

export function examHref(courseSlug: string): string {
  return `/learn/${courseSlug}/examen`;
}
