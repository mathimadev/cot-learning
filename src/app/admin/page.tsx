import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { requireStaff, isAdminRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";

async function AdminHomeBody() {
  await connection();
  const user = await requireStaff();
  const admin = isAdminRole(user.role);

  const [ownCourses, allCourses, userCount] = await Promise.all([
    prisma.course.count({ where: { instructorId: user.id } }),
    admin ? prisma.course.count() : Promise.resolve(0),
    admin ? prisma.user.count() : Promise.resolve(0),
  ]);

  return (
    <div className="space-y-8">
      <p className="max-w-xl text-[var(--muted)]">
        Gestiona cursos, módulos y lecciones
        {admin ? ", publica contenido y asigna roles." : " propios."}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="border-t border-[var(--border)] pt-4">
          <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            Mis cursos
          </h2>
          <p className="mt-2 text-3xl font-semibold text-[var(--ink)]">
            {ownCourses}
          </p>
          <Link
            href="/admin/courses"
            className="mt-4 inline-flex text-sm text-[var(--accent)] hover:underline"
          >
            Ver / crear cursos
          </Link>
        </section>

        {admin ? (
          <>
            <section className="border-t border-[var(--border)] pt-4">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                Todos los cursos
              </h2>
              <p className="mt-2 text-3xl font-semibold text-[var(--ink)]">
                {allCourses}
              </p>
              <Link
                href="/admin/courses"
                className="mt-4 inline-flex text-sm text-[var(--accent)] hover:underline"
              >
                Publicar / despublicar
              </Link>
            </section>
            <section className="border-t border-[var(--border)] pt-4">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                Usuarios
              </h2>
              <p className="mt-2 text-3xl font-semibold text-[var(--ink)]">
                {userCount}
              </p>
              <Link
                href="/admin/users"
                className="mt-4 inline-flex text-sm text-[var(--accent)] hover:underline"
              >
                Gestionar roles
              </Link>
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
      <AdminHomeBody />
    </Suspense>
  );
}
