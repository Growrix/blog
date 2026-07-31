---
id: ST-STR-MASTER-PLANNING-VALIDATION-001
title: Master Planning Validation Standard
type: standard
category: strategy
domain: ai-bos
version: 1.1.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-STR-FOUNDER-001
  - AG-GOV-SYSBUILD-001
  - AG-ENG-CTO-001
  - AG-GRO-CMO-001
dependencies:
  - WF-STR-MASTER-BLUEPRINT-COMPILER-001
  - TP-STR-MASTER-DECISION-INTAKE-001
  - TP-STR-MASTER-BLUEPRINT-001
  - ST-PLT-CAPABILITY-READINESS-001
  - RU-AI-BOS-HANDOFF-001
related:
  - validation
  - master-blueprint
  - planning
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - standard
  - planning
  - validation
capabilities:
  - CAP-STR-007
  - CAP-ORG-003
  - CAP-OPS-005
---

# Master Planning Validation Standard

## Purpose

Prevent downstream delivery from starting with an incomplete or internally inconsistent plan. This standard validates the compiled Master Blueprint across business, product, UX, engineering, SEO/GEO, monetization, analytics, automation, external inputs, and handoff readiness.

## Scope

Applies to complex initiatives compiled through `WF-STR-MASTER-BLUEPRINT-COMPILER-001`.

This is a planning gate, not a code gate.

## Principles

1. No implementation without a locked plan.
2. No hidden assumptions where a planner should decide.
3. Every revenue path must have operational support.
4. Every planned feature must map to a KPI or business requirement.
5. Every external dependency must be listed and either chosen, explicitly deferred, or marked not applicable.
6. Every handoff must name the owning agent/skill and start condition.
7. Provider/design/build decisions required for execution are blockers, not warnings, unless explicitly deferred by the founder.
8. Detailed frontend, backend, DevOps, security, and testing plans are required before approval-ready state.

## Validation Checklist

| ID | Area | Pass Condition |
|----|------|----------------|
| MPV-01 | Business completeness | Revenue model, audience, value proposition, constraints, KPIs, and risks are present and align with B-SSOT |
| MPV-02 | Business lock | B-SSOT is approved or explicit founder override is recorded |
| MPV-03 | Product/UX completeness | Sitemap, user journeys, conversion paths, content surfaces, trust surfaces, and future expansion surfaces are defined |
| MPV-04 | Engineering completeness | Architecture, bounded contexts, CMS/content model, integrations, data domains, security, observability, and staged scope are defined |
| MPV-05 | SEO/GEO completeness | Topic clusters, intent map, schema, internal linking, indexing, freshness, and AI-search visibility are defined |
| MPV-06 | Content ops completeness | Editorial pipeline, review methodology, evidence rules, human gates, publish flow, and refresh loop are defined |
| MPV-07 | Monetization completeness | Affiliate strategy, disclosure, link governance, sponsor rules, attribution, and page/cluster revenue model are defined |
| MPV-08 | Analytics completeness | KPI events, dashboards, attribution model, reporting cadence, and decision rules are defined |
| MPV-09 | Automation completeness | Workflow map, tool-agnostic node plan, human gates, failure paths, and monitoring are defined |
| MPV-10 | External readiness | Brand/domain/accounts/API keys/subscriptions/human-only actions are listed with secret status |
| MPV-11 | Conflict resolution | All blocker/major conflicts have decisions or rework owners |
| MPV-12 | Handoff readiness | Every workstream has owner agent, skill, start condition, and gate |
| MPV-13 | Scope control | Launch scope is staged and does not overbuild future SaaS/community/premium layers prematurely |
| MPV-14 | Trust and compliance | Disclosures, claims, no-fake-testing, and regulated-category limits are preserved |
| MPV-15 | Validation evidence | Source documents and unresolved gaps are linked in the blueprint |
| MPV-16 | Founder decision intake | CMS, DB, auth, email/newsletter, analytics, affiliate, brand/domain, frontend brand/UI/motion, devops/security/testing expectations are chosen, explicitly deferred, or not applicable |
| MPV-17 | Frontend delivery detail | Branding, design system, UI/UX, page sections, animation/motion, responsive behavior, accessibility, and frontend gates are defined |
| MPV-18 | Backend / DevOps / QA detail | Backend, DB, API, auth, CMS/content model, DevOps/env/deploy, security/privacy, testing, and release gates are defined |

## Verdicts

| Verdict | Meaning | Delivery Allowed |
|---------|---------|------------------|
| passed | All MPV checks pass | yes, after human approval |
| passed_with_warnings | Minor warnings only, no blocker/major gaps; no missing decision intake; no missing detailed delivery plan | yes, if founder approves warnings |
| failed | Any blocker/major gap remains | no |
| blocked_external | Human-only items prevent lock or launch decision | no until supplied or explicitly deferred |

Provider/design/build decisions that are absent or unspecified must produce `blocked_external` or `failed`, not `passed_with_warnings`.

## Required Validation Report

The Master Blueprint must include:

```yaml
validation_report:
  standard: ST-STR-MASTER-PLANNING-VALIDATION-001
  verdict: passed | passed_with_warnings | failed | blocked_external
  checks:
    MPV-01: pass | fail | warning
    MPV-02: pass | fail | warning
    MPV-03: pass | fail | warning
    MPV-04: pass | fail | warning
    MPV-05: pass | fail | warning
    MPV-06: pass | fail | warning
    MPV-07: pass | fail | warning
    MPV-08: pass | fail | warning
    MPV-09: pass | fail | warning
    MPV-10: pass | fail | warning
    MPV-11: pass | fail | warning
    MPV-12: pass | fail | warning
    MPV-13: pass | fail | warning
    MPV-14: pass | fail | warning
    MPV-15: pass | fail | warning
    MPV-16: pass | fail | warning
    MPV-17: pass | fail | warning
    MPV-18: pass | fail | warning
  blockers: []
  warnings: []
  delivery_handoff_allowed: false
```

## Failure Protocol

If validation fails:

1. Do not lock the Master Blueprint.
2. Do not hand off to delivery.
3. Route each failed check to the owning planner.
4. Re-run compiler after rework.
5. Record the result in project memory.

## Mandatory Blockers

The following always block `approval_ready`:

- Missing or incomplete `founder-decision-intake.md`
- Unspecified CMS, DB, auth, email/newsletter, analytics, affiliate, brand/domain decision without explicit deferral
- Missing frontend brand / UI / UX / motion plan
- Missing backend / DB / API / auth plan
- Missing DevOps / env / release plan
- Missing security / privacy plan
- Missing testing / release gate plan
- Any plan that allows `@master-executor` before `lock_status=LOCKED`

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | Initial validation standard for compiled master planning. |
| 1.1.0 | 2026-07-31 | I21 — make founder decision intake and detailed delivery plans mandatory blockers. |
