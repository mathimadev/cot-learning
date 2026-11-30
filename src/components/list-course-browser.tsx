"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ListedCourse } from "@/lib/lists";
import { CourseListActions } from "@/components/course-list-actions";

type Props = {
  courses: ListedCourse[];
  kind: "wishlist" | "favorites";
  signedIn: boolean;
};

const STATUS_FILTERS = [
  { value: "", label: "Todos los estados" },
  { value: "NOT_STARTED", label: "No iniciado" },
  { value: "IN_PROGRESS", label: "En progreso" },
  { value: "COMPLETED", label: "Completado" },
] as const;

type SortKey = "recent" | "title" | "status";

export function ListCourseBrowser({ courses, kind, signedIn }: Props) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<SortKey>("recent");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let rows = courses.filter((c) => {
      if (status && c.learningStatus !== status) return false;
      if (!query) return true;
      return `${c.title} ${c.description} ${c.category}`
        .toLowerCase()
        .includes(query);
    });
    rows = [...rows].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title, "es");
      if (sort === "status") {
        return a.learningStatus.localeCompare(b.learningStatus);
      }
      return b.listCreatedAt.localeCompare(a.listCreatedAt);
    });
    return rows;
  }, [courses, q, status, sort]);

  const emptyLabel =
    kind === "wishlist"
      ? "Tu wishlist está vacía."
      : "Aún no tienes favoritos.";

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm text-[var(--muted)]">
          Buscar
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Título o tema…"
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--muted)]">
          Estado
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)]"
          >
            {STATUS_FILTERS.map((f) => (
              <option key={f.value || "all"} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--muted)]">
          Orden
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)]"
          >
            <option value="recent">Más recientes</option>
            <option value="title">Título</option>
            <option value="status">Estado</option>
          </select>
        </label>
      </div>

      <p className="mb-6 text-sm text-[var(--muted)]">
        {filtered.length} curso{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <p className="text-[var(--muted)]">
          {courses.length === 0 ? emptyLabel : "No hay cursos con esos filtros."}{" "}
          <Link href="/catalog" className="text-[var(--accent)] hover:underline">
            Ir al catálogo
          </Link>
        </p>
      ) : (
        <ul className="space-y-8">
          {filtered.map((course) => (
            <li
              key={course.id}
              className="border-t border-[var(--border)] pt-5"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {course.category} · {course.learningStatusLabel}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                <Link
                  href={`/catalog/${course.slug}`}
                  className="hover:underline"
                >
                  {course.title}
                </Link>
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                {course.description}
              </p>
              <CourseListActions
                courseId={course.id}
                signedIn={signedIn}
                initialInWishlist={course.inWishlist}
                initialInFavorites={course.inFavorites}
                returnTo={kind === "wishlist" ? "/wishlist" : "/favorites"}
                compact
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
