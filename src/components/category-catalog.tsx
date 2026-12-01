"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  const inputRef = useRef<HTMLInputElement>(null);

  const query = q.trim().toLowerCase();
  const searching = query.length > 0;

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (query) {
        return `${c.title} ${c.description ?? ""} ${c.category ?? ""}`
          .toLowerCase()
          .includes(query);
      }
      if (active && c.category !== active) return false;
      return true;
    });
  }, [courses, active, query]);

  useEffect(() => {
    if (!searchOpen) return;
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [searchOpen]);

  function toggleSearch() {
    setSearchOpen((open) => {
      if (open) setQ("");
      return !open;
    });
  }

  if (courses.length === 0) return null;

  return (
    <section className="catalog-shelf" aria-labelledby="catalog-heading" id="catalog">
      <SectionHeading title={heading} icon="catalog" id="catalog-heading" />

      <div className="catalog-toolbar">
        <div
          className={
            searchOpen
              ? "catalog-search catalog-search-open"
              : "catalog-search"
          }
        >
          <button
            type="button"
            className={
              searchOpen
                ? "catalog-search-toggle catalog-search-toggle-on"
                : "catalog-search-toggle"
            }
            aria-expanded={searchOpen}
            aria-controls="catalog-search-input"
            title={searchOpen ? "Cerrar búsqueda" : "Buscar cursos"}
            onClick={toggleSearch}
          >
            <svg viewBox="0 0 24 24" aria-hidden className="catalog-search-icon">
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              />
            </svg>
            <span className="sr-only">
              {searchOpen ? "Cerrar búsqueda" : "Buscar"}
            </span>
          </button>
          <label className="catalog-search-field">
            <span className="sr-only">Buscar cursos</span>
            <input
              id="catalog-search-input"
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setQ("");
                  setSearchOpen(false);
                }
              }}
              placeholder="Buscar por título o tema…"
              className="catalog-search-input"
              tabIndex={searchOpen ? 0 : -1}
              aria-hidden={!searchOpen}
            />
          </label>
        </div>

        <div
          className={
            searching
              ? "catalog-tabs catalog-tabs-muted"
              : "catalog-tabs"
          }
          role="tablist"
          aria-label="Categorías del catálogo"
        >
          {categories.map((cat) => {
            const selected = !searching && cat === active;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                className={
                  selected ? "catalog-tab catalog-tab-active" : "catalog-tab"
                }
                onClick={() => {
                  setActive(cat);
                  if (searchOpen) {
                    setQ("");
                    setSearchOpen(false);
                  }
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="stream-rail catalog-rail"
        role="tabpanel"
        aria-label={searching ? "Resultados de búsqueda" : active || "Cursos"}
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
