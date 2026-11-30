"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { registerSchema, credentialsSchema } from "@/lib/auth-schemas";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

export type AuthFormState = {
  ok: boolean;
  error?: string;
};

export async function registerUser(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Datos inválidos";
    return { ok: false, error: first };
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { ok: false, error: "Ya existe una cuenta con ese correo." };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  await prisma.user.create({
    data: {
      email,
      name: parsed.data.name,
      certificateName: parsed.data.name,
      passwordHash,
      role: "STUDENT",
    },
  });

  try {
    await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirectTo: "/learning",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return {
        ok: false,
        error: "Cuenta creada, pero no se pudo iniciar sesión. Intenta entrar.",
      };
    }
    throw err;
  }

  return { ok: true };
}

export async function loginUser(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Datos inválidos";
    return { ok: false, error: first };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email.toLowerCase(),
      password: parsed.data.password,
      redirectTo: "/learning",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, error: "Correo o contraseña incorrectos." };
    }
    throw err;
  }

  return { ok: true };
}

export async function logoutUser() {
  await signOut({ redirectTo: "/" });
  redirect("/");
}
