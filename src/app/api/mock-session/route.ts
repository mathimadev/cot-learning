import { NextResponse } from "next/server";
import { MOCK_SESSION_COOKIE, MOCK_USER } from "@/lib/mock-session";

export async function POST() {
  const res = NextResponse.json({ ok: true, user: MOCK_USER });
  res.cookies.set(MOCK_SESSION_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(MOCK_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}

export async function GET() {
  return NextResponse.json({
    hint: "POST to enable demo session, DELETE to clear",
    user: MOCK_USER,
  });
}
