import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";
import { entitlementLabel } from "@/lib/entitlement";

export const metadata = {
  title: "Membresía",
};

async function MembresiaBody() {
  await connection();
  const user = await getAppUser();
  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold text-[var(--ink)]">Membresía</h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para ver el estado de tu acceso.
        </p>
        <Link
          href="/login?next=%2Fcuenta%2Fmembresia"
          className="mt-6 inline-flex rounded-md bg-[var(--play)] px-4 py-2 text-sm font-bold text-white"
        >
          Entrar
        </Link>
      </div>
    );
  }

  const label = entitlementLabel({ id: user.id, role: user.role });

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold text-[var(--ink)]">Membresía</h1>
      <p className="mt-3 text-[var(--muted)]">
        Los pagos y suscripciones están diferidos en esta fase. Esta pantalla es
        solo un stub de configuración.
      </p>
      <div className="mt-8 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
          Estado actual
        </p>
        <p className="mt-2 text-lg font-bold text-[var(--ink)]">{label}</p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Planes, facturación y renovación llegarán cuando se reabra el epic de
          pagos. Mientras tanto, el acceso demo sigue el entitlement stub.
        </p>
      </div>
      <Link
        href="/cuenta"
        className="mt-8 inline-block text-sm text-[var(--play)] hover:underline"
      >
        ← Volver al perfil
      </Link>
    </div>
  );
}

export default function MembresiaPage() {
  return (
    <div className="page-shell">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
        <MembresiaBody />
      </Suspense>
    </div>
  );
}
