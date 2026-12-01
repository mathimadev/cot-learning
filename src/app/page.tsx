import { Suspense } from "react";
import { connection } from "next/server";
import { listPublishedCourses, findCourse, flattenLessons } from "@/lib/catalog";
import { getAppUser } from "@/lib/session";
import { listCoursesForUser } from "@/lib/lists";
import { listProgressForUser } from "@/lib/progress-store";
import { DEMO_COURSES } from "@/lib/demo-data";
import { canAccessCatalog } from "@/lib/entitlement";
import { HeroBanner } from "@/components/hero-banner";
import { CourseRow } from "@/components/course-row";
import {
  CATALOG_CATEGORY_ORDER,
  FEATURED_COURSE_SLUG,
} from "@/lib/catalog-categories";

async function HomeBody() {
  await connection();
  const user = await getAppUser();
  const courses = await listPublishedCourses();
  const featured =
    courses.find((c) => c.slug === FEATURED_COURSE_SLUG) ?? courses[0];

  let myList = user ? await listCoursesForUser("wishlist", user.id) : [];
  if (myList.length === 0 && user) {
    myList = await listCoursesForUser("favorites", user.id);
  }

  const progressRows = user ? listProgressForUser(user.id) : [];
  const byCourse = new Map<string, typeof progressRows>();
  for (const r of progressRows) {
    const list = byCourse.get(r.courseId) ?? [];
    list.push(r);
    byCourse.set(r.courseId, list);
  }

  const continueWatching = DEMO_COURSES.filter((course) => {
    if (course.comingSoon) return false;
    const prog = byCourse.get(course.id);
    if (!prog || prog.length === 0) return false;
    const lessons = flattenLessons(course);
    const done = new Set(
      prog.filter((p) => p.completed).map((p) => p.lessonId),
    );
    return done.size < lessons.length;
  }).map((c) => ({
    slug: c.slug,
    title: c.title,
    description: c.description,
    category: c.category,
    durationMin: c.durationMin,
    comingSoon: c.comingSoon,
  }));

  const unlocked = canAccessCatalog(
    user ? { id: user.id, role: user.role } : null,
  );

  // Featured is a placeholder card — PLAY goes to its catalog page.
  let playHref = featured ? `/catalog/${featured.slug}` : "/catalog";
  if (featured && unlocked && !featured.comingSoon) {
    const detail = findCourse(featured.slug);
    const first = detail ? flattenLessons(detail)[0] : null;
    if (first) {
      playHref = `/learn/${featured.slug}/${first.slug}`;
    }
  }

  return (
    <div className="stream-page">
      {featured ? (
        <HeroBanner
          course={{
            slug: featured.slug,
            title: featured.title,
            description: featured.description,
            category: featured.category,
            durationMin: featured.durationMin,
            instructor: featured.instructor,
            lessonCount: featured.lessonCount,
            playHref,
            comingSoon: featured.comingSoon,
          }}
        />
      ) : null}

      <div className="stream-rows">
        <CourseRow
          title="Mi lista"
          courses={myList.map((c) => ({
            slug: c.slug,
            title: c.title,
            description: c.description,
            category: c.category,
            durationMin: c.durationMin,
          }))}
          seeAllHref="/learning"
          emptyHint={
            user
              ? "Guarda cursos en wishlist o favoritos para verlos aquí."
              : "Inicia sesión para armar tu lista."
          }
        />

        {continueWatching.length > 0 ? (
          <CourseRow
            title="Continuar viendo"
            courses={continueWatching}
            seeAllHref="/learning"
          />
        ) : null}

        {CATALOG_CATEGORY_ORDER.map((cat) => {
          const row = courses
            .filter((c) => c.category === cat)
            .map((c) => ({
              slug: c.slug,
              title: c.title,
              description: c.description,
              category: c.category,
              durationMin: c.durationMin,
              comingSoon: c.comingSoon,
            }));
          if (row.length === 0) return null;
          return (
            <CourseRow
              key={cat}
              title={cat}
              courses={row}
              seeAllHref="/catalog"
            />
          );
        })}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="stream-hero">
          <div className="stream-hero-content">
            <p className="text-[var(--muted)]">Cargando…</p>
          </div>
        </div>
      }
    >
      <HomeBody />
    </Suspense>
  );
}
