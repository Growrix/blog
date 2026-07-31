---
document_id: MBP-AI-CONTENT-AFFILIATE-001
title: Master Blueprint - AI Content and Affiliate Platform
project_slug: ai-content-affiliate-platform
created: 2026-07-31
updated: 2026-07-31
agent: AG-STR-MASTER-PLANNER-001
compiler_workflow: WF-STR-MASTER-BLUEPRINT-COMPILER-001
validation_standard: ST-STR-MASTER-PLANNING-VALIDATION-001
status: locked
lock_status: LOCKED
approved_by: human: founder
canonical_build_root: F:/PROJECTS/blog/web/
planning_run: DOC/output/runs/2026-07-31-2017-master-planner-repair/planning/
---

# Master Blueprint - AI Content and Affiliate Platform

## 1. Control Statement

This Master Blueprint compiles the locked B-SSOT, capability readiness, execution root binding, founder decision intake, specialist SSOTs, and detailed frontend/backend/devops/security/testing plans into one approval-ready planning artifact.

Source authority order:

1. Locked B-SSOT
2. Capability readiness + execution root binding
3. Founder decision intake
4. Specialist SSOTs + detailed delivery plans
5. This compiler artifact

Locked for execution:

- Product code in `web/` is now authorized
- Production deploy still requires separate human approval
- Paid tool purchases / secret creation remain human-owned

Lock rules:

- Founder must approve and set `lock_status=LOCKED`
- `@master-executor` must not start before lock
- Explicit deferrals (brand/domain, Search Console, affiliate terms review, live account secrets) do not block planning approval; they block public launch / monetized publish as noted

## 2. Executive Summary

Launch a trust-first AI software decision platform that earns through affiliate-first content while building an owned newsletter audience. Stack is now decided: Sanity + Supabase + Clerk + SendGrid + Beehiiv + GA4/first-party events + Vercel + Sentry + Lark ops.

Canonical implementation root after lock: `F:/PROJECTS/blog/web/`.

## 3. Business Foundation

- Business model: affiliate-first publishing; newsletter/sponsorship second; premium/SaaS later
- Revenue priority: affiliate → owned audience → disclosed sponsorship → premium → vendor intelligence → future SaaS
- Audience: founders, creators, agencies, SMB operators, developers/automation builders
- Positioning: trusted AI software decisions, not thin affiliate content
- KPIs: affiliate revenue, revenue/page/cluster, EPC, newsletter growth, organic sessions, returning visitors, disclosure compliance, review freshness
- Constraints: no sold rankings, no hidden sponsorship, no fake hands-on testing, no regulated categories at launch

## 4. Product and Experience Blueprint

Launch sitemap: Home · Best AI Tools · Reviews · Comparisons · Alternatives · Tutorials · Newsletter · Methodology · Affiliate Disclosure · Editorial Policy · Sponsorship Policy · Corrections · Privacy/Terms

Core journeys: search→best list; compare A vs B; evaluate review verdict/evidence; learn via tutorial→newsletter; vendor sees labeled sponsorship separation.

Trust surfaces are launch requirements: disclosure banner, evidence badges, last-updated, methodology, corrections.

## 4A. Founder Decision Intake

Source: `founder-decision-intake.md` (complete)

| Area | Decision | Status |
|------|----------|--------|
| Brand/domain | Working name retained; public brand/domain deferred | explicitly_deferred |
| CMS | Sanity | chosen |
| DB | Supabase Postgres | chosen |
| Auth | Clerk; no reader auth at launch | chosen |
| Email | SendGrid transactional + Beehiiv newsletter | chosen |
| Analytics | GA4 + Supabase first-party events; Search Console/Bing deferred human | chosen / deferred accounts |
| Affiliate | PartnerStack + Impact + direct SaaS shortlist; terms human-reviewed before monetize | chosen / terms deferred |
| Frontend brand/UI/motion | Trust-first editorial; Inter + Source Serif 4; navy/amber; subtle motion; WCAG AA+ | chosen |
| DevOps/security/testing | Vercel, Sentry, env matrix, health:check / ci:check gates | chosen |
| Ops collab | Lark | chosen |
| Blocked external | none for planning | — |

## 5. Content and Editorial System

Pillars: reviews, comparisons, alternatives, best lists, tutorials, category hubs, newsletter, later directory.

Rules:

- Buyer-intent pages must include for/not-for, evidence basis, pricing, limitations, alternatives, disclosures, next step
- Evidence labels: hands-on / research-based / vendor-provided / needs update
- Hands-on claims require stored evidence artifacts
- Human approval for buyer-intent publish

Launch inventory target: 20–40 high-intent pages, 5–10 hubs, 1 lead magnet, 10+ affiliate applications.

## 6. SEO and GEO Architecture

Clusters: AI content workflow · SEO/content optimization · research/summarization · no-code automation · creator/affiliate publisher · creative AI · productivity/knowledge · coding assistants.

Rules: hub-and-spoke IA; clean URLs; programmatic only with unique decision value; schema Organization/WebSite/Breadcrumb/Article/FAQ/HowTo/ItemList/SoftwareApplication where accurate; freshness and AI-search answerability.

## 7. Affiliate and Revenue Operations

- Prefer recurring commission, reputation, transparent pricing, clear dashboards, non-restrictive terms
- First-party affiliate link table + redirect endpoint
- Disclosure on every monetized page/CTA
- Sponsorship deferred until trust/traffic; labeled and non-ranking when used
- Unknown terms block monetized publishing
- Newsletter from day one: AI Tool Stack Checklist lead magnet

## 8. Automation System

Support opportunity scanning, briefs, drafts, claim checks, SEO packages, affiliate review packages, freshness reports — with human gates for claims, publish, terms, brand, paid tools. Fail into queues, never silent continue. Production automation is assistive, not autonomous publish.

## 9. Engineering Architecture

Track `web_saas` → `F:/PROJECTS/blog/web/`

Stack: Next.js · Sanity · Supabase · Clerk · SendGrid · Beehiiv · GA4 · Vercel · Sentry · Lark

Launch contexts: Editorial · Tool Catalog · Affiliate · Newsletter · Analytics · SEO · Admin Ops

Launch excludes: full SaaS dashboard, reader accounts, paid membership, community, vendor dashboard, sold rankings, custom CMS.

## 9A. Detailed Frontend Plan

Path: `frontend/frontend-delivery-plan.md`

- Brand: trust-first editorial SaaS
- DS: navy/amber/paper; Inter + Source Serif 4; restrained motion
- Templates: home, hubs, best lists, reviews, comparisons, alternatives, tutorials, newsletter, trust pages
- CTA after evidence; disclosure adjacent to monetized CTAs
- Mobile-first; WCAG AA+; health:check at phase end

## 9B. Detailed Backend / API / Data Plan

Path: `backend/backend-api-data-plan.md`

- Sanity content model with evidence/disclosure fields
- Supabase tables for affiliate links/events/freshness/audit
- APIs: health, newsletter subscribe, affiliate redirect, analytics events, Sanity webhook, Clerk admin ops
- No reader auth at launch; protect admin prefixes in `proxy.ts`

## 9C. Detailed DevOps / Security / Testing Plan

Paths:

- `devops/devops-release-plan.md`
- `security/security-privacy-plan.md`
- `testing/testing-release-gates-plan.md`

Summary: local/preview/production on Vercel; human secrets; Sentry + uptime + Lark; security headers/CSP/rate limits/webhook signatures/open-redirect prevention; unit/contract/e2e + `npm run health:check` and pre-push `ci:check`.

## 10. Analytics and KPI System

Events: `affiliate_click`, `newsletter_signup`, `lead_magnet_download`, `tool_profile_view`, `comparison_cta_click`, `sponsor_click`

Dashboards: content performance, affiliate clicks/revenue (manual import), newsletter, cluster revenue, freshness, trust/compliance, SEO visibility

Cadence: weekly first 60 days; monthly thereafter; quarterly strategy.

## 11. Launch Plan

Planning sequence remaining:

1. Founder reviews this approval-ready Master Blueprint
2. Founder accepts best-fit defaults / notes any overrides
3. Founder locks Master Blueprint (`lock_status=LOCKED`)
4. `@master-executor` coordinates execution into `web/`
5. Human creates provider accounts and pastes secrets
6. Human reviews affiliate terms before monetized publish
7. Human connects Search Console/Bing and final brand/domain before public launch marketing push

Build phases after lock: E0 brief → E1 schemas → E2 frontend → E3 backend/CMS/newsletter/affiliate → E4 SEO/analytics → E5 DevOps → E6 release package.

## 12. Risk Register

| Risk | Severity | Owner | Mitigation | Gate |
|------|----------|-------|------------|------|
| Thin affiliate perception | high | Marketing CMO | Evidence, methodology, negative-fit, disclosure | Editorial gate |
| Premature SaaS overbuild | high | Engineering CTO | Stage SaaS until validated pain | Master Blueprint lock |
| Missing public brand/domain | warning | Founder | Deferred; blocks public brand launch not planning | External launch |
| Affiliate terms unknown | high | Marketing CMO | Block monetized publish until reviewed | Affiliate gate |
| Secret/account setup lag | medium | Founder + DevOps | Explicit human checklist | E5 |
| Search dependency | medium | SEO + Marketing | Newsletter from launch | Growth gate |
| Freshness debt | medium | SEO + Automation | Freshness queue in Supabase | Ops gate |
| Open redirect abuse | high | Backend | Allowlisted destinations only | Security gate |

## 13. Conflict Resolution Log

| Conflict ID | Sources | Issue | Severity | Decision | Owner |
|-------------|---------|-------|----------|----------|-------|
| C-001 | Business vs Engineering | SaaS ambition vs launch scope | major | Media/affiliate first; SaaS deferred | Founder OS + CTO |
| C-002 | SEO vs Trust | Programmatic scale vs thin content | major | Unique decision value required | SEO Lead |
| C-003 | Monetization vs Trust | Commission vs ranking integrity | blocker | Rankings not sold/commission-driven | Marketing CMO |
| C-004 | Automation vs Editorial | AI draft vs trust | major | AI drafts; humans approve claims/publish | Founder Automation |
| C-005 | UX vs Conversion | CTA pressure vs trust | major | CTA after evidence/disclosure | Blueprint Director |
| C-006 | Auth split | Clerk vs Sanity roles | minor | Sanity editorial; Clerk admin APIs | Engineering CTO |

## 14. Decisions

| Decision | Reasoning | Alternatives | Long-term Impact |
|----------|-----------|--------------|------------------|
| Sanity CMS | Strong editorial UX + structured content | MDX/git, WordPress | Fast publishing with schema discipline |
| Supabase DB | Postgres + auth-adjacent ops + storage path | Neon-only, PlanetScale | Clean ops/event SoR |
| Clerk auth | Mature Next.js auth for protected APIs | Supabase Auth only | Ready for future membership without forcing launch accounts |
| SendGrid + Beehiiv | Split transactional vs newsletter growth | Resend-only, ConvertKit | Clear ownership boundaries |
| Vercel deploy | Native Next.js path | Other hosts | Matches `web_saas` lane |
| No reader auth at launch | Avoid overbuild | Account-first | Faster trustworthy media launch |
| First-party affiliate redirect | Attribution + safety | Direct outbound only | Enables governance and analytics |

## 15. Validation Report

Standard: `ST-STR-MASTER-PLANNING-VALIDATION-001`

| Check | Result |
|-------|--------|
| MPV-01 Business completeness | pass |
| MPV-02 Business lock | pass |
| MPV-03 Product/UX completeness | pass |
| MPV-04 Engineering completeness | pass |
| MPV-05 SEO/GEO completeness | pass |
| MPV-06 Content ops completeness | pass |
| MPV-07 Monetization completeness | pass |
| MPV-08 Analytics completeness | pass |
| MPV-09 Automation completeness | pass |
| MPV-10 External readiness | warning |
| MPV-11 Conflict resolution | pass |
| MPV-12 Handoff readiness | pass |
| MPV-13 Scope control | pass |
| MPV-14 Trust and compliance | pass |
| MPV-15 Validation evidence | pass |
| MPV-16 Founder decision intake | pass |
| MPV-17 Frontend delivery detail | pass |
| MPV-18 Backend / DevOps / QA detail | pass |

Final verdict: `passed_with_warnings`

Warnings (do not block blueprint approval; block related launch actions):

- Final public brand name and domain still deferred
- Search Console / Bing Webmaster human account connection deferred
- Affiliate program applications and terms review deferred until before monetized publish
- Live provider secrets not yet created (human)

Blockers: none

Delivery handoff allowed after founder lock: yes (planning gate). Implementation still requires `lock_status=LOCKED`.

## 16. Handoff Map

| Workstream | Owner Agent | Skill | Start Condition | Gate |
|------------|-------------|-------|-----------------|------|
| Execution orchestration | `AG-DLV-MASTER-EXECUTOR-001` | `master-executor` | Founder locks Master Blueprint | Execution phase gates |
| SaaS delivery | `AG-DLV-SAAS-001` | `senior-saas-developer` | Master Executor starts E0/E1 | `npm run health:check` |
| Engineering program | `AG-ENG-CTO-001` | `engineering-cto` | Lock | Program brief |
| Frontend | `AG-DLV-FE-001` | `senior-frontend-specialist` | E2 | Frontend quality gate |
| Backend/API | `AG-DLV-BE-001` / `AG-DLV-API-001` | backend/API skills | E1/E3 | Backend gate |
| Integrations | `AG-DLV-INT-001` | integration platform | Human secrets available | Contract + secrets gate |
| DevOps | `AG-DLV-DEVOPS-001` | devops-release-engineer | E5 | CI/env gate |
| SEO | `AG-GRO-SEO-LEAD-001` | seo-lead | E4 + launch | SEO checks |
| Marketing/content | `AG-GRO-CMO-001` | marketing-cmo | Launch planning | Editorial/affiliate gate |

## 17. Approval Statement

This Master Blueprint is **locked**.

Founder approved on 2026-07-31 (`approved_by: human: founder`). `@master-executor` is authorized to coordinate build in `F:/PROJECTS/blog/web/`.

Lock does not authorize production deploy, inventing secrets, or monetized publish before affiliate terms review.
