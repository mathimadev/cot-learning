import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listPublishedCourses } from "@/lib/catalog";
import { canAccessCatalog, entitlementLabel } from "@/lib/entitlement";
import { auth } from "@/auth";

export const metadata = {
  title: "Catálogo",
};

async function CatalogBody() {
  await connection();
  const session = await auth().catch(() => null);
  const user = session?.user
    ? { id: session.user.id, role: session.user.role }
    : null;
  const unlocked = canAccessCatalog(user);
  const courses = await listPublishedCourses();

  return (
    <>
      <header className="mb-10 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
          Catálogo
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Galería de cursos. Acceso al contenido:{" "}
          <span className="font-medium text-[var(--ink)]">
            {entitlementLabel(user)}
          </span>
          {unlocked
            ? " — puedes explorar lecciones (stub)."
            : " — inicia sesión o activa DEV_FULL_ACCESS en local."}
        </p>
      </header>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id} className="border-t border-[var(--border)] pt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              {course.category} · {course.level.toLowerCase()}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
              <Link href={`/catalog/${course.slug}`} className="hover:underline">
                {course.title}
              </Link>
            </h2>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
              {course.description}
            </p>
            <p className="mt-4 text-xs text-[var(--muted)]">
              {course.durationMin} min
              {!unlocked ? " · requiere acceso" : ""}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Suspense
        fallback={
          <p className="text-[var(--muted)]">Cargando catálogo…</p>
        }
      >
        <CatalogBody />
      </Suspense>
    </div>
  );
}
