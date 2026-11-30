# COT Learning

Escuela digital / plataforma e-learning (MVP en construcción).

## Stack

- **Next.js** (App Router) + TypeScript + Tailwind
- **Prisma 6** + **SQLite** for local/demo (Postgres is the production target)
- **Auth.js** (NextAuth v5) + **email/password** credentials (Google OAuth omitted)
- Entitlement **stub** (sin Stripe / Mercado Pago por ahora)

## Docs

Living development log (Project Context): see Cursor Project store  
`docs/development-log.md` and `docs/platform-plan.md`.

Payments (PRD Epic E2) are **deferred last**. Access uses `DEV_FULL_ACCESS` or authenticated-user stub — see `src/lib/entitlement.ts`.

## Setup

```bash
cp .env.example .env
# Fill AUTH_SECRET (openssl rand -base64 32). DATABASE_URL defaults to file:./dev.db

npm install
npx prisma migrate dev --name init
npm run dev
```

Open `/login` to register. Registration creates a durable `User.id` (cuid) and signs you in via Auth.js JWT session.

Wishlist / favorites (Epic E4): toggle from catalog or course detail (`POST/DELETE /api/me/wishlist|favorites/{courseId}`). Lists at `/wishlist` and `/favorites`. Demo course rows are upserted into SQLite so Prisma FKs resolve.

### Demo admin / backoffice (Epic E8)

Role-gated `/admin` for `INSTRUCTOR` and `ADMIN` (Spanish UI). Instructors CRUD their own courses → modules → lessons. Admins also list users, set roles, and publish/unpublish any course.

Promote an admin (pick one):

1. **Env email on register / seed**
   ```bash
   # in .env
   SEED_ADMIN_EMAIL=admin@cot.local
   SEED_ADMIN_PASSWORD=Admin123!

   # create or promote that user
   npm run db:seed
   # or register at /login with SEED_ADMIN_EMAIL — role becomes ADMIN
   ```
2. **First user flag** — set `FIRST_USER_IS_ADMIN=true` before the first registration.
3. **From backoffice** — an existing ADMIN can set another user’s role on `/admin/users`.

Then sign in and open `/admin`.

### SQLite vs Postgres

| Env | Provider | `DATABASE_URL` |
| --- | --- | --- |
| Local / demo (current) | `sqlite` | `file:./dev.db` |
| Production (later) | `postgresql` | `postgresql://…` |

To switch to Postgres later: change `provider` in `prisma/schema.prisma`, set `DATABASE_URL`, and run a fresh migrate (or create a Postgres migration from this schema).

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
| `npm run db:seed` | Promote/create demo ADMIN (`SEED_ADMIN_EMAIL`) |

## Out of scope (this phase)

Payments/subscriptions, live streaming, full tracking SDK, production video provider, Google OAuth.
