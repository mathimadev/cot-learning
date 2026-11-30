import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/mock-session";
import { MockSessionControls } from "@/components/mock-session-controls";
import { signInWithGoogle } from "./actions";

export const metadata = {
  title: "Entrar",
};

async function LoginBody() {
  await connection();
  const user = await getAppUser();
  const googleReady =
    Boolean(process.env.AUTH_GOOGLE_ID) &&
    Boolean(process.env.AUTH_GOOGLE_SECRET);

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)]">
        Entrar
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        Sin credenciales de Google por ahora. Usa la{" "}
        <strong className="font-semibold text-[var(--ink)]">sesión demo</strong>{" "}
        para Continuar y guardar progreso.
      </p>

      <div className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="font-medium text-[var(--ink)]">
          {user ? `Activa: ${user.name}` : "Sesión demo (sin OAuth)"}
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Cookie httpOnly <code className="text-[var(--ink)]">cot_mock_session</code>.
          No sustituye Auth.js en producción.
        </p>
        <div className="mt-4 text-sm">
          <MockSessionControls active={Boolean(user)} />
        </div>
        {user ? (
          <Link
            href="/learning"
            className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Ir a Mi aprendizaje →
          </Link>
        ) : null}
      </div>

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
        <p className="mt-6 text-xs text-[var(--muted)]">
          Google OAuth pendiente: configura AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET
          cuando las tengas.
        </p>
      )}

      <Link
        href="/catalog"
        className="mt-6 inline-block text-sm text-[var(--muted)] hover:text-[var(--ink)]"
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
