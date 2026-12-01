import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { DEMO_COURSES, flattenLessons } from "@/lib/demo-data";
import { getAppUser } from "@/lib/session";
import { listProgressForUser } from "@/lib/progress-store";
import { listCoursesForUser } from "@/lib/lists";
import { CourseRow } from "@/components/course-row";
import { PosterCard } from "@/components/poster-card";

export const metadata = {
  title: "Mi aprendizaje",
};

async function LearningBody() {
  await connection();
  const user = await getAppUser();
  if (!user) {
    return (
      <div className="page-shell max-w-lg">
        <h1 className="font-[family-name:var(--font-body)] text-3xl font-bold text-[var(--ink)]">
          Mi aprendizaje
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión o crea una cuenta para ver tu progreso, guardados y
          completados.
        </p>
        <Link
          href="/login?next=%2Flearning"
          className="mt-6 inline-flex rounded-md bg-[var(--play)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--play-hover)]"
        >
          Entrar / registrarse
        </Link>
      </div>
    );
  }

  const rows = listProgressForUser(user.id);
  const byCourse = new Map<string, typeof rows>();
  for (const r of rows) {
    const list = byCourse.get(r.courseId) ?? [];
    list.push(r);
    byCourse.set(r.courseId, list);
  }

  type Card = {
    slug: string;
    title: string;
    category: string;
    level: string;
    durationMin: number;
    pct: number;
    continueHref: string;
  };

  const inProgress: Card[] = [];
  const completed: Card[] = [];

  for (const course of DEMO_COURSES) {
    if (course.comingSoon) continue;
    const lessons = flattenLessons(course);
    if (lessons.length === 0) continue;
    const prog = byCourse.get(course.id) ?? [];
    if (prog.length === 0) continue;
    const done = new Set(prog.filter((p) => p.completed).map((p) => p.lessonId));
    const pct = Math.round((done.size / Math.max(lessons.length, 1)) * 100);
    const latest = [...prog].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    )[0];
    const continueLes =
      lessons.find((l) => l.id === latest?.lessonId) ??
      lessons.find((l) => !done.has(l.id)) ??
      lessons[0];
    const card: Card = {
      slug: course.slug,
      title: course.title,
      category: course.category,
      level: course.level,
      durationMin: course.durationMin,
      pct,
      continueHref: continueLes
        ? `/learn/${course.slug}/${continueLes.slug}`
        : `/catalog/${course.slug}`,
    };
    if (pct >= 100) completed.push(card);
    else inProgress.push(card);
  }

  const wishlist = await listCoursesForUser("wishlist", user.id);
  const favorites = await listCoursesForUser("favorites", user.id);
  const savedMap = new Map<
    string,
    { slug: string; title: string; category: string; level: string; durationMin: number }
  >();
  for (const c of [...wishlist, ...favorites]) {
    savedMap.set(c.slug, {
      slug: c.slug,
      title: c.title,
      category: c.category,
      level: c.level,
      durationMin: c.durationMin,
    });
  }
  const saved = [...savedMap.values()];

  return (
    <div className="stream-page pb-12">
      <div className="page-shell pb-2">
        <h1 className="font-[family-name:var(--font-body)] text-3xl font-bold text-[var(--ink)]">
          Mi aprendizaje
        </h1>
        <p className="mt-2 text-[var(--muted)]">
          Hola, {user.name}. En curso, guardados para después y completados.
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          <Link href="/diplomas" className="text-[var(--play)] hover:underline">
            Diplomas
          </Link>
        </p>
      </div>

      <div className="stream-rows !mt-0">
        <section className="stream-row">
          <div className="stream-row-head">
            <h2 className="stream-row-title">En curso</h2>
          </div>
          {inProgress.length === 0 ? (
            <p className="px-7 text-sm text-[var(--muted)] sm:px-10 lg:px-12">
              Aún no hay avance.{" "}
              <Link href="/catalog" className="text-[var(--play)] hover:underline">
                Explora el catálogo
              </Link>
              .
            </p>
          ) : (
            <div className="stream-rail" role="list">
              {inProgress.map((card, i) => (
                <div key={card.slug} role="listitem" className="w-[7.875rem] shrink-0 sm:w-[9.45rem] lg:w-[10.35rem]">
                  <PosterCard
                    course={{
                      ...card,
                      description: `${card.pct}% · continuar`,
                    }}
                    index={i}
                    href={card.continueHref}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        <CourseRow
          title="Guardados para después"
          courses={saved}
          seeAllHref="/wishlist"
          emptyHint="Agrega cursos a wishlist o favoritos desde el catálogo."
        />

        <CourseRow
          title="Completados"
          courses={completed}
          emptyHint="Cuando termines un curso, aparecerá aquí."
        />
      </div>
    </div>
  );
}

export default function LearningPage() {
  return (
    <Suspense fallback={<p className="page-shell text-[var(--muted)]">Cargando…</p>}>
      <LearningBody />
    </Suspense>
  );
}
