import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroBackdrop } from "@/components/course-covers";
import { categoryGradient } from "@/lib/catalog-categories";

export type HeroCourse = {
  slug: string;
  title: string;
  description: string;
  category: string;
  durationMin?: number;
  instructor?: string;
  lessonCount?: number;
  playHref: string;
  comingSoon?: boolean;
};

type Props = {
  course: HeroCourse;
};

export function HeroBanner({ course }: Props) {
  const tint = categoryGradient(course.category);
  return (
    <section className="stream-hero" aria-label="Curso destacado">
      <HeroBackdrop
        slug={course.slug}
        title={course.title}
        category={course.category}
      />
      <div className="stream-hero-content">
        <p className="stream-hero-kicker">{course.category}</p>
        <h1 className="stream-hero-title">{course.title}</h1>
        <div className="stream-hero-meta">
          {course.durationMin != null ? (
            <span>{course.durationMin} min</span>
          ) : null}
          {course.lessonCount != null && course.lessonCount > 0 ? (
            <span>{course.lessonCount} lecciones</span>
          ) : null}
          {course.comingSoon ? <span>Próximamente</span> : null}
          {course.instructor ? <span>{course.instructor}</span> : null}
        </div>
        <p className="stream-hero-desc">{course.description}</p>
        <Link
          href={course.playHref}
          className="stream-play btn-cat"
          style={
            {
              "--cat-from": tint.from,
              "--cat-to": tint.to,
            } as CSSProperties
          }
        >
          <span className="stream-play-icon" aria-hidden />
          Reproducir
        </Link>
      </div>
    </section>
  );
}
