# Technical SSOT (Updated)

Owner: `AG-ENG-CTO-001` / `@engineering-cto`  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Supersedes pending-provider sections of `2026-07-31-1949` technical SSOT.

## Control Statement

Content/affiliate media launch first. Trust, disclosure, evidence, SEO, newsletter, and affiliate governance are launch requirements. Full SaaS/membership is deferred.

Implementation unauthorized until Master Blueprint lock.

## Implementation Track

- Lane: `web_saas`
- Code root: `F:/PROJECTS/blog/web/`
- Planning outside `web/` only

## Chosen Integration Stack

| Concern | Choice | Status |
|---------|--------|--------|
| CMS | Sanity | chosen |
| Database | Supabase Postgres | chosen |
| Auth | Clerk (admin/app APIs; no reader auth at launch) | chosen |
| Transactional email | SendGrid | chosen |
| Newsletter | Beehiiv | chosen (best-fit) |
| Analytics | GA4 + first-party Supabase events | chosen (best-fit) |
| Deploy | Vercel | chosen (best-fit) |
| Errors | Sentry | chosen (best-fit) |
| Ops collab | Lark | chosen |
| Affiliate networks | PartnerStack + Impact + direct SaaS programs (terms pending human review) | chosen shortlist / terms deferred |

## Architecture Principles

- Content first, SaaS later.
- Contract-first schemas and events.
- CMS portability via repository layer over Sanity.
- Editorial ranking independent of commission/sponsor metadata.
- Cache-friendly public content pages with strong metadata and CWV discipline.
- Human gates for secrets, affiliate terms, deploy, and legal approvals.

## Bounded Contexts (launch)

Editorial Publishing · Tool Catalog · Affiliate Monetization · Newsletter Capture · Analytics/Attribution · SEO/Structured Data · Admin/Editorial Ops

## Data Split

- Sanity: editorial content SoR
- Supabase: affiliate links/events, freshness ops, audit logs
- Beehiiv: newsletter audience SoR
- Clerk: protected operator identity
- SendGrid: transactional mail only

## Launch API Surface

- Health
- Newsletter subscribe
- Affiliate redirect + click log
- Limited analytics events
- Sanity webhook revalidation
- Clerk-protected admin freshness/link health

## Auth Timing

- Launch: no reader accounts
- Growth: optional accounts only with validated demand
- Premium/SaaS: after evidence and founder approval

## Observability

Sentry + uptime on homepage/newsletter/affiliate/health + Lark alerts for critical failures.

## Detail Plan Pointers

- Frontend: `../frontend/frontend-delivery-plan.md`
- Backend: `../backend/backend-api-data-plan.md`
- DevOps: `../devops/devops-release-plan.md`
- Security: `../security/security-privacy-plan.md`
- Testing: `../testing/testing-release-gates-plan.md`
