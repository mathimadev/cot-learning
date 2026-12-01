import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { findCourse } from "@/lib/demo-data";
import {
  getExamForCourse,
  isWineCourse,
  wineThemeForCourse,
} from "@/lib/wine-courses";
import { canAccessCatalog } from "@/lib/entitlement";
import { getAppUser } from "@/lib/session";
import { lessonsCompletedForCourse } from "@/lib/course-status";
import { getExamAttempt } from "@/lib/exam-store";
import { CourseExamPlayer } from "@/components/course-exam";

type Props = {
  params: Promise<{ courseSlug: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { courseSlug } = await params;
  const course = findCourse(courseSlug);
  return { title: course ? `Examen · ${course.title}` : "Examen" };
}

async function ExamBody({ params }: Props) {
  await connection();
  const { courseSlug } = await params;
  const course = findCourse(courseSlug);
  if (!course || !isWineCourse(course.id)) notFound();

  const exam = getExamForCourse(course.id);
  if (!exam) notFound();

  const user = await getAppUser();
  const unlocked = canAccessCatalog(
    user ? { id: user.id, role: user.role } : null,
  );

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <h1 className="font-[family-name:var(--font-body)] text-2xl text-[var(--ink)]">
          Examen bloqueado
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para presentar el examen y obtener tu diploma.
        </p>
        <Link
          href="/login"
          className="btn-gray mt-6 inline-flex rounded-md px-4 py-2 text-sm font-semibold text-white"
        >
          Entrar / registrarse
        </Link>
      </div>
    );
  }

  const lessonsDone = user
    ? lessonsCompletedForCourse(user.id, course.id)
    : false;
  const attempt = user ? getExamAttempt(user.id, course.id) : null;

  return (
    <CourseExamPlayer
      exam={exam}
      courseSlug={course.slug}
      courseTitle={course.title}
      theme={wineThemeForCourse(course.id)}
      lessonsDone={lessonsDone}
      alreadyPassed={Boolean(attempt?.passed)}
      priorScore={attempt?.scorePct ?? null}
      category={course.category}
    />
  );
}

export default function ExamPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="p-8 text-[var(--muted)]">Cargando examen…</p>}>
      <ExamBody params={params} />
    </Suspense>
  );
}
