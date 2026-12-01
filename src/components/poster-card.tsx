import type { CSSProperties } from "react";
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
};

/**
 * Fixed-size poster: geometry never changes with title/description length.
 * Title + short description appear on hover overlay only.
 */
export function PosterCard({ course, index = 0, href }: Props) {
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
        <div className="poster-hover">
          <div className="poster-hover-title">{course.title}</div>
          <p className="poster-hover-desc">{desc}</p>
          {course.comingSoon ? (
            <span className="poster-hover-soon">Próximamente</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
