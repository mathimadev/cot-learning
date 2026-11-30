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

async function HomeBody() {
  await connection();
  const user = await getAppUser();
  const courses = await listPublishedCourses();
  const featured =
    courses.find((c) => c.slug === "aragon-vinos") ?? courses[0];

  const wine = courses.filter((c) => c.category === "Enología");
  const demos = courses.filter((c) => c.category !== "Enología");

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
    category: c.category,
    level: c.level,
    durationMin: c.durationMin,
  }));

  const unlocked = canAccessCatalog(
    user ? { id: user.id, role: user.role } : null,
  );

  let playHref = featured ? `/catalog/${featured.slug}` : "/catalog";
  if (featured && unlocked) {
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
            level: featured.level,
            durationMin: featured.durationMin,
            instructor: featured.instructor,
            lessonCount: featured.lessonCount,
            playHref,
          }}
        />
      ) : null}

      <div className="stream-rows">
        <CourseRow
          title="Mi lista"
          courses={myList.map((c) => ({
            slug: c.slug,
            title: c.title,
            category: c.category,
            level: c.level,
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

        <CourseRow
          title="Enología"
          courses={wine}
          seeAllHref="/catalog"
        />

        <CourseRow
          title="Destacados"
          courses={demos}
          seeAllHref="/catalog"
        />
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
