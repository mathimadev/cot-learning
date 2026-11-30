"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const MAX_CERTIFICATE_EDITS = 5;

const nameSchema = z
  .string()
  .trim()
  .min(2, "El nombre debe tener al menos 2 caracteres")
  .max(80, "Máximo 80 caracteres");

export type CertificateNameState = {
  ok?: boolean;
  error?: string;
};

export async function updateCertificateName(
  _prev: CertificateNameState,
  formData: FormData,
): Promise<CertificateNameState> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return { error: "Debes iniciar sesión" };
  }

  const parsed = nameSchema.safeParse(formData.get("certificateName"));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Nombre inválido" };
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return { error: "Usuario no encontrado" };

  if (
    user.certificateName &&
    user.certificateName !== parsed.data &&
    user.certificateEdits >= MAX_CERTIFICATE_EDITS
  ) {
    return {
      error: `Alcanzaste el límite de ${MAX_CERTIFICATE_EDITS} cambios de nombre.`,
    };
  }

  const same =
    (user.certificateName ?? "").trim() === parsed.data;
  await prisma.user.update({
    where: { id: userId },
    data: same
      ? { certificateName: parsed.data }
      : {
          certificateName: parsed.data,
          certificateEdits: { increment: user.certificateName ? 1 : 0 },
        },
  });

  revalidatePath("/diplomas");
  return { ok: true };
}
