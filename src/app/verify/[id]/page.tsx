import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getDiplomaByCode } from "@/lib/diplomas";

type Props = { params: Promise<{ id: string }> };

export const instant = false;

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return {
    title: `Verificar diploma · ${decodeURIComponent(id)}`,
    description: "Verificación pública de diplomas COT Learning",
  };
}

function formatDateEs(d: Date): string {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City",
  }).format(d);
}

async function VerifyBody({ id }: { id: string }) {
  await connection();
  const code = decodeURIComponent(id);
  const diploma = await getDiplomaByCode(code);

  if (!diploma) {
    return (
      <div className="max-w-lg">
        <p className="text-sm font-medium uppercase tracking-wide text-[var(--muted)]">
          Verificación
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
          Diploma no encontrado
        </h1>
        <p className="mt-4 text-[var(--muted)]">
          El código <span className="font-mono text-[var(--ink)]">{code}</span>{" "}
          no corresponde a un diploma emitido por COT Learning.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  const isRevoked = Boolean(diploma.revokedAt);

  return (
    <div className="max-w-lg">
      <p className="text-sm font-medium uppercase tracking-wide text-[var(--muted)]">
        Verificación pública
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
        {isRevoked ? "Diploma revocado" : "Diploma válido"}
      </h1>
      <p
        className={`mt-3 text-sm font-semibold ${
          isRevoked ? "text-red-700" : "text-[var(--accent)]"
        }`}
      >
        {isRevoked
          ? "Este diploma fue revocado y ya no es válido."
          : "COT Learning confirma la autenticidad de este diploma."}
      </p>

      <dl className="mt-10 space-y-5 border-t border-[var(--border)] pt-8">
        <div>
          <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">
            Nombre
          </dt>
          <dd className="mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
            {diploma.issuedName}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">
            Curso
          </dt>
          <dd className="mt-1 text-[var(--ink)]">{diploma.courseTitle}</dd>
        </div>
        {diploma.instructor ? (
          <div>
            <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">
              Instructor
            </dt>
            <dd className="mt-1 text-[var(--ink)]">{diploma.instructor}</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">
            Fecha de emisión
          </dt>
          <dd className="mt-1 text-[var(--ink)]">
            {formatDateEs(diploma.issuedAt)}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-[var(--muted)]">
            ID de verificación
          </dt>
          <dd className="mt-1 font-mono text-sm text-[var(--ink)]">
            {diploma.verificationCode}
          </dd>
        </div>
      </dl>

      <p className="mt-10 text-sm text-[var(--muted)]">
        Esta página no muestra correo ni otros datos personales.
      </p>
    </div>
  );
}

export default async function VerifyDiplomaPage({ params }: Props) {
  const { id } = await params;
  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Verificando…</p>}>
        <VerifyBody id={id} />
      </Suspense>
    </div>
  );
}
