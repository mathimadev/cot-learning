import Link from "next/link";
import { PosterCard, type PosterCourse } from "@/components/poster-card";
import {
  SectionHeading,
  type SectionIcon,
} from "@/components/section-heading";

type Props = {
  title: string;
  courses: PosterCourse[];
  seeAllHref?: string;
  emptyHint?: string;
  icon?: SectionIcon;
  /** Extra top spacing (e.g. first shelf under hero) */
  spaced?: boolean;
  id?: string;
};

/** Lightweight personal shelf (Mi lista / Continuar) — no boxed category chrome. */
export function CourseRow({
  title,
  courses,
  seeAllHref,
  emptyHint,
  icon = "list",
  spaced = false,
  id,
}: Props) {
  const actions = seeAllHref ? (
    <Link href={seeAllHref} className="stream-row-link">
      Ver todo
    </Link>
  ) : null;

  if (courses.length === 0) {
    if (!emptyHint) return null;
    return (
      <section
        className={spaced ? "catalog-shelf catalog-shelf-spaced" : "catalog-shelf"}
        aria-labelledby={id}
      >
        <SectionHeading title={title} icon={icon} actions={actions} id={id} />
        <p className="catalog-empty">{emptyHint}</p>
      </section>
    );
  }

  return (
    <section
      className={spaced ? "catalog-shelf catalog-shelf-spaced" : "catalog-shelf"}
      aria-labelledby={id}
    >
      <SectionHeading title={title} icon={icon} actions={actions} id={id} />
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
