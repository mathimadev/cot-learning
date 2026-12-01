"use client";

import { useMemo, useState } from "react";
import { PosterCard, type PosterCourse } from "@/components/poster-card";
import { CourseListActions } from "@/components/course-list-actions";
import { SectionHeading } from "@/components/section-heading";
import { CATALOG_CATEGORY_ORDER } from "@/lib/catalog-categories";

export type CatalogPoster = PosterCourse & {
  id?: string;
  inWishlist?: boolean;
};

type Props = {
  courses: CatalogPoster[];
  heading?: string;
  signedIn?: boolean;
};

export function CategoryCatalog({
  courses,
  heading = "Catálogo",
  signedIn = false,
}: Props) {
  const categories = useMemo(() => {
    const present = new Set(courses.map((c) => c.category).filter(Boolean));
    return CATALOG_CATEGORY_ORDER.filter((c) => present.has(c));
  }, [courses]);

  const [active, setActive] = useState<string>(() => categories[0] ?? "");
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (active && c.category !== active) return false;
      if (!query) return true;
      return `${c.title} ${c.description ?? ""} ${c.category ?? ""}`
        .toLowerCase()
        .includes(query);
    });
  }, [courses, active, q]);

  if (courses.length === 0) return null;

  return (
    <section className="catalog-shelf" aria-labelledby="catalog-heading" id="catalog">
      <SectionHeading
        title={heading}
        icon="catalog"
        id="catalog-heading"
        actions={
          <button
            type="button"
            className={
              searchOpen
                ? "catalog-search-toggle catalog-search-toggle-on"
                : "catalog-search-toggle"
            }
            aria-expanded={searchOpen}
            aria-controls="catalog-search-panel"
            title="Buscar cursos"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" aria-hidden className="catalog-search-icon">
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              />
            </svg>
            <span className="sr-only">Buscar</span>
          </button>
        }
      />

      <div
        id="catalog-search-panel"
        className={
          searchOpen
            ? "catalog-search-panel catalog-search-panel-open"
            : "catalog-search-panel"
        }
        aria-hidden={!searchOpen}
      >
        <label className="catalog-search-label">
          <span className="sr-only">Buscar cursos</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por título o tema…"
            className="catalog-search-input"
            autoFocus={searchOpen}
          />
        </label>
      </div>

      <div
        className="catalog-tabs"
        role="tablist"
        aria-label="Categorías del catálogo"
      >
        {categories.map((cat) => {
          const selected = cat === active;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected}
              className={
                selected ? "catalog-tab catalog-tab-active" : "catalog-tab"
              }
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div
        className="stream-rail catalog-rail"
        role="tabpanel"
        aria-label={active || "Cursos"}
      >
        {filtered.map((course, i) => (
          <div key={course.slug} role="listitem" className="poster-slot">
            <PosterCard
              course={course}
              index={i}
              action={
                course.id ? (
                  <CourseListActions
                    courseId={course.id}
                    signedIn={signedIn}
                    initialInWishlist={Boolean(course.inWishlist)}
                    returnTo={`/catalog/${course.slug}`}
                    compact
                  />
                ) : null
              }
            />
          </div>
        ))}
        {filtered.length === 0 ? (
          <p className="catalog-empty">No hay cursos con esos filtros.</p>
        ) : null}
      </div>
    </section>
  );
}
