import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";

export const metadata = {
  title: "Editar datos",
};

async function DatosBody() {
  await connection();
  const user = await getAppUser();
  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold text-[var(--ink)]">Editar datos</h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para editar tu información.
        </p>
        <Link
          href="/login?next=%2Fcuenta%2Fdatos"
          className="mt-6 inline-flex rounded-md bg-[var(--play)] px-4 py-2 text-sm font-bold text-white"
        >
          Entrar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold text-[var(--ink)]">Editar datos</h1>
      <p className="mt-3 text-[var(--muted)]">
        Formulario stub: la edición persistente de perfil llegará en una
        iteración posterior. Tus datos actuales:
      </p>
      <form className="mt-8 space-y-4" aria-disabled>
        <label className="block text-sm text-[var(--muted)]">
          Nombre
          <input
            name="name"
            defaultValue={user.name ?? ""}
            disabled
            className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] opacity-80"
          />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          Correo
          <input
            name="email"
            type="email"
            defaultValue={user.email ?? ""}
            disabled
            className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] opacity-80"
          />
        </label>
        <button
          type="button"
          disabled
          className="rounded-md bg-[var(--general)] px-4 py-2 text-sm font-bold text-white opacity-60 cursor-not-allowed"
        >
          Guardar (próximamente)
        </button>
      </form>
      <Link
        href="/cuenta"
        className="mt-8 inline-block text-sm text-[var(--play)] hover:underline"
      >
        ← Volver al perfil
      </Link>
    </div>
  );
}

export default function DatosPage() {
  return (
    <div className="page-shell">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <DatosBody />
      </Suspense>
    </div>
  );
}
