/**
 * Client-side pending list intent for guests (US-4.1 CA2).
 * Stored in sessionStorage before login; completed after return.
 */

export type PendingListIntent = {
  kind: "wishlist" | "favorites";
  courseId: string;
  returnTo: string;
};

const KEY = "cot_pending_list_intent";

export function savePendingListIntent(intent: PendingListIntent): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(intent));
}

export function readPendingListIntent(): PendingListIntent | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as PendingListIntent;
    if (
      (parsed.kind === "wishlist" || parsed.kind === "favorites") &&
      typeof parsed.courseId === "string" &&
      typeof parsed.returnTo === "string"
    ) {
      return parsed;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function clearPendingListIntent(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(KEY);
}
