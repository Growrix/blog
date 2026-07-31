# Human deploy checklist (AWAITING_HUMAN_DEPLOY)

Do **not** production-deploy until this checklist is complete and a human explicitly approves.

## 1. Accounts & secrets (paste into Vercel + local `.env.local`)

- [ ] Clerk application (admin APIs only) → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- [ ] Sanity project → `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_WEBHOOK_SECRET`
- [ ] Supabase project → run `supabase/migrations/001_launch.sql` → `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Beehiiv publication → `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID`
- [ ] SendGrid (transactional) → `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`
- [ ] GA4 → `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
- [ ] Sentry → `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`
- [ ] Optional Lark webhook → `LARK_WEBHOOK_URL`
- [ ] `NEXT_PUBLIC_APP_URL` set to the real URL per environment

## 2. Content & affiliate gates

- [ ] Final public brand/domain decided (or accept working name)
- [ ] Affiliate program applications submitted
- [ ] Affiliate terms human-reviewed before enabling live monetized CTAs
- [ ] Replace fixture content in Sanity; confirm evidence labels
- [ ] Search Console / Bing connected (deferred OK until marketing push)

## 3. Vercel

- [ ] Project linked to this repo, root directory `web/`
- [ ] Env vars set for Preview and Production separately
- [ ] Preview deploy validated with `health` + newsletter + affiliate redirect
- [ ] Explicit founder approval to promote Production

## 4. Post-deploy smoke

- [ ] `/api/v1/health` ok with configured checks
- [ ] Newsletter subscribe hits Beehiiv
- [ ] Affiliate redirect logs to Supabase and lands on allowlisted HTTPS
- [ ] Admin routes return 401 without Clerk session
- [ ] Disclosure surfaces visible on monetized templates
