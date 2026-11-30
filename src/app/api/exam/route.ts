import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getExamForCourse, isWineCourse } from "@/lib/wine-courses";
import { saveExamAttempt } from "@/lib/exam-store";
import { lessonsCompletedForCourse } from "@/lib/course-status";
import { maybeIssueCertificate } from "@/lib/diplomas";
import { flattenLessons, DEMO_COURSES } from "@/lib/demo-data";
import { upsertProgress } from "@/lib/progress-store";

const bodySchema = z.object({
  courseId: z.string().min(1),
  answers: z.record(z.string(), z.number().int().min(0).max(10)),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Inicia sesión para presentar el examen y obtener el diploma" },
      { status: 401 },
    );
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { courseId, answers } = parsed.data;
  if (!isWineCourse(courseId)) {
    return NextResponse.json({ error: "Curso sin examen" }, { status: 404 });
  }

  const exam = getExamForCourse(courseId);
  if (!exam) {
    return NextResponse.json({ error: "Examen no encontrado" }, { status: 404 });
  }

  if (!lessonsCompletedForCourse(userId, courseId)) {
    return NextResponse.json(
      { error: "Completa todas las lecciones antes del examen" },
      { status: 403 },
    );
  }

  let correct = 0;
  for (const q of exam.questions) {
    if (answers[q.id] === q.correctIndex) correct += 1;
  }
  const total = exam.questions.length;
  const scorePct = Math.round((correct / total) * 100);
  const passed = scorePct >= exam.passPct;

  const attempt = saveExamAttempt({
    userId,
    courseId,
    scorePct,
    passed,
    answers,
    attemptedAt: new Date().toISOString(),
  });

  let diploma = null;
  if (attempt.passed) {
    // Ensure lesson rows exist as completed so status + diploma stay consistent
    const course = DEMO_COURSES.find((c) => c.id === courseId);
    if (course) {
      for (const lesson of flattenLessons(course)) {
        upsertProgress({
          userId,
          lessonId: lesson.id,
          courseId,
          progress: 1,
          position: 0,
          completed: true,
        });
      }
    }
    diploma = await maybeIssueCertificate(userId, courseId);
  }

  return NextResponse.json({
    ok: true,
    scorePct: attempt.scorePct,
    passed: attempt.passed,
    correctCount: correct,
    total,
    diploma: diploma
      ? {
          verificationCode: diploma.verificationCode,
          courseTitle: diploma.courseTitle,
          issuedName: diploma.issuedName,
        }
      : null,
  });
}

export async function GET(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id;
  const courseId = req.nextUrl.searchParams.get("courseId");
  if (!userId || !courseId) {
    return NextResponse.json({ attempt: null });
  }
  const { getExamAttempt } = await import("@/lib/exam-store");
  return NextResponse.json({ attempt: getExamAttempt(userId, courseId) });
}
