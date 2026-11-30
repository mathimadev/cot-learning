# AGENTS.md — COT Learning

Guidance for coding agents working in the COT Learning app repo.

## Product
E-learning platform (digital school) for students, instructors, and admins. MVP focuses on email/password auth, catalog, video lessons with progress tracking, wishlist/favorites, diplomas, and basic backoffice. **Payments/subscriptions are deferred.** Google OAuth is omitted until credentials are provided.

## Stack
- Next.js App Router, React, TypeScript, Tailwind
- Prisma + SQLite (demo) / PostgreSQL (production target)
- Auth.js credentials (email/password) + app RBAC
- Entitlement stub (`DEV_FULL_ACCESS` or authenticated access)

## Where to look
- `.cursor/rules/` — always-on + scoped conventions
- `.cursor/skills/` — task playbooks (auth, progress, diplomas, testing, PRs)
- Project store (Cursor Project “Cot learning”): PRD, development log, workspace setup docs

## Working agreements
1. Do not implement Stripe/Mercado Pago or subscription gating unless explicitly reopened.
2. Prefer Server Components; keep client leaves small.
3. Validate boundaries with Zod; authorize with session + role.
4. Abstract video providers behind an interface.
5. After UI changes, use the `verifying-in-browser` skill when possible.
6. Update living documentation when you ship a meaningful slice.

## Commands (expected once scaffolded)
```bash
npm run dev
npm run lint
npx tsc --noEmit
npm test
npm run test:e2e
npx prisma migrate dev
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
