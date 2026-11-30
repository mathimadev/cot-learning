import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { findLesson, nextLesson } from "@/lib/demo-data";
import { canAccessCatalog } from "@/lib/entitlement";
import { getAppUser } from "@/lib/mock-session";
import { getProgress } from "@/lib/progress-store";
import { LessonPlayer } from "@/components/lesson-player";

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
        <h1 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
          Lección bloqueada
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Activa la sesión demo para ver el contenido completo.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          Sesión demo
        </Link>
      </div>
    );
  }

  const nxt = nextLesson(course, lesson.id);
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
      nextHref={
        nxt ? `/learn/${course.slug}/${nxt.slug}` : null
      }
      resumeHint={
        serverProgress
          ? {
              position: serverProgress.position,
              progress: serverProgress.progress,
            }
          : null
      }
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
