import Link from "next/link";
import { getAppUser } from "@/lib/session";
import { isStaffRole } from "@/lib/rbac";
import { AvatarMenu } from "@/components/avatar-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { PendingListIntentRunner } from "@/components/pending-list-intent";

export async function SiteHeader() {
  const user = await getAppUser();
  const showAdmin = user ? isStaffRole(user.role) : false;

  return (
    <header className="site-header">
      <PendingListIntentRunner signedIn={Boolean(user)} />
      <div className="site-header-inner">
        <Link href="/" className="brand-mark">
          COT Learning
        </Link>
        <nav className="nav-links" aria-label="Principal">
          <Link href="/catalog">Catálogo</Link>
          <Link href="/learning">Mi aprendizaje</Link>
          <ThemeToggle />
          <AvatarMenu
            signedIn={Boolean(user)}
            name={user?.name}
            showAdmin={showAdmin}
          />
        </nav>
      </div>
    </header>
  );
}
