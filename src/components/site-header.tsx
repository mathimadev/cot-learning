import Link from "next/link";
import { getAppUser } from "@/lib/mock-session";
import { MockSessionControls } from "@/components/mock-session-controls";

export async function SiteHeader() {
  const user = await getAppUser();

  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--ink)]"
        >
          COT Learning
        </Link>
        <nav className="flex items-center gap-5 text-sm text-[var(--muted)]">
          <Link
            href="/catalog"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Catálogo
          </Link>
          <Link
            href="/learning"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Mi aprendizaje
          </Link>
          {user ? (
            <span className="hidden text-[var(--ink)] sm:inline">
              {user.name}
            </span>
          ) : null}
          <MockSessionControls active={Boolean(user)} />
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
