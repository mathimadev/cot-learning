# COT Learning

Escuela digital / plataforma e-learning (MVP en construcción).

## Stack

- **Next.js** (App Router) + TypeScript + Tailwind
- **Prisma 6** + PostgreSQL
- **Auth.js** (NextAuth v5) + Google OAuth
- Entitlement **stub** (sin Stripe / Mercado Pago por ahora)

## Docs

Living development log (Project Context): see Cursor Project store  
`docs/development-log.md` and `docs/platform-plan.md`.

Payments (PRD Epic E2) are **deferred last**. Access uses `DEV_FULL_ACCESS` or authenticated-user stub — see `src/lib/entitlement.ts`.

## Setup

```bash
cp .env.example .env
# Fill DATABASE_URL, AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET

npm install
npx prisma migrate dev --name init
npm run dev
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:generate` | Prisma client |
| `npm run db:migrate` | Dev migrations |
| `npm run db:push` | Push schema without migration (prototype) |

## Out of scope (this phase)

Payments/subscriptions, live streaming, full tracking SDK, production video provider.
