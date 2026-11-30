/**
 * Demo session without Google OAuth.
 * Cookie `cot_mock_session=1` unlocks “authenticated” entitlement + Continuar.
 */

import { cookies } from "next/headers";

export const MOCK_SESSION_COOKIE = "cot_mock_session";
export const MOCK_USER = {
  id: "usr_demo",
  name: "Estudiante demo",
  email: "demo@cot.local",
  role: "STUDENT",
  certificateName: "Estudiante Demo",
} as const;

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  certificateName: string | null;
  mock: boolean;
};

export async function getAppUser(): Promise<AppUser | null> {
  const jar = await cookies();
  if (jar.get(MOCK_SESSION_COOKIE)?.value === "1") {
    return { ...MOCK_USER, mock: true };
  }
  return null;
}

export function mockSessionActiveFromCookieHeader(
  cookieHeader: string | null,
): boolean {
  if (!cookieHeader) return false;
  return /(?:^|;\s*)cot_mock_session=1(?:;|$)/.test(cookieHeader);
}
