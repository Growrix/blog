---
id: HB-GRO-CONTENT-AFFILIATE-OPS-001
title: AI Content and Affiliate Operations Handbook
type: handbook
category: growth
domain: ai-bos
version: 1.0.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-STR-FOUNDER-001
  - AG-GRO-CMO-001
  - AG-GRO-CONTENT-STRAT-001
  - AG-GRO-BLOG-001
  - AG-GRO-SEO-LEAD-001
  - AG-PLT-AUTOMATION-001
dependencies:
  - HB-GRO-MKOS-001
  - HB-GRO-CONTENT-001
  - HB-GRO-SEOOS-001
  - HB-GRO-ANALYTICS-001
  - HB-PLT-AUTOMATION-001
  - ST-GRO-CLAIMS-001
  - WF-GRO-CONTENT-AFFILIATE-OPS-001
related:
  - affiliate
  - ai-content
  - editorial
  - revenue-attribution
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - handbook
  - affiliate
  - content-ops
capabilities:
  - CAP-GRO-004
  - CAP-GRO-008
  - CAP-GRO-014
  - CAP-PLT-004
  - CAP-OPS-004
---

# AI Content and Affiliate Operations Handbook

## Purpose

Define the planning rules for an AI-assisted, human-supervised content and affiliate operating system. The system may use AI for research, drafting, outlining, clustering, refresh analysis, and reporting, but editorial trust and compliance remain human-gated.

## Scope

This handbook covers planning for:

- Keyword and content opportunity discovery.
- Content briefs, outlines, drafts, review, and refresh.
- Affiliate program selection and link governance.
- SEO and GEO optimization.
- Attribution, revenue reporting, and content update decisions.
- Human approval gates for publish, sponsorship, affiliate claims, and external accounts.

It does not implement code, create accounts, publish live content, or approve legal policy.

## Principles

1. Trust before commission.
2. AI accelerates production, but does not replace editorial judgment.
3. No fake hands-on testing claims.
4. Every affiliate or sponsored relationship must be disclosed.
5. Buyer-intent content must include negative-fit guidance.
6. Revenue attribution must be page, cluster, and channel aware.
7. Automation may propose; humans approve publishing, account connections, payments, and paid tools.

## Operating Model

| Layer | Owner | Purpose |
|-------|-------|---------|
| Business policy | Founder OS | Business model, constraints, trust posture |
| Marketing program | Marketing CMO | Content and monetization strategy |
| SEO/GEO | SEO Lead | Search architecture, clusters, schema, freshness |
| Automation plan | Founder Automation | Workflow design and human approval gates |
| Analytics | Marketing Analytics | KPI model, dashboards, experiments |
| Engineering | Engineering CTO | Product/CMS/integration feasibility |

## Required Planning Outputs

| Output | Owner | Required Before |
|--------|-------|-----------------|
| Editorial policy | Marketing CMO | Content production |
| Review methodology | Marketing CMO + SEO Lead | Reviews/comparisons |
| Affiliate governance plan | Marketing CMO | Affiliate links |
| Content operations workflow | Founder Automation | AI automation build |
| Attribution model | Marketing Analytics + Engineering CTO | Dashboard build |
| CMS/publishing decision | Founder + Engineering CTO | Technical architecture |
| Human approval checklist | Founder OS | Launch |

## Content Pipeline

The canonical workflow is `WF-GRO-CONTENT-AFFILIATE-OPS-001`.

Minimum stages:

1. Opportunity discovery.
2. Keyword and intent classification.
3. Competitor and SERP review.
4. Content brief.
5. Draft.
6. Fact check.
7. Editorial review.
8. SEO/GEO optimization.
9. Affiliate/disclosure review.
10. Publish approval.
11. Distribution.
12. Analytics review.
13. Refresh or prune decision.

## Editorial Quality Rules

Every serious buyer-intent page must define:

- Who this is for.
- Who this is not for.
- What evidence supports the recommendation.
- What changed since last update.
- What pricing, limitations, or alternatives matter.
- Where affiliate or sponsored incentives exist.
- What the reader should do next.

## Affiliate Governance

| Area | Requirement |
|------|-------------|
| Disclosure | Clear affiliate/sponsor disclosure on every monetized page |
| Link inventory | Track destination, program, cookie window if known, and placement |
| Ranking integrity | Editorial rankings cannot be sold |
| Claims | No exaggerated, unverified, medical, legal, financial, or safety-critical claims |
| Tracking | Use consistent UTM/link metadata where allowed |
| Review | Check program terms before using brand names, claims, or incentives |

## Attribution Model

The planning system must define:

- Affiliate clicks by page.
- Affiliate clicks by content cluster.
- Affiliate clicks by CTA type.
- Email-to-affiliate click contribution.
- Search/social/newsletter assisted conversions where measurable.
- Revenue per page and per cluster.
- Content refresh priority based on traffic, CTR, conversion, and freshness risk.

## Automation Boundaries

Automation may:

- Draft briefs and outlines.
- Propose article drafts.
- Recommend affiliate placements.
- Suggest schema, FAQs, internal links, and titles.
- Detect stale content.
- Prepare reports.

Automation must not:

- Publish final buyer-intent content without human approval.
- Mark content as hands-on tested without evidence.
- Create affiliate accounts.
- Store secrets in memory.
- Spend money or buy subscriptions.
- Change legal/compliance posture.

## Human Approval Gates

| Gate | Human Decision |
|------|----------------|
| Brand and domain | Founder approves |
| Affiliate accounts | Founder creates/approves |
| Sponsored placement | Founder approves |
| Review methodology | Founder approves |
| CMS choice | Founder approves after CTO/SEO input |
| Publish | Human approval until trust process is proven |
| Paid tools | Founder approves |

## Handoffs

| Need | Handoff |
|------|---------|
| Business policy | `@founder-os` |
| Content strategy | `@marketing-cmo` or `@mkt-content-strategist` |
| SEO/GEO architecture | `@seo-lead` |
| Automation workflow | `@founder-automation` |
| Analytics model | `@mkt-analytics` |
| CMS/integrations | `@engineering-cto` then `@integration-platform` |

## Failure Modes

- `THIN_AI_CONTENT_RISK`
- `AFFILIATE_BIAS_RISK`
- `DISCLOSURE_GAP`
- `EVIDENCE_GAP`
- `ATTRIBUTION_GAP`
- `PUBLISH_APPROVAL_MISSING`
- `EXTERNAL_ACCOUNT_MISSING`

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | Initial AI content and affiliate operations planning handbook. |
