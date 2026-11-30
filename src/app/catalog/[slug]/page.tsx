import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getCourseBySlug } from "@/lib/catalog";
import { canAccessCatalog } from "@/lib/entitlement";
import { auth } from "@/auth";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Detail depends on auth + optional DB — allow blocking for foundation. */
export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  return { title: course?.title ?? "Curso" };
}

async function CourseDetailBody({ params }: Props) {
  await connection();
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const session = await auth().catch(() => null);
  const user = session?.user
    ? { id: session.user.id, role: session.user.role }
    : null;
  const unlocked = canAccessCatalog(user);

  return (
    <>
      <Link
        href="/catalog"
        className="text-sm text-[var(--muted)] hover:text-[var(--ink)]"
      >
        ← Catálogo
      </Link>
      <p className="mt-6 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
        {course.category} · {course.level.toLowerCase()}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
        {course.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
        {course.description}
      </p>
      <p className="mt-4 text-sm text-[var(--muted)]">
        Duración estimada: {course.durationMin} minutos
      </p>

      <div className="mt-10 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
        {unlocked ? (
          <>
            <p className="font-medium text-[var(--ink)]">Acceso concedido (stub)</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              El reproductor y el tracking llegan en la siguiente fase. Los pagos
              (Stripe / Mercado Pago) quedan al final.
            </p>
          </>
        ) : (
          <>
            <p className="font-medium text-[var(--ink)]">Contenido bloqueado</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Inicia sesión con Google para desbloquear el catálogo, o usa{" "}
              <code className="text-[var(--ink)]">DEV_FULL_ACCESS=true</code> en
              desarrollo.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
            >
              Entrar
            </Link>
          </>
        )}
      </div>
    </>
  );
}

export default function CourseDetailPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando curso…</p>}>
        <CourseDetailBody params={params} />
      </Suspense>
    </div>
  );
}
