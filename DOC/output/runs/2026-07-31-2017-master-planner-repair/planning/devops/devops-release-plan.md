# Detailed DevOps / Release Plan

Owner: `AG-DLV-DEVOPS-001` / `@devops-release-engineer`  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Code root after lock: `F:/PROJECTS/blog/web/`

## Environment Matrix

| Env | Purpose | URL pattern | Data |
|-----|---------|-------------|------|
| `local` | Developer machine | `localhost:3000` | Local/dev Sanity dataset + Supabase branch or shared staging |
| `preview` | PR previews | Vercel preview URLs | Staging Sanity dataset + staging Supabase |
| `production` | Public site | founder-chosen domain | Prod Sanity + prod Supabase |

## Deployment Platform

- Host: Vercel for Next.js `web/`
- GitHub Actions CI mirrors local `npm run ci:check --prefix web`
- Production deploy requires human approval (Founder OS / human)

## CI / CD Gates

Local / PR:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run perf:budgets`
4. `npm run test`
5. `npm run build`
6. Release-gate e2e subset / `npm run health:check`

Pre-push (when user requests push):

```bash
npm run ci:check --prefix web
```

Never bypass hooks. Never force-push main.

## Secrets Policy

Human-owned secrets (never committed):

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_WEBHOOK_SECRET`
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `SENDGRID_API_KEY`
- `BEEHIIV_API_KEY` / publication IDs
- `SENTRY_DSN` / auth token
- `GA4` measurement ID
- Lark webhook URL (ops)

Rules:

- Store in Vercel env + local `.env.local` (gitignored).
- Separate staging vs production values.
- Rotate on leak suspicion.
- Agents must not invent secret values; request human paste.

## Monitoring / Observability

- Sentry for errors/performance.
- Uptime monitor (Better Stack recommended) for homepage, newsletter, affiliate redirect, health endpoint.
- Vercel analytics/logs for deploy health.
- Lark notifications for deploy failures and critical uptime alerts (human-configured).

## Backup / Rollback

- Supabase automated backups + point-in-time where plan allows.
- Sanity dataset export before major content model migrations.
- Vercel instant rollback to previous deployment.
- Document runbooks for: CMS outage, redirect failure, newsletter sync failure, bad content publish.

## DNS / Domain

- Domain purchase/DNS remains founder human step (`explicitly_deferred`).
- Until domain lock, preview/production can use Vercel temporary domain for internal validation only.

## Release Cadence (post-lock)

1. E0 program brief
2. E1 schemas/contracts
3. E2 frontend surfaces
4. E3 backend/CMS/newsletter/affiliate
5. E4 SEO/analytics
6. E5 env/CI/monitoring
7. E6 release package + health:check green
8. Human production approval
