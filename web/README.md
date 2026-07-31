# AI Content and Affiliate Platform (`web/`)

Trust-first AI software decision media + affiliate site. Canonical product root for `ai-content-affiliate-platform`.

## Stack (locked)

Next.js 15 · Sanity · Supabase · Clerk (admin APIs only) · SendGrid · Beehiiv · GA4 + first-party events · Vercel · Sentry

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run perf:budgets
npm run build
npm run health:check   # full local release gate
npm run ci:check       # same as health:check (repo root: npm run ci:check --prefix web)
```

## Local without secrets

Copy `.env.example` → `.env.local` (keys may stay empty). The app serves content fixtures and stubs for Supabase/Beehiiv/affiliate links until you paste real credentials.

## Docs

- `docs/env-matrix.md`
- `docs/human-deploy-checklist.md`
- `contracts/api-contracts.md`
- `supabase/migrations/001_launch.sql`
- `sanity/schemas/`
