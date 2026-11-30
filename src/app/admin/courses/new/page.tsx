import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { requireStaff, isAdminRole } from "@/lib/rbac";
import { CreateCourseForm } from "@/components/admin-forms";

export const metadata = {
  title: "Nuevo curso · Backoffice",
};

async function NewCourseBody() {
  await connection();
  const user = await requireStaff();
  const admin = isAdminRole(user.role);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-[var(--muted)]">
          <Link
            href="/admin/courses"
            className="text-[var(--accent)] hover:underline"
          >
            Cursos
          </Link>
          {" / Nuevo"}
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
          Crear curso
        </h2>
      </div>
      <CreateCourseForm isAdmin={admin} />
    </div>
  );
}

export default function NewCoursePage() {
  return (
    <Suspense fallback={<p className="text-[var(--muted)]">Cargando…</p>}>
      <NewCourseBody />
    </Suspense>
  );
}
