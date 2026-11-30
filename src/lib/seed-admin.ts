/**
 * Promote / create demo ADMIN from env.
 * Used by register + `npm run db:seed`.
 */

import type { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export function getSeedAdminEmail(): string | null {
  const raw = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  return raw || null;
}

export function firstUserIsAdminEnabled(): boolean {
  return process.env.FIRST_USER_IS_ADMIN === "true";
}

/** Resolve role for a newly registered user. */
export async function resolveRegistrationRole(
  email: string,
): Promise<Role> {
  const seed = getSeedAdminEmail();
  if (seed && email.toLowerCase() === seed) {
    return "ADMIN";
  }
  if (firstUserIsAdminEnabled()) {
    const count = await prisma.user.count();
    if (count === 0) return "ADMIN";
  }
  return "STUDENT";
}
