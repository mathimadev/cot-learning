import Link from "next/link";
import { CourseCover } from "@/components/course-covers";

export type PosterCourse = {
  slug: string;
  title: string;
  category?: string;
  level?: string;
  durationMin?: number;
};

type Props = {
  course: PosterCourse;
  index?: number;
  href?: string;
  subtitle?: string;
};

export function PosterCard({
  course,
  index = 0,
  href,
  subtitle,
}: Props) {
  const to = href ?? `/catalog/${course.slug}`;
  const sub =
    subtitle ??
    [course.category, course.level?.toLowerCase(), course.durationMin != null ? `${course.durationMin} min` : null]
      .filter(Boolean)
      .join(" · ");

  return (
    <Link href={to} className="poster-card">
      <div className="poster-frame">
        <CourseCover
          slug={course.slug}
          title={course.title}
          index={index}
        />
      </div>
      <div className="poster-meta">
        <div className="poster-title">{course.title}</div>
        {sub ? <div className="poster-sub">{sub}</div> : null}
      </div>
    </Link>
  );
}
