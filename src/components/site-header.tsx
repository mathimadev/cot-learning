import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--ink)]"
        >
          COT Learning
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[var(--muted)]">
          <Link href="/catalog" className="hover:text-[var(--ink)] transition-colors">
            Catálogo
          </Link>
          <Link href="/login" className="hover:text-[var(--ink)] transition-colors">
            Entrar
          </Link>
        </nav>
      </div>
    </header>
  );
}
