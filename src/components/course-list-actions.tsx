"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type MouseEvent } from "react";
import { savePendingListIntent } from "@/lib/list-intent";

type Props = {
  courseId: string;
  signedIn: boolean;
  initialInWishlist: boolean;
  returnTo: string;
  /** Compact “+” control for catalog posters */
  compact?: boolean;
};

async function toggleWishlist(
  courseId: string,
  currentlyOn: boolean,
): Promise<boolean> {
  const path = `/api/me/wishlist/${encodeURIComponent(courseId)}`;
  const res = await fetch(path, { method: currentlyOn ? "DELETE" : "POST" });
  if (res.status === 401) return currentlyOn;
  if (!res.ok) throw new Error("list toggle failed");
  return !currentlyOn;
}

function CourseListActionsInner({
  courseId,
  signedIn,
  initialInWishlist,
  returnTo,
  compact = false,
}: Props) {
  const router = useRouter();
  const [inWishlist, setInWishlist] = useState(initialInWishlist);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function requireAuth() {
    savePendingListIntent({ kind: "wishlist", courseId, returnTo });
    const next = encodeURIComponent(returnTo);
    router.push(`/login?next=${next}`);
  }

  function onToggle(e?: MouseEvent) {
    e?.preventDefault();
    e?.stopPropagation();
    setError(null);
    if (!signedIn) {
      requireAuth();
      return;
    }
    const current = inWishlist;
    setInWishlist(!current);

    startTransition(async () => {
      try {
        const next = await toggleWishlist(courseId, current);
        setInWishlist(next);
        router.refresh();
      } catch {
        setInWishlist(current);
        setError("No se pudo actualizar. Intenta de nuevo.");
      }
    });
  }

  if (compact) {
    const label = inWishlist ? "Quitar de mi lista" : "Agregar a mi lista";
    return (
      <button
        type="button"
        className={
          inWishlist
            ? "poster-add poster-add-on"
            : "poster-add"
        }
        disabled={pending}
        onClick={onToggle}
        aria-pressed={inWishlist}
        aria-label={label}
        title="Agregar a mi lista"
      >
        <span aria-hidden>{inWishlist ? "✓" : "+"}</span>
      </button>
    );
  }

  if (!signedIn) {
    return (
      <p className="mt-6 text-sm text-[var(--muted)]">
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
        para agregar a mi lista.
      </p>
    );
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        disabled={pending}
        onClick={() => onToggle()}
        className={`rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm transition-colors hover:border-[var(--accent)] disabled:opacity-60 ${
          inWishlist
            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
            : "text-[var(--muted)]"
        }`}
        aria-pressed={inWishlist}
        title="Agregar a mi lista"
      >
        {inWishlist ? "En mi lista" : "+ Agregar a mi lista"}
      </button>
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
  const key = `${props.courseId}:${props.initialInWishlist}`;
  return <CourseListActionsInner key={key} {...props} />;
}
