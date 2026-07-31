---
id: TP-STR-MASTER-DECISION-INTAKE-001
title: Master Planning Decision Intake Template
type: template
category: strategy
domain: ai-bos
version: 1.0.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-STR-MASTER-PLANNER-001
  - AG-STR-FOUNDER-001
dependencies:
  - WF-STR-MASTER-PLANNER-001
  - ST-STR-MASTER-PLANNING-VALIDATION-001
related:
  - master-planner
  - decision-intake
  - execution-readiness
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - template
  - planning
  - decision-intake
capabilities:
  - CAP-STR-007
  - CAP-ORG-003
  - CAP-OPS-005
---

# Master Planning Decision Intake Template

## Purpose

Collect founder-owned decisions that must be resolved or explicitly deferred before a Master Blueprint can become approval-ready for execution.

## Output Path

```text
DOC/output/runs/<timestamp>/planning/founder-decision-intake.md
```

## Required Decision Groups

### Business / Brand

- Final public brand name
- Domain direction
- Primary region / compliance posture
- Sponsorship allowed at launch? yes / no / deferred
- Evidence standard for "tested" / "hands-on"

### Content / CMS

- CMS provider: Sanity / WordPress / headless CMS / MDX / custom / other
- Editorial roles and approval owner
- Content migration/import requirement
- Media storage requirement

### Data / Database

- Database provider: Postgres / Supabase / Neon / other / deferred
- First-party analytics/event storage required? yes / no
- Data retention expectations
- Backup/export requirement

### Auth / Membership

- Reader auth at launch? yes / no / deferred
- Admin/editor auth owner: CMS provider / app auth / other
- Future membership timing
- Auth provider if needed: Clerk / Auth.js / custom / deferred

### Email / Newsletter

- Newsletter provider
- Transactional email provider if needed
- Lead magnet delivery method
- Segmentation requirement

### Analytics / Attribution

- Analytics provider
- Search Console / Bing Webmaster access
- Affiliate click tracking method
- Revenue import/manual reporting approach
- Privacy constraints

### Affiliate / Monetization

- Initial affiliate programs/networks
- Terms reviewed? yes / no
- Link management/tracking approach
- Disclosure owner
- Sponsor policy owner

### Frontend / Brand / UI

- Visual style direction
- Typography direction
- Color / mood constraints
- Motion / animation level
- Reference sites or anti-references
- Accessibility target
- Mobile-first requirements

### Backend / DevOps / Security / Testing

- Deployment platform
- Environment names
- Secret ownership
- Monitoring/error tracking provider
- Backup/rollback expectation
- Security/compliance constraints
- Testing expectations and release gates

## Required Status Values

Each item must be one of:

- `chosen`
- `explicitly_deferred`
- `blocked_external`
- `not_applicable`

## Lock Rule

The Master Blueprint cannot be marked `approval_ready` unless every required item is `chosen`, `explicitly_deferred`, or `not_applicable`. Any `blocked_external` or unspecified item must set validation to `blocked_external` or `failed`.
