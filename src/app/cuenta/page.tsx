import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";

export const metadata = {
  title: "Perfil",
};

async function CuentaBody() {
  await connection();
  const user = await getAppUser();
  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold text-[var(--ink)]">Perfil</h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para ver tu perfil.
        </p>
        <Link
          href="/login?next=%2Fcuenta"
          className="mt-6 inline-flex rounded-md bg-[var(--play)] px-4 py-2 text-sm font-bold text-white"
        >
          Entrar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold text-[var(--ink)]">Perfil</h1>
      <dl className="mt-8 space-y-4 text-sm">
        <div>
          <dt className="text-[var(--muted)]">Nombre</dt>
          <dd className="mt-1 font-bold text-[var(--ink)]">{user.name}</dd>
        </div>
        <div>
          <dt className="text-[var(--muted)]">Correo</dt>
          <dd className="mt-1 text-[var(--ink)]">{user.email}</dd>
        </div>
        <div>
          <dt className="text-[var(--muted)]">Rol</dt>
          <dd className="mt-1 text-[var(--ink)]">{user.role}</dd>
        </div>
      </dl>
      <ul className="mt-10 space-y-3 text-sm">
        <li>
          <Link href="/cuenta/datos" className="text-[var(--play)] hover:underline">
            Editar datos
          </Link>
        </li>
        <li>
          <Link
            href="/cuenta/membresia"
            className="text-[var(--play)] hover:underline"
          >
            Membresía
          </Link>
        </li>
        <li>
          <Link href="/diplomas" className="text-[var(--play)] hover:underline">
            Diplomas
          </Link>
        </li>
        <li>
          <Link href="/learning" className="text-[var(--play)] hover:underline">
            Mi aprendizaje
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default function CuentaPage() {
  return (
    <div className="page-shell">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <CuentaBody />
      </Suspense>
    </div>
  );
}
