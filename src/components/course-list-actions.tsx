"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { savePendingListIntent } from "@/lib/list-intent";

type Props = {
  courseId: string;
  signedIn: boolean;
  initialInWishlist: boolean;
  initialInFavorites: boolean;
  returnTo: string;
  /** Compact buttons for catalog cards */
  compact?: boolean;
};

async function toggleList(
  kind: "wishlist" | "favorites",
  courseId: string,
  currentlyOn: boolean,
): Promise<boolean> {
  const path =
    kind === "wishlist"
      ? `/api/me/wishlist/${encodeURIComponent(courseId)}`
      : `/api/me/favorites/${encodeURIComponent(courseId)}`;
  const res = await fetch(path, { method: currentlyOn ? "DELETE" : "POST" });
  if (res.status === 401) return currentlyOn;
  if (!res.ok) throw new Error("list toggle failed");
  return !currentlyOn;
}

function CourseListActionsInner({
  courseId,
  signedIn,
  initialInWishlist,
  initialInFavorites,
  returnTo,
  compact = false,
}: Props) {
  const router = useRouter();
  const [inWishlist, setInWishlist] = useState(initialInWishlist);
  const [inFavorites, setInFavorites] = useState(initialInFavorites);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function requireAuth(kind: "wishlist" | "favorites") {
    savePendingListIntent({ kind, courseId, returnTo });
    const next = encodeURIComponent(returnTo);
    router.push(`/login?next=${next}`);
  }

  function onToggle(kind: "wishlist" | "favorites") {
    setError(null);
    if (!signedIn) {
      requireAuth(kind);
      return;
    }
    const current = kind === "wishlist" ? inWishlist : inFavorites;
    // Optimistic
    if (kind === "wishlist") setInWishlist(!current);
    else setInFavorites(!current);

    startTransition(async () => {
      try {
        const next = await toggleList(kind, courseId, current);
        if (kind === "wishlist") setInWishlist(next);
        else setInFavorites(next);
        router.refresh();
      } catch {
        if (kind === "wishlist") setInWishlist(current);
        else setInFavorites(current);
        setError("No se pudo actualizar. Intenta de nuevo.");
      }
    });
  }

  const btn =
    "rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm transition-colors hover:border-[var(--accent)] disabled:opacity-60";
  const active = "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]";

  if (!signedIn && compact) {
    return (
      <p className="mt-3 text-xs text-[var(--muted)]">
        <Link
          href={`/login?next=${encodeURIComponent(returnTo)}`}
          className="text-[var(--accent)] hover:underline"
          onClick={() =>
            savePendingListIntent({
              kind: "wishlist",
              courseId,
              returnTo,
            })
          }
        >
          Inicia sesión
        </Link>{" "}
        para guardar en wishlist o favoritos.
      </p>
    );
  }

  return (
    <div className={compact ? "mt-3" : "mt-6"}>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() => onToggle("wishlist")}
          className={`${btn} ${inWishlist ? active : "text-[var(--muted)]"}`}
          aria-pressed={inWishlist}
        >
          {inWishlist ? "En wishlist" : "Wishlist"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => onToggle("favorites")}
          className={`${btn} ${inFavorites ? active : "text-[var(--muted)]"}`}
          aria-pressed={inFavorites}
        >
          {inFavorites ? "Favorito" : "Favoritos"}
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Remount when server membership changes after router.refresh(). */
export function CourseListActions(props: Props) {
  const key = `${props.courseId}:${props.initialInWishlist}:${props.initialInFavorites}`;
  return <CourseListActionsInner key={key} {...props} />;
}
