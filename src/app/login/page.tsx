import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { signInWithGoogle } from "./actions";

export const metadata = {
  title: "Entrar",
};

async function LoginBody() {
  await connection();
  const googleReady =
    Boolean(process.env.AUTH_GOOGLE_ID) &&
    Boolean(process.env.AUTH_GOOGLE_SECRET);

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
        Entrar
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        Autenticación con Google (Auth.js). Configura{" "}
        <code className="text-sm text-[var(--ink)]">AUTH_GOOGLE_ID</code> y{" "}
        <code className="text-sm text-[var(--ink)]">AUTH_GOOGLE_SECRET</code>.
      </p>

      {googleReady ? (
        <form action={signInWithGoogle} className="mt-8">
          <button
            type="submit"
            className="w-full rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Continuar con Google
          </button>
        </form>
      ) : (
        <div className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--muted)]">
          Credenciales de Google aún no configuradas. Copia{" "}
          <code className="text-[var(--ink)]">.env.example</code> a{" "}
          <code className="text-[var(--ink)]">.env</code> y completa los
          placeholders.
        </div>
      )}

      <Link
        href="/catalog"
        className="mt-6 text-sm text-[var(--muted)] hover:text-[var(--ink)]"
      >
        ← Volver al catálogo
      </Link>
    </>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <LoginBody />
      </Suspense>
    </div>
  );
}
