import Link from "next/link";
import { PosterCard, type PosterCourse } from "@/components/poster-card";

type Props = {
  title: string;
  courses: PosterCourse[];
  seeAllHref?: string;
  emptyHint?: string;
};

export function CourseRow({
  title,
  courses,
  seeAllHref,
  emptyHint,
}: Props) {
  if (courses.length === 0) {
    if (!emptyHint) return null;
    return (
      <section className="stream-row">
        <div className="stream-row-head">
          <h2 className="stream-row-title">{title}</h2>
        </div>
        <p className="px-7 text-sm text-[var(--muted)] sm:px-10 lg:px-12">{emptyHint}</p>
      </section>
    );
  }

  return (
    <section className="stream-row">
      <div className="stream-row-head">
        <h2 className="stream-row-title">{title}</h2>
        {seeAllHref ? (
          <Link href={seeAllHref} className="stream-row-link">
            Ver todo
          </Link>
        ) : null}
      </div>
      <div className="stream-rail" role="list">
        {courses.map((course, i) => (
          <div key={course.slug} role="listitem">
            <PosterCard course={course} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
