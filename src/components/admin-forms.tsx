"use client";

import { useActionState } from "react";
import type { ActionState } from "@/app/admin/actions";
import {
  createCourse,
  updateCourse,
  createModule,
  updateModule,
  createLesson,
  updateLesson,
  setUserRole,
  setCourseStatus,
  deleteModule,
  deleteLesson,
  deleteCourse,
} from "@/app/admin/actions";
import {
  COURSE_STATUS_LABELS,
  CONTENT_TYPE_LABELS,
  LEVEL_LABELS,
  ROLE_LABELS,
} from "@/lib/rbac";

const inputClass =
  "mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]";
const labelClass = "block text-sm text-[var(--muted)]";
const btnPrimary =
  "inline-flex rounded-md bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white disabled:opacity-60";
const btnGhost =
  "inline-flex rounded-md border border-[var(--border)] px-3 py-2 text-sm text-[var(--ink)] hover:bg-[var(--surface)]";

function ErrorLine({ state }: { state: ActionState }) {
  if (!state?.error) return null;
  return <p className="mt-2 text-sm text-red-700">{state.error}</p>;
}

function OkLine({ state }: { state: ActionState }) {
  if (!state?.ok) return null;
  return <p className="mt-2 text-sm text-[var(--accent)]">Guardado</p>;
}

export function CreateCourseForm({ isAdmin }: { isAdmin: boolean }) {
  const [state, action, pending] = useActionState(createCourse, {});
  return (
    <form action={action} className="max-w-xl space-y-4">
      <div>
        <label className={labelClass} htmlFor="title">
          Título
        </label>
        <input
          id="title"
          name="title"
          required
          className={inputClass}
          placeholder="Nombre del curso"
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="slug">
          Slug (opcional)
        </label>
        <input id="slug" name="slug" className={inputClass} />
      </div>
      <div>
        <label className={labelClass} htmlFor="description">
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className={inputClass}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="category">
            Categoría
          </label>
          <input id="category" name="category" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="level">
            Nivel
          </label>
          <select id="level" name="level" className={inputClass} defaultValue="BEGINNER">
            {Object.entries(LEVEL_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="status">
            Estado
          </label>
          <select id="status" name="status" className={inputClass} defaultValue="DRAFT">
            <option value="DRAFT">{COURSE_STATUS_LABELS.DRAFT}</option>
            <option value="PUBLISHED">{COURSE_STATUS_LABELS.PUBLISHED}</option>
            {isAdmin ? (
              <option value="ARCHIVED">{COURSE_STATUS_LABELS.ARCHIVED}</option>
            ) : null}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="durationMin">
            Duración (min)
          </label>
          <input
            id="durationMin"
            name="durationMin"
            type="number"
            min={0}
            className={inputClass}
          />
        </div>
      </div>
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Creando…" : "Crear curso"}
      </button>
      <ErrorLine state={state} />
    </form>
  );
}

type CourseEditProps = {
  course: {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    category: string | null;
    level: string;
    status: string;
    durationMin: number | null;
  };
  isAdmin: boolean;
};

export function EditCourseForm({ course, isAdmin }: CourseEditProps) {
  const [state, action, pending] = useActionState(updateCourse, {});
  return (
    <form action={action} className="max-w-xl space-y-4">
      <input type="hidden" name="courseId" value={course.id} />
      <div>
        <label className={labelClass} htmlFor="title">
          Título
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={course.title}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="slug">
          Slug
        </label>
        <input
          id="slug"
          name="slug"
          defaultValue={course.slug}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="description">
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={course.description ?? ""}
          className={inputClass}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="category">
            Categoría
          </label>
          <input
            id="category"
            name="category"
            defaultValue={course.category ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="level">
            Nivel
          </label>
          <select
            id="level"
            name="level"
            className={inputClass}
            defaultValue={course.level}
          >
            {Object.entries(LEVEL_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="status">
            Estado
          </label>
          <select
            id="status"
            name="status"
            className={inputClass}
            defaultValue={course.status}
          >
            <option value="DRAFT">{COURSE_STATUS_LABELS.DRAFT}</option>
            <option value="PUBLISHED">{COURSE_STATUS_LABELS.PUBLISHED}</option>
            {isAdmin || course.status === "ARCHIVED" ? (
              <option value="ARCHIVED">{COURSE_STATUS_LABELS.ARCHIVED}</option>
            ) : null}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="durationMin">
            Duración (min)
          </label>
          <input
            id="durationMin"
            name="durationMin"
            type="number"
            min={0}
            defaultValue={course.durationMin ?? ""}
            className={inputClass}
          />
        </div>
      </div>
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Guardando…" : "Guardar curso"}
      </button>
      <ErrorLine state={state} />
      <OkLine state={state} />
    </form>
  );
}

export function CourseStatusButtons({
  courseId,
  status,
  isAdmin,
}: {
  courseId: string;
  status: string;
  isAdmin: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {status !== "PUBLISHED" ? (
        <form
          action={async () => {
            await setCourseStatus(courseId, "PUBLISHED");
          }}
        >
          <button type="submit" className={btnPrimary}>
            Publicar
          </button>
        </form>
      ) : (
        <form
          action={async () => {
            await setCourseStatus(courseId, "DRAFT");
          }}
        >
          <button type="submit" className={btnGhost}>
            Despublicar
          </button>
        </form>
      )}
      {isAdmin && status !== "ARCHIVED" ? (
        <form
          action={async () => {
            await setCourseStatus(courseId, "ARCHIVED");
          }}
        >
          <button type="submit" className={btnGhost}>
            Archivar
          </button>
        </form>
      ) : null}
    </div>
  );
}

export function DeleteCourseButton({ courseId }: { courseId: string }) {
  return (
    <form
      action={async () => {
        await deleteCourse(courseId);
      }}
      onSubmit={(e) => {
        if (!confirm("¿Eliminar este curso y todo su contenido?")) {
          e.preventDefault();
        }
      }}
    >
      <button type="submit" className="text-sm text-red-700 hover:underline">
        Eliminar curso
      </button>
    </form>
  );
}

export function CreateModuleForm({ courseId }: { courseId: string }) {
  const [state, action, pending] = useActionState(createModule, {});
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="courseId" value={courseId} />
      <div className="min-w-[12rem] flex-1">
        <label className={labelClass} htmlFor="mod-title">
          Nuevo módulo
        </label>
        <input
          id="mod-title"
          name="title"
          required
          className={inputClass}
          placeholder="Título del módulo"
        />
      </div>
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "…" : "Añadir"}
      </button>
      <ErrorLine state={state} />
    </form>
  );
}

export function EditModuleForm({
  moduleId,
  title,
  order,
}: {
  moduleId: string;
  title: string;
  order: number;
}) {
  const [state, action, pending] = useActionState(updateModule, {});
  return (
    <form action={action} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name="moduleId" value={moduleId} />
      <input
        name="title"
        defaultValue={title}
        required
        className={`${inputClass} max-w-xs`}
      />
      <input
        name="order"
        type="number"
        defaultValue={order}
        className={`${inputClass} w-20`}
        aria-label="Orden"
      />
      <button type="submit" disabled={pending} className={btnGhost}>
        Guardar
      </button>
      <ErrorLine state={state} />
    </form>
  );
}

export function DeleteModuleButton({ moduleId }: { moduleId: string }) {
  return (
    <form
      action={async () => {
        await deleteModule(moduleId);
      }}
      onSubmit={(e) => {
        if (!confirm("¿Eliminar módulo y sus lecciones?")) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm text-red-700 hover:underline">
        Eliminar
      </button>
    </form>
  );
}

export function CreateLessonForm({ moduleId }: { moduleId: string }) {
  const [state, action, pending] = useActionState(createLesson, {});
  return (
    <form action={action} className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
      <input type="hidden" name="moduleId" value={moduleId} />
      <div className="flex flex-wrap gap-2">
        <input
          name="title"
          required
          placeholder="Nueva lección"
          className={`${inputClass} min-w-[10rem] flex-1`}
        />
        <select name="contentType" className={`${inputClass} w-auto`} defaultValue="VIDEO">
          {Object.entries(CONTENT_TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <input
          name="contentRef"
          placeholder="URL / ref de contenido"
          className={`${inputClass} min-w-[12rem] flex-1`}
        />
        <label className="flex items-center gap-1 text-sm text-[var(--muted)]">
          <input type="checkbox" name="isPreview" />
          Preview
        </label>
        <button type="submit" disabled={pending} className={btnPrimary}>
          {pending ? "…" : "Añadir lección"}
        </button>
      </div>
      <ErrorLine state={state} />
    </form>
  );
}

export function EditLessonForm({
  lesson,
}: {
  lesson: {
    id: string;
    title: string;
    order: number;
    contentType: string;
    contentRef: string | null;
    durationSec: number | null;
    isPreview: boolean;
  };
}) {
  const [state, action, pending] = useActionState(updateLesson, {});
  return (
    <form action={action} className="flex flex-wrap items-center gap-2 py-2">
      <input type="hidden" name="lessonId" value={lesson.id} />
      <input
        name="title"
        defaultValue={lesson.title}
        required
        className={`${inputClass} min-w-[8rem] flex-1`}
      />
      <input
        name="order"
        type="number"
        defaultValue={lesson.order}
        className={`${inputClass} w-16`}
        aria-label="Orden"
      />
      <select
        name="contentType"
        defaultValue={lesson.contentType}
        className={`${inputClass} w-auto`}
      >
        {Object.entries(CONTENT_TYPE_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
      <input
        name="contentRef"
        defaultValue={lesson.contentRef ?? ""}
        placeholder="Ref"
        className={`${inputClass} min-w-[8rem] flex-1`}
      />
      <input
        name="durationSec"
        type="number"
        defaultValue={lesson.durationSec ?? ""}
        placeholder="seg"
        className={`${inputClass} w-20`}
      />
      <label className="flex items-center gap-1 text-xs text-[var(--muted)]">
        <input
          type="checkbox"
          name="isPreview"
          defaultChecked={lesson.isPreview}
        />
        Preview
      </label>
      <button type="submit" disabled={pending} className={btnGhost}>
        Guardar
      </button>
      <ErrorLine state={state} />
    </form>
  );
}

export function DeleteLessonButton({ lessonId }: { lessonId: string }) {
  return (
    <form
      action={async () => {
        await deleteLesson(lessonId);
      }}
    >
      <button type="submit" className="text-xs text-red-700 hover:underline">
        Eliminar
      </button>
    </form>
  );
}

export function RoleSelectForm({
  userId,
  role,
}: {
  userId: string;
  role: string;
}) {
  const [state, action, pending] = useActionState(setUserRole, {});
  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="userId" value={userId} />
      <select
        name="role"
        defaultValue={role}
        className={`${inputClass} mt-0 w-auto`}
        aria-label="Rol"
      >
        {Object.entries(ROLE_LABELS).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
      <button type="submit" disabled={pending} className={btnGhost}>
        {pending ? "…" : "Aplicar"}
      </button>
      <ErrorLine state={state} />
      <OkLine state={state} />
    </form>
  );
}
