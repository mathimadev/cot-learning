import { Suspense } from "react";
import { connection } from "next/server";
import { listPublishedCourses } from "@/lib/catalog";
import { canAccessCatalog, entitlementLabel } from "@/lib/entitlement";
import { getAppUser } from "@/lib/session";
import { getMembershipMap } from "@/lib/lists";
import { CatalogBrowser } from "@/components/catalog-browser";

export const metadata = {
  title: "Catálogo",
};

async function CatalogBody() {
  await connection();
  const user = await getAppUser();
  const entitlementUser = user
    ? { id: user.id, role: user.role }
    : null;
  const unlocked = canAccessCatalog(entitlementUser);
  const courses = await listPublishedCourses();
  const membershipMap = user
    ? await getMembershipMap(
        user.id,
        courses.map((c) => c.id),
      )
    : new Map();
  const membership: Record<
    string,
    { inWishlist: boolean; inFavorites: boolean }
  > = {};
  for (const c of courses) {
    membership[c.id] = membershipMap.get(c.id) ?? {
      inWishlist: false,
      inFavorites: false,
    };
  }

  return (
    <>
      <header className="mb-10 max-w-2xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-[var(--ink)]">
          Catálogo
        </h1>
        <p className="mt-3 text-[var(--muted)]">
          Galería de cursos. Acceso:{" "}
          <span className="font-medium text-[var(--ink)]">
            {entitlementLabel(entitlementUser)}
          </span>
          {unlocked
            ? " — puedes abrir lecciones."
            : " — inicia sesión o DEV_FULL_ACCESS."}
        </p>
      </header>
      <CatalogBrowser
        courses={courses}
        unlocked={unlocked}
        signedIn={Boolean(user)}
        membership={membership}
      />
    </>
  );
}

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Suspense fallback={<p className="text-[var(--muted)]">Cargando catálogo…</p>}>
        <CatalogBody />
      </Suspense>
    </div>
  );
}
