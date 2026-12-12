# {{BRAND_NAME}} — Agency Marketing Website

Modern creative, digital engineering, and AI automation agency website built with **Next.js 15 (App Router)**, **TypeScript (strict)**, **Tailwind CSS v4**, **Framer Motion**, **React Hook Form + Zod**, **Prisma + PostgreSQL (Supabase)**, and **Resend**.

---

## 1. Quick Start

```bash
npm install
cp .env.example .env
```

Fill in `.env` with your **Supabase PostgreSQL** connection strings (`DATABASE_URL` pooled + `DIRECT_URL` direct) and your **Resend** credentials (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`).

---

## 2. Database Setup & Prisma Migrations

This project uses Prisma's dual-URL configuration for Supabase:

- `DATABASE_URL`: Supabase Transaction Pooler (`port 6543`, `?pgbouncer=true&connection_limit=1`) for serverless/runtime queries via `src/lib/prisma.ts`.
- `DIRECT_URL`: Supabase Direct / Session connection (`port 5432`) for schema migrations.

Run your initial migration against Supabase PostgreSQL:

```bash
# Create and apply the initial migration from prisma/schema.prisma
npx prisma migrate dev --name init

# Generate/refresh the Prisma Client (runs automatically on npm install / build)
npx prisma generate
```

Useful database scripts:

- `npm run db:migrate` — Run `prisma migrate dev` during development
- `npm run db:deploy` — Apply pending migrations in production (`prisma migrate deploy`)
- `npm run db:push` — Prototype schema changes directly without creating migration history
- `npm run db:studio` — Inspect `Lead` and `Subscriber` rows in Prisma Studio

---

## 3. Local Development & Quality Checks

```bash
npm run dev           # Start Next.js 15 Turbopack server at http://localhost:3000
npm run lint          # ESLint check
npm run typecheck     # TypeScript strict check (tsc --noEmit)
npm run format:check  # Prettier formatting check
npm run build         # Generate Prisma Client + production Next.js build
```

---

## 4. Wired Forms & API Endpoints

| Form Location                               | Endpoint               | Saved Model / Source              |
| :------------------------------------------ | :--------------------- | :-------------------------------- |
| Hero 24-hr Proposal Form (`/`)              | `POST /api/proposal`   | `Lead` (`source: "hero"`)         |
| Final CTA Full Proposal Form (`/`)          | `POST /api/proposal`   | `Lead` (`source: "final-cta"`)    |
| Get a Proposal Page (`/get-proposal`)       | `POST /api/proposal`   | `Lead` (`source: "get-proposal"`) |
| Contact Page (`/contact`)                   | `POST /api/proposal`   | `Lead` (`source: "contact"`)      |
| Footer Newsletter (`Growth notes, monthly`) | `POST /api/newsletter` | `Subscriber` (`isActive: true`)   |

All endpoints enforce:

- Shared Zod schema validation (`src/lib/validations.ts`)
- Hidden honeypot spam filtering (`website` field)
- Per-IP sliding-window rate limiting (`src/lib/rate-limit.ts`, HTTP `429` + `Retry-After`)
- Admin notification + user confirmation emails via Resend (`src/lib/email.ts`)
