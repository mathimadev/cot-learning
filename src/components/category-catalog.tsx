"use client";

import { useMemo, useState } from "react";
import { PosterCard, type PosterCourse } from "@/components/poster-card";
import { CourseListActions } from "@/components/course-list-actions";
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

  const filtered = useMemo(() => {
    if (!active) return courses;
    return courses.filter((c) => c.category === active);
  }, [courses, active]);

  if (courses.length === 0) return null;

  return (
    <section className="catalog-shelf" aria-label={heading}>
      <div className="catalog-shelf-head">
        <h2 className="catalog-shelf-title">{heading}</h2>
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
          <p className="catalog-empty">No hay cursos en esta categoría.</p>
        ) : null}
      </div>
    </section>
  );
}
