import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import {
  requireStaff,
  isAdminRole,
  canManageCourse,
  COURSE_STATUS_LABELS,
} from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import {
  EditCourseForm,
  CreateModuleForm,
  EditModuleForm,
  DeleteModuleButton,
  CreateLessonForm,
  EditLessonForm,
  DeleteLessonButton,
  DeleteCourseButton,
  CourseStatusButtons,
} from "@/components/admin-forms";
import type { CourseStatus } from "@prisma/client";

type Props = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: Props) {
  const { courseId } = await params;
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { title: true },
  });
  return { title: course ? `${course.title} · Backoffice` : "Curso" };
}

async function EditCourseBody({ courseId }: { courseId: string }) {
  await connection();
  const user = await requireStaff();
  const admin = isAdminRole(user.role);

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" } },
        },
      },
      instructor: { select: { email: true, name: true } },
    },
  });

  if (!course || !canManageCourse(user, course.instructorId)) {
    notFound();
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-[var(--muted)]">
            <Link
              href="/admin/courses"
              className="text-[var(--accent)] hover:underline"
            >
              Cursos
            </Link>
            {" / Editar"}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
            {course.title}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {COURSE_STATUS_LABELS[course.status as CourseStatus]}
            {course.instructor
              ? ` · ${course.instructor.name || course.instructor.email}`
              : null}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <CourseStatusButtons
            courseId={course.id}
            status={course.status}
            isAdmin={admin}
          />
          <DeleteCourseButton courseId={course.id} />
        </div>
      </div>

      <section>
        <h3 className="mb-4 font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          Datos del curso
        </h3>
        <EditCourseForm course={course} isAdmin={admin} />
      </section>

      <section className="space-y-6 border-t border-[var(--border)] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            Módulos y lecciones
          </h3>
          <CreateModuleForm courseId={course.id} />
        </div>

        {course.modules.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">
            Añade un módulo para empezar a crear lecciones.
          </p>
        ) : (
          <ul className="space-y-8">
            {course.modules.map((mod) => (
              <li key={mod.id} className="border-t border-[var(--border)] pt-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <EditModuleForm
                    moduleId={mod.id}
                    title={mod.title}
                    order={mod.order}
                  />
                  <DeleteModuleButton moduleId={mod.id} />
                </div>
                <ul className="space-y-1 pl-1">
                  {mod.lessons.map((lesson) => (
                    <li
                      key={lesson.id}
                      className="flex flex-wrap items-center gap-2 border-b border-[var(--border)]/60"
                    >
                      <div className="min-w-0 flex-1">
                        <EditLessonForm lesson={lesson} />
                      </div>
                      <DeleteLessonButton lessonId={lesson.id} />
                    </li>
                  ))}
                </ul>
                <CreateLessonForm moduleId={mod.id} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default async function EditCoursePage({ params }: Props) {
  const { courseId } = await params;
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">Cargando curso…</p>}>
      <EditCourseBody courseId={courseId} />
    </Suspense>
  );
}
