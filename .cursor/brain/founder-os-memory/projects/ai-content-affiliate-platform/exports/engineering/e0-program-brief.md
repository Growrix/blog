---
document_id: E0-AI-CONTENT-AFFILIATE-001
title: E0 Engineering Program Brief
project_slug: ai-content-affiliate-platform
created: 2026-07-31
agent: AG-ENG-CTO-001
orchestrator: AG-DLV-MASTER-EXECUTOR-001
status: complete
---

# E0 — Engineering Program Brief

## Mission

Ship a trust-first AI software decision media/affiliate site in `web/` per locked Master Blueprint. Affiliate-first publishing + owned newsletter; no reader SaaS at launch.

## Delivery leads

| Track | Lead |
|-------|------|
| Orchestration | `@master-executor` |
| Program | `@engineering-cto` |
| Full-stack delivery | `@senior-saas-developer` |
| Frontend | `@senior-frontend-specialist` |
| Backend / data | `@senior-backend-devops-developer` + `@api-contract-architect` |
| DevOps | `@devops-release-engineer` |
| SEO | `@seo-lead` (advisory + metadata contract) |
| Quality | `@frontend-quality-enforcer` / `@backend-quality-enforcer` |

## Architecture snapshot

- **App:** Next.js App Router in `web/`
- **CMS:** Sanity (content SoR) — schemas + client; Studio can live later under `web/sanity` or separate; launch uses GROQ client + fixtures when tokens missing
- **DB:** Supabase Postgres — affiliate/events/freshness/audit
- **Auth:** Clerk on admin APIs only; register `protectedPrefixes` in `proxy.ts`
- **Email:** SendGrid transactional; Beehiiv newsletter
- **Analytics:** GA4 + first-party Supabase events
- **Deploy:** Vercel; Sentry errors; Lark later

## Launch surface inventory

Home · category hubs · best lists · reviews · comparisons · alternatives · tutorials · newsletter · methodology · affiliate disclosure · editorial policy · sponsorship policy · corrections · privacy · terms

## API inventory

`/api/v1/health` · newsletter subscribe · affiliate redirect · analytics events · Sanity webhook · admin freshness · admin affiliate links

## Quality gates

- Mid-phase: scoped lint/typecheck + ReadLints
- Phase-end / E6: `npm run health:check` from `web/`
- Pre-push: `npm run ci:check --prefix web`
- Production deploy: human approval only

## Risks owned by engineering

| Risk | Mitigation |
|------|------------|
| Open redirect | Allowlisted destinations from DB only |
| Secret lag | Adapters + mocks + `.env.example` + human checklist |
| Overbuild | No reader accounts / community / vendor portal |
| Thin affiliate UX | Evidence badges, disclosure, CTA-after-evidence |

## Exit criteria for E0

- [x] This brief on disk
- [x] Primary delivery leads assigned
- [x] Execution plan references this brief
