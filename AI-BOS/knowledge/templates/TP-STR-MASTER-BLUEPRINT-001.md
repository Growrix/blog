---
id: TP-STR-MASTER-BLUEPRINT-001
title: Master Blueprint Template
type: template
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
  - ST-STR-MASTER-PLANNING-VALIDATION-001
related:
  - master-blueprint
  - compiler
  - planning
review_cycle: quarterly
last_review: 2026-07-31
priority: high
tags:
  - ai-bos
  - template
  - planning
capabilities:
  - CAP-STR-007
  - CAP-ORG-003
---

# Master Blueprint Template

## Purpose

Canonical output shape for a locked multi-planner Master Blueprint. The generated artifact is the single execution-ready source of truth passed to delivery lanes after human approval.

## Output Path

```text
.cursor/brain/founder-os-memory/projects/<slug>/exports/master-blueprint.md
```

## Markdown Skeleton

```markdown
---
document_id: MBP-<SLUG>-001
title: Master Blueprint - <Initiative Name>
project_slug: <slug>
created: YYYY-MM-DD
updated: YYYY-MM-DD
agent: AG-STR-FOUNDER-001
compiler_workflow: WF-STR-MASTER-BLUEPRINT-COMPILER-001
validation_standard: ST-STR-MASTER-PLANNING-VALIDATION-001
status: draft | blocked_decision_intake | blocked_delivery_detail | approval_ready | locked
lock_status: NOT_LOCKED | BLOCKED | LOCKED
approved_by: human: founder | pending
---

# Master Blueprint - <Initiative Name>

## 1. Control Statement

- Source documents:
- Authority order:
- Lock rules:
- Out-of-scope:

## 2. Executive Summary

## 3. Business Foundation

- Business model:
- Revenue priority:
- Audience:
- Positioning:
- KPIs:
- Constraints:

## 4. Product and Experience Blueprint

- Sitemap:
- Core user journeys:
- Conversion journeys:
- Component/page inventory:
- Trust and disclosure surfaces:
- Future expansion surfaces:

## 4A. Founder Decision Intake

- Brand/domain:
- CMS:
- DB:
- Auth:
- Email/newsletter:
- Analytics:
- Affiliate programs:
- Frontend brand/UI/motion expectations:
- DevOps/security/testing expectations:
- Explicit deferrals:
- Blocked external items:

## 5. Content and Editorial System

- Content pillars:
- Editorial quality rules:
- Review methodology:
- Evidence requirements:
- Human approval points:
- Update cadence:

## 6. SEO and GEO Architecture

- Topic clusters:
- Search intent map:
- Schema strategy:
- Internal linking strategy:
- AI search/GEO strategy:
- Indexing and freshness rules:

## 7. Affiliate and Revenue Operations

- Affiliate program strategy:
- Link governance:
- Disclosure rules:
- Revenue attribution:
- Page/cluster monetization model:
- Sponsor and premium timing:

## 8. Automation System

- Agentic workflow map:
- n8n/LangGraph planning map:
- Human approval gates:
- External tools:
- Failure recovery:
- Monitoring:

## 9. Engineering Architecture

- Product architecture:
- Bounded contexts:
- CMS/content model:
- Integrations:
- APIs:
- Data domains:
- Auth/membership timing:
- Security and privacy:
- Observability:

## 9A. Detailed Frontend Plan

- Brand direction:
- Design system:
- UI/UX layout plan:
- Page/section plan:
- Animation/motion plan:
- Responsive behavior:
- Accessibility gates:

## 9B. Detailed Backend / API / Data Plan

- Database:
- Auth:
- CMS/content model:
- API contracts:
- Affiliate tracking:
- Analytics events:
- Integration boundaries:

## 9C. Detailed DevOps / Security / Testing Plan

- Environment matrix:
- Deployment platform:
- CI/CD:
- Secrets policy:
- Monitoring:
- Backup/rollback:
- Security/privacy:
- Testing pyramid:
- E2E/release gates:

## 10. Analytics and KPI System

- Metrics:
- Events:
- Dashboards:
- Attribution model:
- Reporting cadence:
- Decision rules:

## 11. Launch Plan

- Launch phases:
- Content launch inventory:
- External accounts:
- Readiness gates:
- Human-only steps:

## 12. Risk Register

| Risk | Severity | Owner | Mitigation | Gate |
|------|----------|-------|------------|------|

## 13. Conflict Resolution Log

| Conflict ID | Sources | Issue | Severity | Decision | Owner |
|-------------|---------|-------|----------|----------|-------|

## 14. Decisions

| Decision | Reasoning | Alternatives | Long-term Impact |
|----------|-----------|--------------|------------------|

## 15. Validation Report

- Business completeness:
- UX completeness:
- Engineering completeness:
- SEO/GEO completeness:
- Monetization completeness:
- Analytics completeness:
- Automation completeness:
- External readiness:
- Founder decision intake:
- Frontend delivery detail:
- Backend / DevOps / QA detail:
- Final verdict:

## 16. Handoff Map

| Workstream | Owner Agent | Skill | Start Condition | Gate |
|------------|-------------|-------|-----------------|------|

## 17. Approval Statement

This Master Blueprint is not execution-ready until all required decision intake and detailed delivery-plan gates pass, the founder approves it, and `lock_status=LOCKED`.
```

## Machine Shape

```json
{
  "schema": "TP-STR-MASTER-BLUEPRINT-001",
  "project_slug": "<slug>",
  "status": "draft",
  "lock_status": "NOT_LOCKED",
  "decision_intake": {
    "status": "pending",
    "blocked_items": []
  },
  "detailed_delivery_plans": {
    "frontend": "pending",
    "backend": "pending",
    "devops": "pending",
    "security": "pending",
    "testing": "pending"
  },
  "source_documents": [],
  "conflicts": [],
  "validation": {
    "status": "pending",
    "standard": "ST-STR-MASTER-PLANNING-VALIDATION-001"
  },
  "handoff_allowed": false
}
```

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | Initial Master Blueprint output template. |
| 1.1.0 | 2026-07-31 | I21 — add decision intake and detailed delivery-plan sections before approval-ready state. |
