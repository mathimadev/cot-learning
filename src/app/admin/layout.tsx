import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { requireStaff, isAdminRole, ROLE_LABELS } from "@/lib/rbac";
import type { Role } from "@prisma/client";

export const metadata = {
  title: "Backoffice",
};

/** Auth-gated admin UI — always dynamic. */
export const instant = false;

async function AdminShell({ children }: { children: React.ReactNode }) {
  await connection();
  const user = await requireStaff();
  const admin = isAdminRole(user.role);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-[var(--muted)]">
            Backoffice · {ROLE_LABELS[user.role as Role] ?? user.role}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
            Panel
          </h1>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm">
          <Link href="/admin" className="text-[var(--accent)] hover:underline">
            Inicio
          </Link>
          <Link
            href="/admin/courses"
            className="text-[var(--accent)] hover:underline"
          >
            Cursos
          </Link>
          {admin ? (
            <Link
              href="/admin/users"
              className="text-[var(--accent)] hover:underline"
            >
              Usuarios
            </Link>
          ) : null}
          <Link href="/catalog" className="text-[var(--muted)] hover:underline">
            Ver catálogo
          </Link>
        </nav>
      </div>
      {children}
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 text-[var(--muted)]">
          Cargando panel…
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
