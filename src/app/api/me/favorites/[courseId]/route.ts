import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { addToList, removeFromList } from "@/lib/lists";

type Ctx = { params: Promise<{ courseId: string }> };

export async function POST(_req: Request, ctx: Ctx) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
  }
  const { courseId } = await ctx.params;
  const result = await addToList("favorites", userId, courseId);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ ok: true, inFavorites: true });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
  }
  const { courseId } = await ctx.params;
  const result = await removeFromList("favorites", userId, courseId);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({ ok: true, inFavorites: false });
}
