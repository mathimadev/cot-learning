"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { CourseStatus } from "@prisma/client";
import { z } from "zod";
import { getAppUser } from "@/lib/session";
import { canManageCourse, isAdminRole, isStaffRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

const courseLevelEnum = z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]);
const courseStatusEnum = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const contentTypeEnum = z.enum([
  "VIDEO",
  "H5P",
  "SCORM",
  "MODEL3D",
  "PDF",
  "QUIZ",
  "CUSTOM",
]);
const roleEnum = z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"]);


export type ActionState = {
  ok?: boolean;
  error?: string;
};

async function requireStaffUser() {
  const user = await getAppUser();
  if (!user || !isStaffRole(user.role)) {
    return null;
  }
  return user;
}

async function loadManagedCourse(courseId: string, userId: string, role: string) {
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course || !canManageCourse({ id: userId, role }, course.instructorId)) {
    return null;
  }
  return course;
}

const courseSchema = z.object({
  title: z.string().trim().min(2, "Título demasiado corto").max(120),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  description: z.string().trim().max(4000).optional(),
  category: z.string().trim().max(80).optional(),
  level: courseLevelEnum.default("BEGINNER"),
  status: courseStatusEnum.default("DRAFT"),
  durationMin: z.coerce.number().int().min(0).max(10000).optional(),
});


async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const slug = slugify(base) || "curso";
  let n = 0;
  for (;;) {
    const candidate = n === 0 ? slug : `${slug}-${n}`;
    const existing = await prisma.course.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing || existing.id === excludeId) return candidate;
    n += 1;
  }
}

export async function createCourse(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const parsed = courseSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    category: formData.get("category") || undefined,
    level: formData.get("level") || "BEGINNER",
    status: formData.get("status") || "DRAFT",
    durationMin: formData.get("durationMin") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  // Instructors always own their courses; only admin may leave instructor unset.
  const instructorId = user.id;
  let status = parsed.data.status;
  if (!isAdminRole(user.role) && status === "ARCHIVED") {
    status = "DRAFT";
  }

  const slug = await uniqueSlug(parsed.data.slug ?? parsed.data.title);
  const course = await prisma.course.create({
    data: {
      title: parsed.data.title,
      slug,
      description: parsed.data.description || null,
      category: parsed.data.category || null,
      level: parsed.data.level,
      status,
      durationMin: parsed.data.durationMin ?? null,
      instructorId,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/courses");
  redirect(`/admin/courses/${course.id}`);
}

export async function updateCourse(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const courseId = String(formData.get("courseId") ?? "");
  const course = await loadManagedCourse(courseId, user.id, user.role);
  if (!course) return { error: "Curso no encontrado o sin permiso" };

  const parsed = courseSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    category: formData.get("category") || undefined,
    level: formData.get("level") || "BEGINNER",
    status: formData.get("status") || course.status,
    durationMin: formData.get("durationMin") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  let status = parsed.data.status;
  if (!isAdminRole(user.role) && status === "ARCHIVED") {
    status = course.status === "ARCHIVED" ? "ARCHIVED" : "DRAFT";
  }

  const slug = await uniqueSlug(
    parsed.data.slug ?? parsed.data.title,
    course.id,
  );

  const becomingPublished =
    status === "PUBLISHED" && course.status !== "PUBLISHED";

  await prisma.course.update({
    where: { id: course.id },
    data: {
      title: parsed.data.title,
      slug,
      description: parsed.data.description || null,
      category: parsed.data.category || null,
      level: parsed.data.level,
      status,
      durationMin: parsed.data.durationMin ?? null,
      publishedAt: becomingPublished
        ? new Date()
        : status === "PUBLISHED"
          ? course.publishedAt
          : null,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${course.id}`);
  return { ok: true };
}

export async function setCourseStatus(
  courseId: string,
  status: CourseStatus,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const course = await loadManagedCourse(courseId, user.id, user.role);
  if (!course) return { error: "Curso no encontrado o sin permiso" };

  // Publish/unpublish of any course is admin; instructors may toggle own DRAFT/PUBLISHED.
  if (!isAdminRole(user.role)) {
    if (course.instructorId !== user.id) {
      return { error: "Sin permiso" };
    }
    if (status === "ARCHIVED") {
      return { error: "Solo admin puede archivar" };
    }
  }

  await prisma.course.update({
    where: { id: courseId },
    data: {
      status,
      publishedAt:
        status === "PUBLISHED"
          ? (course.publishedAt ?? new Date())
          : null,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${courseId}`);
  return { ok: true };
}

export async function deleteCourse(courseId: string): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const course = await loadManagedCourse(courseId, user.id, user.role);
  if (!course) return { error: "Curso no encontrado o sin permiso" };

  await prisma.course.delete({ where: { id: courseId } });
  revalidatePath("/admin");
  revalidatePath("/admin/courses");
  redirect("/admin/courses");
}

const moduleSchema = z.object({
  title: z.string().trim().min(1, "Título requerido").max(120),
  order: z.coerce.number().int().min(0).max(999),
});

export async function createModule(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const courseId = String(formData.get("courseId") ?? "");
  const course = await loadManagedCourse(courseId, user.id, user.role);
  if (!course) return { error: "Curso no encontrado o sin permiso" };

  const maxOrder = await prisma.module.aggregate({
    where: { courseId },
    _max: { order: true },
  });
  const nextOrder = (maxOrder._max.order ?? -1) + 1;

  const parsed = moduleSchema.safeParse({
    title: formData.get("title"),
    order: formData.get("order") || nextOrder,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  try {
    await prisma.module.create({
      data: {
        courseId,
        title: parsed.data.title,
        order: parsed.data.order,
      },
    });
  } catch {
    return { error: "No se pudo crear el módulo (¿orden duplicado?)" };
  }

  revalidatePath(`/admin/courses/${courseId}`);
  return { ok: true };
}

export async function updateModule(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const moduleId = String(formData.get("moduleId") ?? "");
  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { course: true },
  });
  if (
    !mod ||
    !canManageCourse({ id: user.id, role: user.role }, mod.course.instructorId)
  ) {
    return { error: "Módulo no encontrado o sin permiso" };
  }

  const parsed = moduleSchema.safeParse({
    title: formData.get("title"),
    order: formData.get("order"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  try {
    await prisma.module.update({
      where: { id: moduleId },
      data: { title: parsed.data.title, order: parsed.data.order },
    });
  } catch {
    return { error: "No se pudo actualizar (¿orden duplicado?)" };
  }

  revalidatePath(`/admin/courses/${mod.courseId}`);
  return { ok: true };
}

export async function deleteModule(moduleId: string): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { course: true },
  });
  if (
    !mod ||
    !canManageCourse({ id: user.id, role: user.role }, mod.course.instructorId)
  ) {
    return { error: "Módulo no encontrado o sin permiso" };
  }

  await prisma.module.delete({ where: { id: moduleId } });
  revalidatePath(`/admin/courses/${mod.courseId}`);
  return { ok: true };
}

const lessonSchema = z.object({
  title: z.string().trim().min(1, "Título requerido").max(120),
  order: z.coerce.number().int().min(0).max(999),
  contentType: contentTypeEnum.default("VIDEO"),
  contentRef: z.string().trim().max(500).optional(),
  durationSec: z.coerce.number().int().min(0).max(86400).optional(),
  isPreview: z.coerce.boolean().optional(),
});


export async function createLesson(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const moduleId = String(formData.get("moduleId") ?? "");
  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { course: true },
  });
  if (
    !mod ||
    !canManageCourse({ id: user.id, role: user.role }, mod.course.instructorId)
  ) {
    return { error: "Módulo no encontrado o sin permiso" };
  }

  const maxOrder = await prisma.lesson.aggregate({
    where: { moduleId },
    _max: { order: true },
  });
  const nextOrder = (maxOrder._max.order ?? -1) + 1;

  const parsed = lessonSchema.safeParse({
    title: formData.get("title"),
    order: formData.get("order") || nextOrder,
    contentType: formData.get("contentType") || "VIDEO",
    contentRef: formData.get("contentRef") || undefined,
    durationSec: formData.get("durationSec") || undefined,
    isPreview: formData.get("isPreview") === "on",
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  try {
    await prisma.lesson.create({
      data: {
        moduleId,
        title: parsed.data.title,
        order: parsed.data.order,
        contentType: parsed.data.contentType,
        contentRef: parsed.data.contentRef || null,
        durationSec: parsed.data.durationSec ?? null,
        isPreview: parsed.data.isPreview ?? false,
      },
    });
  } catch {
    return { error: "No se pudo crear la lección (¿orden duplicado?)" };
  }

  revalidatePath(`/admin/courses/${mod.courseId}`);
  return { ok: true };
}

export async function updateLesson(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const lessonId = String(formData.get("lessonId") ?? "");
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { module: { include: { course: true } } },
  });
  if (
    !lesson ||
    !canManageCourse(
      { id: user.id, role: user.role },
      lesson.module.course.instructorId,
    )
  ) {
    return { error: "Lección no encontrada o sin permiso" };
  }

  const parsed = lessonSchema.safeParse({
    title: formData.get("title"),
    order: formData.get("order"),
    contentType: formData.get("contentType") || "VIDEO",
    contentRef: formData.get("contentRef") || undefined,
    durationSec: formData.get("durationSec") || undefined,
    isPreview: formData.get("isPreview") === "on",
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  try {
    await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        title: parsed.data.title,
        order: parsed.data.order,
        contentType: parsed.data.contentType,
        contentRef: parsed.data.contentRef || null,
        durationSec: parsed.data.durationSec ?? null,
        isPreview: parsed.data.isPreview ?? false,
      },
    });
  } catch {
    return { error: "No se pudo actualizar (¿orden duplicado?)" };
  }

  revalidatePath(`/admin/courses/${lesson.module.courseId}`);
  return { ok: true };
}

export async function deleteLesson(lessonId: string): Promise<ActionState> {
  const user = await requireStaffUser();
  if (!user) return { error: "No autorizado" };

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { module: { include: { course: true } } },
  });
  if (
    !lesson ||
    !canManageCourse(
      { id: user.id, role: user.role },
      lesson.module.course.instructorId,
    )
  ) {
    return { error: "Lección no encontrada o sin permiso" };
  }

  await prisma.lesson.delete({ where: { id: lessonId } });
  revalidatePath(`/admin/courses/${lesson.module.courseId}`);
  return { ok: true };
}

export async function setUserRole(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getAppUser();
  if (!user || !isAdminRole(user.role)) {
    return { error: "Solo admin puede cambiar roles" };
  }

  const userId = String(formData.get("userId") ?? "");
  const parsed = roleEnum.safeParse(formData.get("role"));

  if (!userId || !parsed.success) {
    return { error: "Datos inválidos" };
  }

  if (userId === user.id && parsed.data !== "ADMIN") {
    return { error: "No puedes quitarte el rol ADMIN a ti mismo" };
  }

  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) return { error: "Usuario no encontrado" };

  await prisma.user.update({
    where: { id: userId },
    data: { role: parsed.data },
  });

  revalidatePath("/admin/users");
  return { ok: true };
}
