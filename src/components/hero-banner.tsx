import Link from "next/link";
import { HeroBackdrop } from "@/components/course-covers";

export type HeroCourse = {
  slug: string;
  title: string;
  description: string;
  category: string;
  level: string;
  durationMin: number;
  instructor?: string;
  lessonCount?: number;
  playHref: string;
};

type Props = {
  course: HeroCourse;
};

export function HeroBanner({ course }: Props) {
  return (
    <section className="stream-hero" aria-label="Curso destacado">
      <HeroBackdrop slug={course.slug} title={course.title} />
      <div className="stream-hero-content">
        <h1 className="stream-hero-title">{course.title}</h1>
        <div className="stream-hero-meta">
          <span>{course.category}</span>
          <span>{course.level.toLowerCase()}</span>
          <span>{course.durationMin} min</span>
          {course.lessonCount != null ? (
            <span>{course.lessonCount} lecciones</span>
          ) : null}
          {course.instructor ? <span>{course.instructor}</span> : null}
        </div>
        <p className="stream-hero-desc">{course.description}</p>
        <Link href={course.playHref} className="stream-play">
          <span className="stream-play-icon" aria-hidden />
          Reproducir
        </Link>
      </div>
    </section>
  );
}
