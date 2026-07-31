---
document_id: MBP-AI-CONTENT-AFFILIATE-001
title: Master Blueprint - AI Content and Affiliate Platform
project_slug: ai-content-affiliate-platform
created: 2026-07-31
updated: 2026-07-31
agent: AG-STR-MASTER-PLANNER-001
compiler_workflow: WF-STR-MASTER-BLUEPRINT-COMPILER-001
validation_standard: ST-STR-MASTER-PLANNING-VALIDATION-001
status: blocked_decision_intake
lock_status: BLOCKED
approved_by: pending
canonical_build_root: F:/PROJECTS/blog/web/
---

# Master Blueprint - AI Content and Affiliate Platform

## 1. Control Statement

This Master Blueprint compiles the locked B-SSOT, capability readiness, execution root binding, and five specialist SSOTs into one approval-ready planning artifact.

It is not execution-ready until the founder approves it and `lock_status=LOCKED`.

Source authority order:

1. Locked B-SSOT.
2. Capability readiness and execution root binding.
3. Specialist SSOTs.
4. This compiler artifact.

Out of scope:

- Product code.
- Scaffolding inside `web/`.
- Production deploy.
- Paid tool purchases or external account creation.

## 2. Executive Summary

The platform should launch as a trust-first AI software decision platform that earns through affiliate-first content while building an owned newsletter audience. The launch product is a structured editorial/content system: category hubs, reviews, comparisons, alternatives, best lists, tutorials, methodology/disclosure pages, newsletter capture, affiliate governance, and analytics.

The canonical future implementation root is `F:/PROJECTS/blog/web/`, but no implementation may start until this Master Blueprint is founder-locked.

## 3. Business Foundation

- Business model: affiliate-first publishing; newsletter/sponsorship second; premium and SaaS later.
- Revenue priority: affiliate revenue, owned audience, sponsorship with disclosure, premium/digital products, vendor intelligence, future SaaS.
- Audience: founders, creators, agencies, SMB operators, developers/automation builders.
- Positioning: trusted AI software decisions, not generic directories or thin affiliate content.
- KPIs: affiliate revenue, revenue per page/cluster, earnings per click, newsletter subscribers, organic sessions, returning visitors, disclosure compliance, review freshness.
- Constraints: no sold rankings, no hidden sponsorship, no fake hands-on testing, no regulated recommendation categories at launch.

## 4. Product and Experience Blueprint

Launch sitemap:

- Home
- Best AI Tools
- Reviews
- Comparisons
- Alternatives
- Tutorials
- Newsletter
- Methodology
- Affiliate Disclosure
- Editorial Policy
- Sponsorship Policy
- Corrections
- Privacy / Terms

Core journeys:

- Search visitor chooses from best-list/category hub.
- Buyer compares Tool A vs Tool B.
- Review evaluator checks verdict, evidence, pricing, alternatives, and CTA.
- Tutorial learner uses a practical workflow and joins newsletter.
- Newsletter reader returns for updates.
- Vendor/sponsor visitor sees strict separation from editorial ranking.

Component/page inventory:

- Verdict card, disclosure banner, last-updated badge, testing status badge, comparison matrix, pros/cons, best-for/not-for, affiliate CTA with disclosure microcopy, newsletter module, related content cards.

Trust surfaces are launch requirements, not polish.

## 5. Content and Editorial System

Launch content pillars:

- Reviews
- Comparisons
- Alternatives
- Best lists
- Tutorials
- Category hubs
- Newsletter content
- Supporting directory/tool profiles later

Editorial requirements:

- Every buyer-intent page must state who it is for, who it is not for, evidence basis, pricing, limitations, alternatives, disclosures, and next step.
- Review basis must be labeled: hands-on, research-based, vendor-provided, or needs update.
- No hands-on claims without stored evidence.
- Human approval required for buyer-intent claims and publish readiness.

Initial launch inventory target:

- 20-40 high-intent pages.
- 5-10 category hubs.
- 1 lead magnet.
- 10+ affiliate applications.

## 6. SEO and GEO Architecture

Launch clusters:

- AI content workflow tools.
- SEO/content optimization tools.
- AI research and summarization tools.
- No-code automation tools.
- Creator/affiliate publisher tools.
- Creative AI tools.
- Productivity/knowledge tools.
- Developer/coding assistant tools.

SEO rules:

- Hub-and-spoke IA.
- Clean URLs for categories, best lists, reviews, comparisons, alternatives, tutorials, tools, methodology, disclosure.
- Programmatic pages only with unique decision value.
- Schema: Organization, WebSite, BreadcrumbList, Article/BlogPosting, FAQPage, HowTo, ItemList, SoftwareApplication where accurate.
- No fabricated volume/ranking/AI citation claims.
- AI-search strategy: direct answer summaries, clear tables, methodology, buyer checklists, original frameworks, and freshness.

## 7. Affiliate and Revenue Operations

Affiliate strategy:

- Prefer recurring commission, strong reputation, transparent pricing, good onboarding, clear partner dashboard, and non-restrictive terms.
- Avoid deceptive tools, unclear pricing/refunds, regulated categories, and claims that conflict with editorial independence.

Governance:

- Disclosure on every monetized page.
- Track destination, program, placement, asset, and CTA type.
- Sponsored placements must be labeled and cannot affect editorial rank.
- Unknown affiliate terms block monetized publishing or convert the asset to non-affiliate until reviewed.

Newsletter:

- Launch from day one.
- Primary lead magnet: AI Tool Stack Checklist for Founders, Creators, and Agencies.

## 8. Automation System

Automation may support:

- Opportunity scanning.
- Intent classification.
- Monetization scoring.
- Evidence planning.
- Brief generation.
- Draft generation.
- Claim checking.
- SEO/GEO package.
- Affiliate review package.
- Publish package.
- Distribution snippets.
- Analytics and refresh reports.

Human gates:

- Brand/domain.
- CMS direction.
- Affiliate accounts/terms.
- Sponsor placements.
- Review methodology.
- Commercial claims.
- Hands-on wording.
- Publish approval.
- Newsletter/social send.
- Paid tools.
- Major refresh/prune/redirect.

Automation must fail into queues, not continue silently.

## 9. Engineering Architecture

Track: `web_saas`.

Canonical future code root: `F:/PROJECTS/blog/web/`.

Launch bounded contexts:

- Editorial Publishing.
- Tool Catalog.
- Affiliate Monetization.
- Newsletter / Audience Capture.
- Analytics / Attribution.
- SEO / Structured Data.
- Admin / Editorial Operations.

Recommended CMS direction:

- Use a staged headless-CMS-compatible architecture with structured content schemas and a repository/service layer.
- Do not build a custom CMS at launch unless separately approved.

Launch API/integration surface:

- Public content read layer.
- Newsletter capture endpoint.
- Affiliate outbound click/redirect endpoint.
- CMS preview/webhooks.
- Analytics event ingestion.

Auth/membership:

- Not a launch blocker.
- Defer accounts, saved stacks, premium, community, and SaaS workspace models until validated demand.

## 10. Analytics and KPI System

Required events:

- `affiliate_click`
- `newsletter_signup`
- `lead_magnet_download`
- `tool_profile_view`
- `comparison_cta_click`
- `sponsor_click`

Dashboards:

- Content performance.
- Affiliate revenue/clicks.
- Newsletter growth/clicks.
- Cluster revenue.
- Freshness/refresh queue.
- Trust/compliance.
- SEO/GEO visibility.

Reporting cadence:

- Weekly during launch and first 60 days.
- Monthly after baseline stabilizes.
- Quarterly strategy review.

## 11. Launch Plan

Planning sequence:

1. Founder reviews this Master Blueprint.
2. Founder resolves or explicitly defers warnings.
3. Founder locks Master Blueprint.
4. `@master-executor` coordinates execution.
5. `@senior-saas-developer` / delivery agents scaffold and build inside `F:/PROJECTS/blog/web/`.

Launch build phases after lock:

- E0 engineering program brief.
- E1 schemas/contracts/content model.
- E2 frontend/public content surfaces.
- E3 backend/CMS/newsletter/affiliate tracking.
- E4 SEO/analytics instrumentation.
- E5 DevOps/env/CI.
- E6 phase gates and release package.

## 12. Risk Register

| Risk | Severity | Owner | Mitigation | Gate |
|------|----------|-------|------------|------|
| Thin affiliate perception | high | Marketing CMO | Evidence, methodology, negative-fit, disclosure | Editorial gate |
| Premature SaaS overbuild | high | Engineering CTO | Stage SaaS until validated pain | Master Blueprint lock |
| Missing brand/domain | warning | Founder OS | Human decision before public launch | External readiness |
| CMS/provider uncertainty | warning | Engineering CTO | Provider selection before implementation | E1 |
| Affiliate terms unknown | high | Marketing CMO | Block monetized publishing until terms reviewed | Affiliate gate |
| Analytics gaps | medium | Engineering CTO + Marketing | First-party event plan + provider decision | E4 |
| Search dependency | medium | SEO Lead + Marketing | Newsletter from launch | Growth gate |
| Freshness debt | medium | SEO Lead + Automation | Refresh cadence and queue | Ops gate |

## 13. Conflict Resolution Log

| Conflict ID | Sources | Issue | Severity | Decision | Owner |
|-------------|---------|-------|----------|----------|-------|
| C-001 | Business vs Engineering | Future SaaS ambition vs launch scope | major | Launch content/affiliate platform first; SaaS deferred | Founder OS + Engineering CTO |
| C-002 | SEO vs Trust | Programmatic SEO scale vs thin affiliate risk | major | Programmatic pages only with unique decision value | SEO Lead |
| C-003 | Monetization vs Trust | Affiliate commissions vs ranking integrity | blocker | Editorial ranking cannot be sold or commission-driven | Marketing CMO |
| C-004 | Automation vs Editorial | AI drafting vs trust | major | AI can draft; humans approve claims/publish | Founder Automation |
| C-005 | UX vs Conversion | CTAs vs reader trust | major | CTA only after evidence/disclosure context | Blueprint Director |

## 14. Decisions

| Decision | Reasoning | Alternatives | Long-term Impact |
|----------|-----------|--------------|------------------|
| Use `web_saas` root | Registered root supports eventual e2e build | sites/ or Frontend_Nextjs | Keeps code in `web/`, planning outside |
| Launch media/content first | Fastest revenue and learning path | SaaS-first | Lowers build risk |
| Newsletter from launch | Owns audience | SEO-only | Reduces algorithm dependency |
| Headless-CMS-compatible model | Publishing velocity + portability | Custom CMS | Avoids premature build |
| Defer auth/membership | No validated need yet | Account-first | Avoids overbuild |
| Require evidence/disclosure metadata | Trust moat | Informal review process | Supports compliance and quality |

## 15. Validation Report

- Business completeness: pass
- UX completeness: pass
- Engineering completeness: pass
- SEO/GEO completeness: pass
- Monetization completeness: pass
- Analytics completeness: pass
- Automation completeness: pass
- External readiness: fail
- Founder decision intake: fail
- Frontend delivery detail: fail
- Backend / DevOps / QA detail: fail
- Final verdict: blocked_external

Blockers:

- Final brand/domain pending.
- CMS provider pending.
- Affiliate programs/terms pending.
- Newsletter provider pending.
- Analytics/search accounts pending.
- Legal/disclosure region pending.
- DB/auth/provider decisions pending or not explicitly deferred.
- Detailed frontend brand/UI/UX/motion plan missing.
- Detailed backend/API/DB/auth plan missing.
- Detailed DevOps/security/testing plans missing.

This plan is not approval-ready and cannot be locked until founder decision intake and detailed delivery plans are completed.

## 16. Handoff Map

| Workstream | Owner Agent | Skill | Start Condition | Gate |
|------------|-------------|-------|-----------------|------|
| Execution orchestration | `AG-DLV-MASTER-EXECUTOR-001` | `master-executor` | Founder locks Master Blueprint | Execution phase gates |
| SaaS delivery | `AG-DLV-SAAS-001` | `senior-saas-developer` | Master Executor starts E0/E1 | `npm run health:check` before done |
| Engineering program | `AG-ENG-CTO-001` | `engineering-cto` | Master Blueprint lock | Program brief |
| Frontend | `AG-DLV-FE-001` | `senior-frontend-specialist` | E2 | Frontend quality gate |
| Backend/API | `AG-DLV-BE-001` / `AG-DLV-API-001` | backend/API skills | E1/E3 | Backend gate |
| Integrations | `AG-DLV-INT-001` | integration platform | Provider decisions | Contract + human secrets gate |
| DevOps | `AG-DLV-DEVOPS-001` | devops-release-engineer | E5 | CI/env gate |
| SEO | `AG-GRO-SEO-LEAD-001` | seo-lead | E4 + launch | SEO checks |
| Marketing/content | `AG-GRO-CMO-001` | marketing-cmo | Launch planning | Editorial/affiliate gate |

## 17. Approval Statement

This Master Blueprint is blocked and not execution-ready.

Execution may begin only after decision intake, detailed delivery planning, validation repair, founder approval, and `lock_status=LOCKED`.
