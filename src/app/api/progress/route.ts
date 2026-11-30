import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getProgress,
  listProgressForUser,
  upsertProgress,
} from "@/lib/progress-store";
import { MOCK_USER, mockSessionActiveFromCookieHeader } from "@/lib/mock-session";

const bodySchema = z.object({
  lessonId: z.string().min(1),
  courseId: z.string().min(1),
  progress: z.number().min(0).max(1),
  position: z.number().min(0),
  completed: z.boolean().optional(),
});

function resolveUserId(req: NextRequest): string {
  if (mockSessionActiveFromCookieHeader(req.headers.get("cookie"))) {
    return MOCK_USER.id;
  }
  // Anonymous demo bucket — still persists in-memory for the process lifetime.
  return "usr_anon";
}

export async function GET(req: NextRequest) {
  const userId = resolveUserId(req);
  const lessonId = req.nextUrl.searchParams.get("lessonId");
  if (lessonId) {
    return NextResponse.json({
      userId,
      record: getProgress(userId, lessonId),
    });
  }
  return NextResponse.json({
    userId,
    records: listProgressForUser(userId),
  });
}

export async function POST(req: NextRequest) {
  const userId = resolveUserId(req);
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const record = upsertProgress({
    userId,
    ...parsed.data,
    completed: parsed.data.completed ?? parsed.data.progress >= 0.9,
  });
  return NextResponse.json({ ok: true, record });
}
