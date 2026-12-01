import type { CSSProperties } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDemoCourseDetail, flattenLessons } from "@/lib/catalog";
import { canAccessCatalog } from "@/lib/entitlement";
import { getAppUser } from "@/lib/session";
import { listProgressForUser } from "@/lib/progress-store";
import { getListMembership } from "@/lib/lists";
import { CourseListActions } from "@/components/course-list-actions";
import { examHref, isWineCourse } from "@/lib/wine-courses";
import { lessonsCompletedForCourse } from "@/lib/course-status";
import { getExamAttempt } from "@/lib/exam-store";
import { categoryGradient } from "@/lib/catalog-categories";

type Props = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = getDemoCourseDetail(slug);
  return { title: course?.title ?? "Curso" };
}

async function CourseDetailBody({ params }: Props) {
  await connection();
  const { slug } = await params;
  const course = getDemoCourseDetail(slug);
  if (!course) notFound();

  const user = await getAppUser();
  const entitlementUser = user ? { id: user.id, role: user.role } : null;
  const unlocked = canAccessCatalog(entitlementUser);
  const lessons = flattenLessons(course);
  const progressRows = user ? listProgressForUser(user.id) : [];
  const completed = new Set(
    progressRows.filter((r) => r.completed).map((r) => r.lessonId),
  );
  const inProgress = progressRows
    .filter((r) => r.courseId === course.id && !r.completed && r.progress > 0)
    .sort((a, b) => b.progress - a.progress)[0];
  const continueLesson =
    lessons.find((l) => l.id === inProgress?.lessonId) ??
    lessons.find((l) => !completed.has(l.id)) ??
    lessons[0];
  const membership = user
    ? await getListMembership(user.id, course.id)
    : { inWishlist: false, inFavorites: false as boolean };
  const wine = isWineCourse(course.id);
  const comingSoon = Boolean(course.comingSoon) || lessons.length === 0;
  const allLessonsDone = user
    ? lessonsCompletedForCourse(user.id, course.id)
    : false;
  const examPassed = user
    ? Boolean(getExamAttempt(user.id, course.id)?.passed)
    : false;
  const tint = categoryGradient(course.category);
  const catStyle = {
    "--cat-from": tint.from,
    "--cat-to": tint.to,
  } as CSSProperties;

  return (
    <>
      <Link
        href="/#catalog"
        className="text-sm text-[var(--muted)] hover:text-[var(--ink)]"
      >
        ← Catálogo
      </Link>
      <p
        className="mt-6 text-xs font-medium uppercase tracking-wider"
        style={{ color: tint.from }}
      >
        {course.category}
        {course.instructor ? ` · ${course.instructor}` : ""}
        {wine ? " · interactivo + examen" : ""}
        {comingSoon ? " · próximamente" : ""}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-body)] text-4xl tracking-tight text-[var(--ink)]">
        {course.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
        {course.description}
      </p>
      <p className="mt-4 text-sm text-[var(--muted)]">
        {course.durationMin} min
        {!comingSoon ? ` · ${lessons.length} lecciones` : ""}
        {wine ? " · diploma con examen ≥70%" : ""}
      </p>

      <CourseListActions
        courseId={course.id}
        signedIn={Boolean(user)}
        initialInWishlist={membership.inWishlist}
        returnTo={`/catalog/${course.slug}`}
      />

      {comingSoon ? (
        <div className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="font-medium text-[var(--ink)]">Próximamente</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Este curso está en el catálogo como avance. El contenido interactivo
            se publicará pronto.
          </p>
        </div>
      ) : null}

      {unlocked && !comingSoon && continueLesson ? (
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/learn/${course.slug}/${continueLesson.slug}`}
            className="btn-cat inline-flex rounded-md px-5 py-2.5 text-sm font-semibold text-white"
            style={catStyle}
          >
            Continuar · {continueLesson.title}
          </Link>
          {wine ? (
            <Link
              href={examHref(course.slug)}
              className="btn-gray inline-flex rounded-md px-5 py-2.5 text-sm font-semibold"
            >
              {examPassed
                ? "Ver / repetir examen"
                : allLessonsDone
                  ? "Presentar examen final"
                  : "Examen final (tras lecciones)"}
            </Link>
          ) : null}
        </div>
      ) : null}

      {!unlocked ? (
        <div className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="font-medium text-[var(--ink)]">Contenido bloqueado</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Inicia sesión o{" "}
            <code className="text-[var(--ink)]">DEV_FULL_ACCESS=true</code>.
          </p>
          <Link
            href="/login"
            className="btn-gray mt-4 inline-flex rounded-md px-4 py-2 text-sm font-semibold text-white"
          >
            Entrar / registrarse
          </Link>
        </div>
      ) : null}

      {wine ? (
        <p className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)]">
          Lecciones interactivas con narración (síntesis de voz del navegador),
          ilustraciones vectoriales y examen final. Aprueba con 70% o más para
          desbloquear el diploma en{" "}
          <Link href="/diplomas" className="text-[var(--accent)] hover:underline">
            Mis diplomas
          </Link>
          .
        </p>
      ) : null}

      {!comingSoon ? (
        <section className="mt-12">
          <h2 className="font-[family-name:var(--font-body)] text-2xl text-[var(--ink)]">
            Temario
          </h2>
          <ol className="mt-6 space-y-8">
            {course.modules
              .slice()
              .sort((a, b) => a.order - b.order)
              .map((mod) => (
                <li key={mod.id}>
                  <h3
                    className="text-sm font-semibold uppercase tracking-wider"
                    style={{ color: tint.from }}
                  >
                    Módulo {mod.order}. {mod.title}
                  </h3>
                  <ul className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                    {mod.lessons
                      .slice()
                      .sort((a, b) => a.order - b.order)
                      .map((les) => {
                        const done = completed.has(les.id);
                        const href = `/learn/${course.slug}/${les.slug}`;
                        const canOpen = unlocked || les.isPreview;
                        return (
                          <li
                            key={les.id}
                            className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                          >
                            <div>
                              {canOpen ? (
                                <Link
                                  href={href}
                                  className="font-medium text-[var(--ink)] hover:underline"
                                >
                                  {les.title}
                                </Link>
                              ) : (
                                <span className="font-medium text-[var(--muted)]">
                                  {les.title}
                                </span>
                              )}
                              <p className="text-sm text-[var(--muted)]">
                                {les.summary}
                              </p>
                            </div>
                            <p className="text-xs text-[var(--muted)]">
                              {Math.round(les.durationSec / 60)} min
                              {les.isPreview ? " · vista previa" : ""}
                              {done ? " · hecha" : ""}
                            </p>
                          </li>
                        );
                      })}
                  </ul>
                </li>
              ))}
          </ol>
        </section>
      ) : null}
    </>
  );
}

export default function CourseDetailPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando curso…</p>}>
        <CourseDetailBody params={params} />
      </Suspense>
    </div>
  );
}
