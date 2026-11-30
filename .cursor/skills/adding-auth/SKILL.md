---
name: adding-auth
description: Add Google authentication with Auth.js (NextAuth v5), Prisma adapter, sessions, and RBAC-aware protected routes for COT Learning. Use when adding login, sessions, middleware gates, or roles.
---

# Add Authentication (Auth.js + Google)

Adapted from awesome-cursor-skills `adding-auth`, tailored for COT Learning.

## Scope
- Google OAuth only (no GitHub/email-password unless asked)
- Prisma adapter for User / Account / Session / VerificationToken
- App-managed role: `STUDENT` | `INSTRUCTOR` | `ADMIN`
- No Stripe / subscription gating — use entitlement stub

## Steps

1. **Install**
   ```bash
   npm install next-auth@beta @auth/prisma-adapter
   npx auth secret
   ```

2. **Env**
   ```
   AUTH_SECRET=...
   AUTH_GOOGLE_ID=...
   AUTH_GOOGLE_SECRET=...
   DATABASE_URL=postgresql://...
   DEV_FULL_ACCESS=true
   ```

3. **Prisma models** — include Auth.js adapter models plus:
   - `role` on User (default `STUDENT`)
   - `diplomaName` (editable display name)
   - Do not add subscription tables now

4. **`auth.ts`**
   ```ts
   import NextAuth from "next-auth";
   import Google from "next-auth/providers/google";
   import { PrismaAdapter } from "@auth/prisma-adapter";
   import { prisma } from "@/lib/db/prisma";

   export const { handlers, signIn, signOut, auth } = NextAuth({
     adapter: PrismaAdapter(prisma),
     providers: [Google],
     callbacks: {
       session({ session, user }) {
         if (session.user) {
           session.user.id = user.id;
           session.user.role = user.role;
         }
         return session;
       },
     },
   });
   ```

5. **Route handler** — `app/api/auth/[...nextauth]/route.ts` exporting `handlers`.

6. **Protect**
   - `auth()` in Server Components / Server Actions
   - Middleware for `/learn`, `/instructor`, `/admin` prefixes
   - Helper `requireRole(["ADMIN","INSTRUCTOR"])` for backoffice

7. **Entitlement stub**
   ```ts
   export function hasCourseAccess(session): boolean {
     if (process.env.DEV_FULL_ACCESS === "true") return true;
     return Boolean(session?.user);
   }
   ```

8. **Verify** — sign-in button, session on a protected page, sign-out, role defaulting to STUDENT.

## Done when
- Google login creates a Prisma user on first sign-in
- Protected routes redirect anonymous users
- Role is available on the server session
- No payment provider code was introduced
