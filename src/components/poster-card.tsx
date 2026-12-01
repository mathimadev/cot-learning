"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { CourseCover } from "@/components/course-covers";
import { categoryGradient } from "@/lib/catalog-categories";

export type PosterCourse = {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  durationMin?: number;
  comingSoon?: boolean;
};

type Props = {
  course: PosterCourse;
  index?: number;
  href?: string;
  /** Optional control overlaid on the cover (e.g. “+” add-to-list) */
  action?: ReactNode;
};

/**
 * Fixed-size poster: geometry never changes with title/description length.
 * Title is always visible on the cover; hover reveals title + short description.
 */
export function PosterCard({ course, index = 0, href, action }: Props) {
  const to = href ?? `/catalog/${course.slug}`;
  const tint = categoryGradient(course.category ?? "");
  const desc =
    course.description?.trim() ||
    (course.comingSoon ? "Próximamente" : course.category ?? "");

  return (
    <Link
      href={to}
      className="poster-card"
      style={
        {
          "--poster-from": tint.from,
          "--poster-to": tint.to,
        } as CSSProperties
      }
      aria-label={course.title}
    >
      <div className="poster-frame">
        <CourseCover
          slug={course.slug}
          title={course.title}
          category={course.category}
          index={index}
        />
        <div className="poster-tint" aria-hidden />
        <div className="poster-title-bar">
          <div className="poster-title-bar-text">{course.title}</div>
        </div>
        <div className="poster-hover">
          <div className="poster-hover-title">{course.title}</div>
          <p className="poster-hover-desc">{desc}</p>
          {course.comingSoon ? (
            <span className="poster-hover-soon">Próximamente</span>
          ) : null}
        </div>
        {action ? (
          <div
            className="poster-action-slot"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onKeyDown={(e) => e.stopPropagation()}
          >
            {action}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
