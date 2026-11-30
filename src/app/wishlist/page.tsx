import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getAppUser } from "@/lib/session";
import { listCoursesForUser } from "@/lib/lists";
import { ListCourseBrowser } from "@/components/list-course-browser";

export const metadata = {
  title: "Wishlist",
};

async function WishlistBody() {
  await connection();
  const user = await getAppUser();

  if (!user) {
    return (
      <div className="max-w-lg">
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
          Wishlist
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Inicia sesión para guardar cursos y verlos aquí.
        </p>
        <Link
          href="/login?next=%2Fwishlist"
          className="mt-6 inline-flex rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          Entrar / registrarse
        </Link>
      </div>
    );
  }

  const courses = await listCoursesForUser("wishlist", user.id);

  return (
    <>
      <header className="mb-10 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
          Wishlist
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Cursos que te gustaría tomar. Persistidos en SQLite con tu usuario{" "}
          <code className="text-sm text-[var(--ink)]">{user.id}</code>.
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          También en{" "}
          <Link href="/favorites" className="text-[var(--accent)] hover:underline">
            Favoritos
          </Link>{" "}
          ·{" "}
          <Link href="/learning" className="text-[var(--accent)] hover:underline">
            Mi aprendizaje
          </Link>
        </p>
      </header>
      <ListCourseBrowser
        courses={courses}
        kind="wishlist"
        signedIn
      />
    </>
  );
}

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando wishlist…</p>}>
        <WishlistBody />
      </Suspense>
    </div>
  );
}
