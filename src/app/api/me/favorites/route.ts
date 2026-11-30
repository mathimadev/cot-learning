import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { listCoursesForUser } from "@/lib/lists";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
  }
  const courses = await listCoursesForUser("favorites", userId);
  return NextResponse.json({ courses });
}
