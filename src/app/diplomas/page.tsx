import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";
import { listDiplomasForUser, resolveRecipientName } from "@/lib/diplomas";
import { prisma } from "@/lib/prisma";
import { CertificateNameForm } from "@/components/certificate-name-form";

export const metadata = {
  title: "Mis diplomas",
};

const MAX_CERTIFICATE_EDITS = 5;

function formatDateEs(d: Date): string {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City",
  }).format(d);
}

async function DiplomasBody() {
  await connection();
  const user = await getAppUser();

  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
          Mis diplomas
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para ver y descargar tus diplomas.
        </p>
        <Link
          href="/login?next=%2Fdiplomas"
          className="mt-6 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          Entrar / registrarse
        </Link>
      </div>
    );
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  const diplomas = await listDiplomasForUser(user.id);
  const previewName = dbUser
    ? resolveRecipientName(dbUser)
    : user.certificateName || user.name;

  return (
    <>
      <header className="mb-10 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
          Mis diplomas
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Se emiten automáticamente al completar todas las lecciones de un curso.
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          <Link href="/learning" className="text-[var(--accent)] hover:underline">
            Mi aprendizaje
          </Link>
          {" · "}
          <Link href="/catalog" className="text-[var(--accent)] hover:underline">
            Catálogo
          </Link>
        </p>
      </header>

      <section className="mb-12 border-t border-[var(--border)] pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          Nombre para diplomas nuevos
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Vista previa:{" "}
          <span className="text-[var(--ink)]">{previewName}</span>
        </p>
        <CertificateNameForm
          initialName={dbUser?.certificateName?.trim() || user.name}
          editsUsed={dbUser?.certificateEdits ?? 0}
          maxEdits={MAX_CERTIFICATE_EDITS}
        />
      </section>

      {diplomas.length === 0 ? (
        <p className="text-[var(--muted)]">
          Aún no tienes diplomas. Completa un curso desde el{" "}
          <Link href="/catalog" className="text-[var(--accent)] hover:underline">
            catálogo
          </Link>
          .
        </p>
      ) : (
        <ul className="space-y-8">
          {diplomas.map((d) => (
            <li
              key={d.id}
              className="border-t border-[var(--border)] pt-6"
            >
              <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                {d.courseTitle}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {d.issuedName} · {formatDateEs(d.issuedAt)}
                {d.revokedAt ? " · Revocado" : ""}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                {d.verificationCode}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                {!d.revokedAt ? (
                  <a
                    href={`/api/me/certificates/${encodeURIComponent(d.verificationCode)}/pdf`}
                    className="text-[var(--accent)] hover:underline"
                  >
                    Descargar PDF
                  </a>
                ) : null}
                <Link
                  href={`/verify/${encodeURIComponent(d.verificationCode)}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  Ver verificación
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function DiplomasPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando diplomas…</p>}>
        <DiplomasBody />
      </Suspense>
    </div>
  );
}
