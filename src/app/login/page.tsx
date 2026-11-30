import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";
import { LoginForm, RegisterForm } from "@/components/auth-forms";

export const metadata = {
  title: "Entrar",
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

function safeNextPath(raw: string | undefined): string {
  if (!raw) return "/learning";
  const next = raw.trim();
  if (!next.startsWith("/") || next.startsWith("//")) return "/learning";
  return next;
}

async function LoginBody({ searchParams }: Props) {
  await connection();
  const user = await getAppUser();
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);

  if (user) {
    return (
      <>
        <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
          Ya estás dentro
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Sesión activa como{" "}
          <strong className="font-semibold text-[var(--ink)]">{user.name}</strong>
          . Id estable:{" "}
          <code className="text-sm text-[var(--ink)]">{user.id}</code>
        </p>
        <Link
          href={nextPath}
          className="mt-8 inline-flex rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Continuar →
        </Link>
        <Link
          href="/catalog"
          className="mt-6 block text-sm text-[var(--muted)] hover:text-[var(--ink)]"
        >
          ← Volver al catálogo
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
        Entrar
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        Regístrate con correo y contraseña. Se crea un usuario con id durable
        (sin Google OAuth).
      </p>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
          Crear cuenta
        </h2>
        <div className="mt-3">
          <RegisterForm nextPath={nextPath} />
        </div>
      </section>

      <section className="mt-10 border-t border-[var(--border)] pt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
          Ya tengo cuenta
        </h2>
        <div className="mt-3">
          <LoginForm nextPath={nextPath} />
        </div>
      </section>

      <Link
        href="/catalog"
        className="mt-8 inline-block text-sm text-[var(--muted)] hover:text-[var(--ink)]"
      >
        ← Volver al catálogo
      </Link>
    </>
  );
}

export default function LoginPage(props: Props) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <LoginBody searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
