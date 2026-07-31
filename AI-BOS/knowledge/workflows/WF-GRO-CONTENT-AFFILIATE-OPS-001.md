---
id: WF-GRO-CONTENT-AFFILIATE-OPS-001
title: AI Content and Affiliate Operations Workflow
type: workflow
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
  - AG-GRO-CMO-001
  - AG-GRO-CONTENT-STRAT-001
  - AG-GRO-BLOG-001
  - AG-GRO-SEO-LEAD-001
  - AG-PLT-AUTOMATION-001
dependencies:
  - HB-GRO-CONTENT-AFFILIATE-OPS-001
  - HB-GRO-CONTENT-001
  - HB-GRO-SEOOS-001
  - HB-GRO-ANALYTICS-001
  - ST-GRO-CLAIMS-001
related:
  - content-ops
  - affiliate
  - automation
  - seo
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - workflow
  - content
  - affiliate
capabilities:
  - CAP-GRO-004
  - CAP-GRO-008
  - CAP-GRO-014
  - CAP-PLT-004
---

# AI Content and Affiliate Operations Workflow

## Purpose

Define the canonical planning workflow for AI-assisted content production, affiliate governance, distribution, analytics, and refresh decisions.

## Scope

This workflow is planning-only. It can be implemented later in n8n, LangGraph, a custom queue, CMS workflows, or manual operations, but this document does not choose a tool or write code.

## Inputs

| Input | Owner |
|-------|-------|
| Business SSOT | Founder OS |
| Content strategy | Marketing CMO / Content Strategist |
| SEO/GEO program | SEO Lead |
| Affiliate program list | Founder / Marketing CMO |
| Editorial policy | Marketing CMO |
| CMS direction | Founder + Engineering CTO |
| Analytics model | Marketing Analytics |

## Workflow

| Stage | Owner | Automation Role | Human Gate | Output |
|-------|-------|-----------------|------------|--------|
| 1. Opportunity scan | SEO Lead + Content Strategist | Collect keyword, competitor, trend, and audience signals | no | opportunity backlog |
| 2. Intent classification | SEO Lead | Classify informational, commercial, comparison, alternative, tutorial | no | intent map |
| 3. Monetization fit | Marketing CMO | Suggest affiliate/sponsor/revenue angle | yes for program use | monetization note |
| 4. Brief creation | Content Strategist | Draft brief with angle, audience, evidence needs, internal links | no | content brief |
| 5. Draft generation | Blog Writer | AI-assisted draft from approved brief | no | draft |
| 6. Fact check | Blog Writer + SEO Lead | Flag unsupported claims, changed pricing/features, weak sources | yes for buyer-intent claims | fact-check notes |
| 7. Editorial review | Marketing CMO | Check voice, trust, negative-fit guidance, disclosure | yes | approved editorial draft |
| 8. SEO/GEO optimization | SEO Lead | Recommend headings, schema, direct-answer blocks, FAQs, internal links | no | SEO/GEO pass |
| 9. Affiliate review | Marketing CMO | Suggest link placement and disclosure language | yes | affiliate-safe draft |
| 10. Publish package | Founder Automation | Prepare CMS-ready package, metadata, images checklist, social snippets | yes | publish package |
| 11. Distribution | Marketing CMO | Prepare newsletter/social snippets | yes for live send/publish | distribution queue |
| 12. Analytics review | Marketing Analytics | Monitor impressions, CTR, affiliate clicks, email clicks, revenue | no | performance report |
| 13. Refresh decision | SEO Lead + Marketing CMO | Recommend update, merge, prune, republish, or keep | yes for major changes | refresh queue |

## Content Statuses

| Status | Meaning |
|--------|---------|
| idea | Unscored opportunity |
| brief_ready | Brief approved for drafting |
| draft_ready | Draft generated |
| fact_check_needed | Claims must be verified |
| editorial_review | Human review required |
| seo_review | SEO/GEO pass required |
| affiliate_review | Disclosure/link review required |
| publish_ready | Human can publish |
| published | Live |
| refresh_needed | Update recommended |
| retired | Pruned or redirected |

## Required Fields Per Content Asset

- content_id
- title
- target_keyword_or_topic
- intent_class
- content_type
- target_persona
- affiliate_opportunity
- evidence_required
- disclosure_required
- owner
- status
- last_reviewed
- next_refresh_due
- primary_kpi

## Automation Planning Notes

When `@founder-automation` designs n8n or LangGraph:

- Each stage should be a node or subgraph with clear input/output.
- Human gates must be explicit, not hidden in prompts.
- Secrets must be represented as env placeholders only.
- Publishing and live distribution must pause for human approval unless a future approved policy says otherwise.
- Failure paths must route to a review queue, not silently publish.

## Metrics

| Metric | Decision It Supports |
|--------|----------------------|
| impressions | indexing and visibility |
| CTR | title/meta refresh |
| affiliate clicks | CTA/link placement |
| conversion/revenue when available | monetization priority |
| email clicks | owned audience value |
| last updated age | freshness risk |
| ranking movement | refresh priority |

## Failure Modes

- `BRIEF_MISSING`
- `EVIDENCE_MISSING`
- `DISCLOSURE_MISSING`
- `AFFILIATE_TERMS_UNKNOWN`
- `CMS_DIRECTION_UNKNOWN`
- `PUBLISH_APPROVAL_MISSING`
- `ANALYTICS_UNAVAILABLE`

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | Initial AI content and affiliate operations workflow. |
