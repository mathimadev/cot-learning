import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { listDiplomasForUser } from "@/lib/diplomas";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
  }
  const diplomas = await listDiplomasForUser(userId);
  return NextResponse.json({
    diplomas: diplomas.map((d) => ({
      id: d.id,
      verificationCode: d.verificationCode,
      issuedName: d.issuedName,
      issuedAt: d.issuedAt.toISOString(),
      revokedAt: d.revokedAt?.toISOString() ?? null,
      courseId: d.courseId,
      courseTitle: d.courseTitle,
      courseSlug: d.courseSlug,
      instructor: d.instructor,
    })),
  });
}
