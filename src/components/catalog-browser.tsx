"use client";

import { useMemo, useState } from "react";
import type { CatalogCourse } from "@/lib/catalog";
import { DEMO_CATEGORIES, DEMO_LEVELS } from "@/lib/demo-data";
import { CourseListActions } from "@/components/course-list-actions";
import { PosterCard } from "@/components/poster-card";

type Membership = { inWishlist: boolean; inFavorites: boolean };

type Props = {
  courses: CatalogCourse[];
  unlocked: boolean;
  signedIn: boolean;
  membership: Record<string, Membership>;
};

export function CatalogBrowser({
  courses,
  unlocked,
  signedIn,
  membership,
}: Props) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (category && c.category !== category) return false;
      if (level && c.level !== level) return false;
      if (!query) return true;
      return `${c.title} ${c.description} ${c.category} ${c.instructor ?? ""}`
        .toLowerCase()
        .includes(query);
    });
  }, [courses, q, category, level]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm text-[var(--muted)]">
          Buscar
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Título, tema, instructor…"
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--muted)]">
          Categoría
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)]"
          >
            <option value="">Todas</option>
            {DEMO_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-[var(--muted)]">
          Nivel
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)]"
          >
            <option value="">Todos</option>
            {DEMO_LEVELS.map((l) => (
              <option key={l} value={l}>
                {l.toLowerCase()}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-6 text-sm text-[var(--muted)]">
        {filtered.length} curso{filtered.length === 1 ? "" : "s"}
        {!unlocked ? " · algunos requieren acceso" : ""}
      </p>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((course, i) => {
          const flags = membership[course.id] ?? {
            inWishlist: false,
            inFavorites: false,
          };
          return (
            <li key={course.id} className="min-w-0">
              <PosterCard course={course} index={i} />
              <CourseListActions
                courseId={course.id}
                signedIn={signedIn}
                initialInWishlist={flags.inWishlist}
                initialInFavorites={flags.inFavorites}
                returnTo={`/catalog/${course.slug}`}
                compact
              />
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <p className="text-[var(--muted)]">No hay cursos con esos filtros.</p>
      )}
    </div>
  );
}
