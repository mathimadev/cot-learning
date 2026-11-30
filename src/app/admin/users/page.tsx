import { Suspense } from "react";
import { connection } from "next/server";
import { requireAdmin, ROLE_LABELS } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { RoleSelectForm } from "@/components/admin-forms";
import type { Role } from "@prisma/client";

export const metadata = {
  title: "Usuarios · Backoffice",
};

async function UsersBody() {
  await connection();
  await requireAdmin();

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
          Usuarios
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Asigna roles STUDENT, INSTRUCTOR o ADMIN. El cambio aplica en la
          siguiente petición autenticada.
        </p>
      </div>

      <div className="overflow-x-auto border-t border-[var(--border)]">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-[var(--muted)]">
              <th className="py-3 pr-4 font-medium">Email</th>
              <th className="py-3 pr-4 font-medium">Id</th>
              <th className="py-3 pr-4 font-medium">Rol actual</th>
              <th className="py-3 font-medium">Cambiar rol</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-[var(--border)]">
                <td className="py-3 pr-4 text-[var(--ink)]">
                  <div>{u.email}</div>
                  {u.name ? (
                    <div className="text-xs text-[var(--muted)]">{u.name}</div>
                  ) : null}
                </td>
                <td className="py-3 pr-4 font-mono text-xs text-[var(--muted)]">
                  {u.id}
                </td>
                <td className="py-3 pr-4">{ROLE_LABELS[u.role as Role]}</td>
                <td className="py-3">
                  <RoleSelectForm userId={u.id} role={u.role} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">Cargando usuarios…</p>}>
      <UsersBody />
    </Suspense>
  );
}
