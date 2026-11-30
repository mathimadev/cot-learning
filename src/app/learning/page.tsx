import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { DEMO_COURSES, flattenLessons } from "@/lib/demo-data";
import { getAppUser } from "@/lib/session";
import { listProgressForUser } from "@/lib/progress-store";
import { listCoursesForUser } from "@/lib/lists";
import { ListCourseBrowser } from "@/components/list-course-browser";

export const metadata = {
  title: "Mi aprendizaje",
};

async function LearningBody() {
  await connection();
  const user = await getAppUser();
  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
          Mi aprendizaje
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión o crea una cuenta para ver tu progreso.
        </p>
        <Link
          href="/login?next=%2Flearning"
          className="mt-6 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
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

  const cards = DEMO_COURSES.map((course) => {
    const lessons = flattenLessons(course);
    const prog = byCourse.get(course.id) ?? [];
    if (prog.length === 0) return null;
    const done = new Set(prog.filter((p) => p.completed).map((p) => p.lessonId));
    const pct = Math.round((done.size / Math.max(lessons.length, 1)) * 100);
    const latest = [...prog].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    )[0];
    const continueLes =
      lessons.find((l) => l.id === latest?.lessonId) ??
      lessons.find((l) => !done.has(l.id)) ??
      lessons[0];
    return { course, pct, continueLes };
  }).filter(Boolean);

  const favorites = await listCoursesForUser("favorites", user.id);
  const wishlist = await listCoursesForUser("wishlist", user.id);

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
        Mi aprendizaje
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Hola, {user.name}. Progreso en memoria del servidor + localStorage.
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">
        <Link href="/wishlist" className="text-[var(--accent)] hover:underline">
          Wishlist ({wishlist.length})
        </Link>
        {" · "}
        <Link href="/favorites" className="text-[var(--accent)] hover:underline">
          Favoritos ({favorites.length})
        </Link>
        {" · "}
        <Link href="/diplomas" className="text-[var(--accent)] hover:underline">
          Diplomas
        </Link>
      </p>

      {cards.length === 0 ? (
        <p className="mt-8 text-[var(--muted)]">
          Aún no hay avance.{" "}
          <Link href="/catalog" className="text-[var(--accent)] hover:underline">
            Explora el catálogo
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-10 space-y-6">
          {cards.map((card) => {
            if (!card) return null;
            const { course, pct, continueLes } = card;
            return (
              <li
                key={course.id}
                className="border-t border-[var(--border)] pt-5"
              >
                <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                  {course.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">{pct}% completado</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full bg-[var(--accent)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {continueLes ? (
                  <Link
                    href={`/learn/${course.slug}/${continueLes.slug}`}
                    className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    Continuar · {continueLes.title}
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      <section className="mt-14">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
          Favoritos
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Acceso rápido · ordena y filtra por estado.
        </p>
        <div className="mt-6">
          <ListCourseBrowser
            courses={favorites}
            kind="favorites"
            signedIn
          />
        </div>
      </section>
    </>
  );
}

export default function LearningPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <LearningBody />
      </Suspense>
    </div>
  );
}
