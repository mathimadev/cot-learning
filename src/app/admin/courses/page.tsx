import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import {
  requireStaff,
  isAdminRole,
  COURSE_STATUS_LABELS,
  LEVEL_LABELS,
} from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { CourseStatusButtons } from "@/components/admin-forms";
import type { CourseStatus, CourseLevel } from "@prisma/client";

export const metadata = {
  title: "Cursos · Backoffice",
};

async function CoursesBody() {
  await connection();
  const user = await requireStaff();
  const admin = isAdminRole(user.role);

  const courses = await prisma.course.findMany({
    where: admin ? undefined : { instructorId: user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      instructor: { select: { id: true, email: true, name: true } },
      _count: { select: { modules: true } },
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
            {admin ? "Todos los cursos" : "Mis cursos"}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {courses.length} curso{courses.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/courses/new"
          className="inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          Nuevo curso
        </Link>
      </div>

      {courses.length === 0 ? (
        <p className="text-[var(--muted)]">
          Aún no hay cursos.{" "}
          <Link
            href="/admin/courses/new"
            className="text-[var(--accent)] hover:underline"
          >
            Crea el primero
          </Link>
          .
        </p>
      ) : (
        <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {courses.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <Link
                  href={`/admin/courses/${c.id}`}
                  className="font-medium text-[var(--ink)] hover:underline"
                >
                  {c.title}
                </Link>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {COURSE_STATUS_LABELS[c.status as CourseStatus]} ·{" "}
                  {LEVEL_LABELS[c.level as CourseLevel]} · {c._count.modules}{" "}
                  módulos
                  {admin && c.instructor ? (
                    <>
                      {" · "}
                      {c.instructor.name || c.instructor.email}
                    </>
                  ) : null}
                </p>
                <p className="text-xs text-[var(--muted)]">/{c.slug}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <CourseStatusButtons
                  courseId={c.id}
                  status={c.status}
                  isAdmin={admin}
                />
                <Link
                  href={`/admin/courses/${c.id}`}
                  className="text-sm text-[var(--accent)] hover:underline"
                >
                  Editar
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AdminCoursesPage() {
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">Cargando cursos…</p>}>
      <CoursesBody />
    </Suspense>
  );
}
