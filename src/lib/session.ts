/**
 * App session helper — Auth.js credentials session with durable User.id.
 */

import { auth } from "@/auth";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  certificateName: string | null;
};

export async function getAppUser(): Promise<AppUser | null> {
  const session = await auth();
  const u = session?.user;
  if (!u?.id) return null;
  return {
    id: u.id,
    name: u.name?.trim() || u.email || "Usuario",
    email: u.email ?? "",
    role: u.role ?? "STUDENT",
    certificateName: u.certificateName ?? null,
  };
}
