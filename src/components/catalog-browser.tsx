"use client";

import { useMemo, useState } from "react";
import type { CatalogCourse } from "@/lib/catalog";
import { CourseListActions } from "@/components/course-list-actions";
import { PosterCard } from "@/components/poster-card";
import { CATALOG_CATEGORY_ORDER } from "@/lib/catalog-categories";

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
  const categories = useMemo(() => {
    const present = new Set(courses.map((c) => c.category));
    return CATALOG_CATEGORY_ORDER.filter((c) => present.has(c));
  }, [courses]);
  const [category, setCategory] = useState(() => categories[0] ?? "");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (category && c.category !== category) return false;
      if (!query) return true;
      return `${c.title} ${c.description} ${c.category} ${c.instructor ?? ""}`
        .toLowerCase()
        .includes(query);
    });
  }, [courses, q, category]);

  return (
    <div className="catalog-page-browser">
      <div className="catalog-page-tools">
        <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm text-[var(--muted)]">
          Buscar
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Título, tema, instructor…"
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </label>
      </div>

      <div
        className="catalog-tabs"
        role="tablist"
        aria-label="Categorías del catálogo"
      >
        {categories.map((cat) => {
          const selected = cat === category;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected}
              className={
                selected ? "catalog-tab catalog-tab-active" : "catalog-tab"
              }
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <p className="catalog-count">
        {filtered.length} curso{filtered.length === 1 ? "" : "s"}
        {!unlocked ? " · algunos requieren acceso" : ""}
      </p>

      <div className="stream-rail catalog-rail" role="tabpanel">
        {filtered.map((course, i) => {
          const flags = membership[course.id] ?? {
            inWishlist: false,
            inFavorites: false,
          };
          return (
            <div key={course.id} role="listitem" className="poster-slot">
              <PosterCard
                course={{
                  slug: course.slug,
                  title: course.title,
                  description: course.description,
                  category: course.category,
                  durationMin: course.durationMin,
                  comingSoon: course.comingSoon,
                }}
                index={i}
              />
              <div className="poster-actions">
                <CourseListActions
                  courseId={course.id}
                  signedIn={signedIn}
                  initialInWishlist={flags.inWishlist}
                  initialInFavorites={flags.inFavorites}
                  returnTo={`/catalog/${course.slug}`}
                  compact
                />
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="catalog-empty">No hay cursos con esos filtros.</p>
      )}
    </div>
  );
}
