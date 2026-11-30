import Link from "next/link";
import { getAppUser } from "@/lib/session";
import { isStaffRole } from "@/lib/rbac";
import { AuthControls } from "@/components/auth-controls";
import { PendingListIntentRunner } from "@/components/pending-list-intent";

export async function SiteHeader() {
  const user = await getAppUser();
  const showAdmin = user ? isStaffRole(user.role) : false;

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md">
      <PendingListIntentRunner signedIn={Boolean(user)} />
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--ink)]"
        >
          COT Learning
        </Link>
        <nav className="flex items-center gap-4 text-sm text-[var(--muted)] sm:gap-5">
          <Link
            href="/catalog"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Catálogo
          </Link>
          <Link
            href="/wishlist"
            className="hidden hover:text-[var(--ink)] transition-colors sm:inline"
          >
            Wishlist
          </Link>
          <Link
            href="/favorites"
            className="hidden hover:text-[var(--ink)] transition-colors sm:inline"
          >
            Favoritos
          </Link>
          <Link
            href="/learning"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Mi aprendizaje
          </Link>
          <Link
            href="/diplomas"
            className="hidden hover:text-[var(--ink)] transition-colors sm:inline"
          >
            Diplomas
          </Link>
          {showAdmin ? (
            <Link
              href="/admin"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Backoffice
            </Link>
          ) : null}
          {user ? (
            <span className="hidden text-[var(--ink)] md:inline">
              {user.name}
            </span>
          ) : null}
          <AuthControls signedIn={Boolean(user)} />
          {!user ? (
            <Link
              href="/login"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Entrar
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

