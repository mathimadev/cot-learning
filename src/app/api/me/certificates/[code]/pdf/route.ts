import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDiplomaForUser } from "@/lib/diplomas";
import { buildDiplomaPdf } from "@/lib/diploma-pdf";

type Params = { params: Promise<{ code: string }> };

export async function GET(_req: Request, { params }: Params) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Debes iniciar sesión" }, { status: 401 });
  }

  const { code } = await params;
  const diploma = await getDiplomaForUser(userId, decodeURIComponent(code));
  if (!diploma) {
    return NextResponse.json({ error: "Diploma no encontrado" }, { status: 404 });
  }
  if (diploma.revokedAt) {
    return NextResponse.json({ error: "Diploma revocado" }, { status: 410 });
  }

  const pdf = await buildDiplomaPdf(diploma);
  const filename = `diploma-${diploma.verificationCode}.pdf`;

  return new NextResponse(Buffer.from(pdf), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
