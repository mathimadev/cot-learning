import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { findLesson, flattenLessons, nextLesson } from "@/lib/demo-data";
import { canAccessCatalog } from "@/lib/entitlement";
import { getAppUser } from "@/lib/session";
import { getProgress } from "@/lib/progress-store";
import { LessonPlayer } from "@/components/lesson-player";
import { InteractiveLessonPlayer } from "@/components/interactive-lesson-player";
import {
  examHref,
  getInteractiveContent,
  isWineCourse,
  wineThemeForCourse,
} from "@/lib/wine-courses";

type Props = {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
};

export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const hit = findLesson(courseSlug, lessonSlug);
  return { title: hit?.lesson.title ?? "Lección" };
}

async function PlayerBody({ params }: Props) {
  await connection();
  const { courseSlug, lessonSlug } = await params;
  const hit = findLesson(courseSlug, lessonSlug);
  if (!hit) notFound();

  const { course, module, lesson } = hit;
  const user = await getAppUser();
  const unlocked =
    canAccessCatalog(user ? { id: user.id, role: user.role } : null) ||
    lesson.isPreview;

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <h1 className="font-[family-name:var(--font-body)] text-2xl text-[var(--ink)]">
          Lección bloqueada
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para ver el contenido completo.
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

  const nxt = nextLesson(course, lesson.id);
  const all = flattenLessons(course);
  const isLast = all[all.length - 1]?.id === lesson.id;
  const interactive = getInteractiveContent(lesson.id);

  if (lesson.contentType === "INTERACTIVE" && interactive) {
    return (
      <InteractiveLessonPlayer
        courseId={course.id}
        courseSlug={course.slug}
        courseTitle={course.title}
        moduleTitle={module.title}
        lesson={lesson}
        content={interactive}
        theme={wineThemeForCourse(course.id)}
        nextHref={nxt ? `/learn/${course.slug}/${nxt.slug}` : null}
        examHref={isWineCourse(course.id) ? examHref(course.slug) : null}
        isLastLesson={isLast}
        category={course.category}
      />
    );
  }

  const serverProgress = user
    ? getProgress(user.id, lesson.id)
    : getProgress("usr_anon", lesson.id);

  return (
    <LessonPlayer
      courseId={course.id}
      courseSlug={course.slug}
      courseTitle={course.title}
      moduleTitle={module.title}
      lesson={lesson}
      nextHref={nxt ? `/learn/${course.slug}/${nxt.slug}` : null}
      resumeHint={
        serverProgress
          ? {
              position: serverProgress.position,
              progress: serverProgress.progress,
            }
          : null
      }
      category={course.category}
    />
  );
}

export default function LearnPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="p-8 text-[var(--muted)]">Cargando player…</p>}>
      <PlayerBody params={params} />
    </Suspense>
  );
}
