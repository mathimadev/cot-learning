import Link from "next/link";
import { PosterCard, type PosterCourse } from "@/components/poster-card";

type Props = {
  title: string;
  courses: PosterCourse[];
  seeAllHref?: string;
  emptyHint?: string;
};

/** Lightweight personal shelf (Mi lista / Continuar) — no boxed category chrome. */
export function CourseRow({
  title,
  courses,
  seeAllHref,
  emptyHint,
}: Props) {
  if (courses.length === 0) {
    if (!emptyHint) return null;
    return (
      <section className="catalog-shelf">
        <div className="catalog-shelf-head">
          <h2 className="catalog-shelf-title">{title}</h2>
        </div>
        <p className="catalog-empty">{emptyHint}</p>
      </section>
    );
  }

  return (
    <section className="catalog-shelf">
      <div className="catalog-shelf-head">
        <h2 className="catalog-shelf-title">{title}</h2>
        {seeAllHref ? (
          <Link href={seeAllHref} className="stream-row-link">
            Ver todo
          </Link>
        ) : null}
      </div>
      <div className="stream-rail catalog-rail" role="list">
        {courses.map((course, i) => (
          <div key={course.slug} role="listitem" className="poster-slot">
            <PosterCard course={course} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
