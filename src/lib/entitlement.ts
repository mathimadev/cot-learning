/**
 * Entitlement stub — payments (Epic E2) are OUT OF SCOPE for now.
 *
 * Real access must never depend on the frontend alone. When Stripe/Mercado Pago
 * lands, replace these helpers with subscription-derived entitlements
 * (trialing → active → past_due → canceled/expired).
 */

export type EntitlementUser = {
  id: string;
  role?: string | null;
} | null;

/**
 * Catalog content access while payments are deferred.
 * - DEV_FULL_ACCESS=true → everyone (local/dev only)
 * - Otherwise any authenticated user gets catalog access
 */
export function canAccessCatalog(user: EntitlementUser): boolean {
  if (process.env.DEV_FULL_ACCESS === "true") {
    return true;
  }
  return Boolean(user?.id);
}

/** Instructors and admins can manage content in later backoffice work. */
export function canManageCourses(user: EntitlementUser): boolean {
  if (!user) return false;
  return user.role === "INSTRUCTOR" || user.role === "ADMIN";
}

export function entitlementLabel(user: EntitlementUser): string {
  if (process.env.DEV_FULL_ACCESS === "true") {
    return "DEV_FULL_ACCESS";
  }
  if (user?.id) {
    return "authenticated-stub";
  }
  return "visitor";
}
