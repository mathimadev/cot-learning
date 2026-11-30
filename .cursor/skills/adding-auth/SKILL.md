---
name: adding-auth
description: Add email/password authentication with Auth.js (NextAuth v5), Prisma User persistence, sessions, and RBAC-aware protected routes for COT Learning. Use when adding login, registration, sessions, middleware gates, or roles.
---

# Add Authentication (Auth.js + Credentials)

Adapted for COT Learning. **Google OAuth is omitted** unless the product explicitly reopens it with credentials.

## Scope
- Email/password registration + login (Auth.js Credentials)
- Durable `User.id` (cuid) created on register
- App-managed role: `STUDENT` | `INSTRUCTOR` | `ADMIN`
- No Stripe / subscription gating — use entitlement stub

## Steps

1. **Install**
   ```bash
   npm install next-auth@beta bcryptjs
   npm install -D @types/bcryptjs
   npx auth secret
   ```

2. **Env**
   ```
   AUTH_SECRET=...
   DATABASE_URL="file:./dev.db"   # SQLite demo; Postgres later
   DEV_FULL_ACCESS=true
   ```

3. **Prisma User** — include:
   - `passwordHash` (bcrypt)
   - `role` (default `STUDENT`)
   - `certificateName` (editable display name)
   - Do not add subscription tables now

4. **`auth.ts`** — Credentials provider + JWT session; put `id` / `role` on session.

5. **Route handler** — `app/api/auth/[...nextauth]/route.ts` exporting `handlers`.

6. **Register / login** — Server Actions validate with Zod, hash password, create User, `signIn("credentials")`.

7. **Protect**
   - `auth()` / `getAppUser()` in Server Components / Server Actions
   - Middleware for `/learn`, `/instructor`, `/admin` prefixes when needed
   - Helper `requireRole(["ADMIN","INSTRUCTOR"])` for backoffice

8. **Entitlement stub**
   ```ts
   export function hasCourseAccess(session): boolean {
     if (process.env.DEV_FULL_ACCESS === "true") return true;
     return Boolean(session?.user);
   }
   ```

9. **Verify** — register creates User with stable id, session on protected pages, sign-out, role defaults to STUDENT.

## Done when
- Registration creates a Prisma user with durable id
- Login issues Auth.js JWT session (no Google provider required)
- Protected routes redirect anonymous users (when wired)
- No payment provider code was introduced
