---
id: WF-STR-MASTER-BLUEPRINT-COMPILER-001
title: Master Blueprint Compiler Workflow
type: workflow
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
  - AG-GOV-SYSBUILD-001
  - AG-ENG-CTO-001
  - AG-GRO-CMO-001
dependencies:
  - HB-STR-FOUNDER-001
  - WF-STR-FOUNDER-001
  - ST-STR-MASTER-PLANNING-VALIDATION-001
  - TP-STR-MASTER-BLUEPRINT-001
  - RU-AI-BOS-HANDOFF-001
related:
  - master-blueprint
  - planning
  - compiler
  - founder-os
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - workflow
  - planning
  - compiler
capabilities:
  - CAP-STR-007
  - CAP-ORG-003
  - CAP-PLT-004
---

# Master Blueprint Compiler Workflow

## Purpose

Define the final planning synthesis step for complex initiatives that require more than one specialist planner. The compiler turns approved specialist SSOTs into one internally consistent, locked Master Blueprint before implementation begins.

## Scope

Use this workflow after Founder OS readiness allows planning and before any product code, deploy configuration, paid campaign, automation build, or delivery-lane implementation begins.

This workflow is especially required for initiatives that are simultaneously business, product, content, SEO, automation, monetization, analytics, and software architecture programs.

## Principles

1. Specialist documents remain authoritative in their own scope until the compiler detects a conflict.
2. The compiler does not invent missing decisions; it records `missing_knowledge` or routes to the owning planner.
3. Business SSOT has priority over downstream assumptions.
4. Implementation agents receive one Master Blueprint, not scattered chat summaries.
5. Human approval is required before the blueprint becomes locked.

## Inputs

| Input | Owner | Required |
|-------|-------|----------|
| Business SSOT | Founder OS | yes |
| Capability readiness matrix | Founder OS | yes |
| Product / UX SSOT | Blueprint Director | yes for website/product experience |
| Technical SSOT | Engineering CTO | yes for software delivery |
| Marketing / growth SSOT | Marketing CMO | yes for launch/growth |
| SEO / GEO SSOT | SEO Lead | yes for search-led businesses |
| Automation workflow SSOT | Founder Automation | yes when AI workflows are in scope |
| Content / affiliate ops SSOT | Marketing CMO + Founder Automation | yes for content affiliate platforms |
| Founder decision intake | Master Planner + Founder | yes for execution-intent plans |
| Detailed frontend/backend/devops/security/testing plans | Master Planner + delivery planners | yes for execution-intent plans |
| External action checklist | Founder OS | yes when accounts, domains, keys, or subscriptions are needed |

## Output

Write the compiled artifact under the active project memory:

```text
.cursor/brain/founder-os-memory/projects/<slug>/exports/master-blueprint.md
```

Optional machine-readable sibling:

```text
.cursor/brain/founder-os-memory/projects/<slug>/exports/master-blueprint.json
```

The Markdown shape follows `TP-STR-MASTER-BLUEPRINT-001`.

## Workflow Steps

| Step | Action | Output |
|------|--------|--------|
| 1 | Confirm B-SSOT is approved or record explicit founder override | approval state |
| 2 | Load latest readiness matrix and ensure verdict is `READY` or `READY_WITH_WARNINGS` | readiness state |
| 3 | Load all specialist SSOTs listed in Inputs | source inventory |
| 4 | Verify founder decision intake has no unspecified required items | decision gate |
| 5 | Verify detailed frontend/backend/devops/security/testing plans exist | delivery detail gate |
| 6 | Extract decisions, assumptions, constraints, KPIs, dependencies, and blockers | source map |
| 7 | Build conflict matrix across business, UX, engineering, marketing, SEO, automation, analytics, and monetization | conflict matrix |
| 8 | Resolve conflicts using the precedence rules below | resolution log |
| 9 | Create the unified Master Blueprint using the template | master blueprint draft |
| 10 | Run `ST-STR-MASTER-PLANNING-VALIDATION-001` | validation report |
| 11 | If validation fails, route unresolved items to the owning planner | rework queue |
| 12 | If validation passes, present the blueprint for human approval | approval gate |
| 13 | After approval, set `lock_status=LOCKED` and hand off to delivery lanes | locked blueprint |

## Precedence Rules

| Conflict Type | Resolution Owner | Rule |
|---------------|------------------|------|
| Business model conflict | Founder OS | Business SSOT wins unless founder revises it |
| Brand / positioning conflict | Founder OS + Marketing CMO | Preserve trust-first positioning |
| UX vs SEO conflict | Blueprint Director + SEO Lead | Resolve for user value first, then discoverability |
| SEO vs affiliate conversion conflict | SEO Lead + Marketing CMO | Avoid thin affiliate patterns |
| Engineering vs business scope conflict | Engineering CTO + Founder OS | Stage capabilities; do not overbuild launch |
| Automation vs editorial trust conflict | Founder Automation + Marketing CMO | Human review and evidence requirements win |
| Analytics vs privacy/compliance conflict | Engineering CTO + Marketing CMO | Use least invasive tracking that supports KPIs |

## Conflict Matrix Required Columns

| Field | Meaning |
|-------|---------|
| conflict_id | Stable ID |
| source_a | First source document |
| source_b | Second source document |
| issue | What conflicts |
| severity | blocker / major / minor |
| owner | Planner that must resolve |
| decision | Final decision or `unresolved` |
| evidence | Source lines or document sections |

## Validation Gate

The compiler cannot lock the blueprint until `ST-STR-MASTER-PLANNING-VALIDATION-001` passes.

## Failure Modes

- `BSSOT_NOT_APPROVED`
- `READINESS_NOT_READY`
- `SOURCE_SSOT_MISSING`
- `DECISION_INTAKE_MISSING`
- `DETAILED_DELIVERY_PLAN_MISSING`
- `CONFLICT_UNRESOLVED`
- `VALIDATION_FAILED`
- `HUMAN_APPROVAL_MISSING`

## Handoff

After lock, Founder OS suggests the next lane in Bangla per `RU-AI-BOS-HANDOFF-001`. The compiler itself does not start implementation.

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | Initial workflow for multi-planner master blueprint synthesis. |
