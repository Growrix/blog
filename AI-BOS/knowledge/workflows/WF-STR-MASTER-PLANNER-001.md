---
id: WF-STR-MASTER-PLANNER-001
title: Master Planner Orchestration Workflow
type: workflow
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
  - AG-STR-MASTER-PLANNER-001
  - AG-STR-FOUNDER-001
dependencies:
  - HB-STR-MASTER-PLANNER-001
  - TP-STR-MASTER-DECISION-INTAKE-001
  - WF-STR-MASTER-BLUEPRINT-COMPILER-001
  - TP-STR-MASTER-BLUEPRINT-001
  - ST-STR-MASTER-PLANNING-VALIDATION-001
  - ST-PLT-CAPABILITY-READINESS-001
  - RU-AI-BOS-HANDOFF-001
related:
  - master-planner
  - orchestration
  - planning
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - workflow
  - planning
  - orchestrator
capabilities:
  - CAP-STR-007
  - CAP-ORG-003
  - CAP-PLT-004
---

# Master Planner Orchestration Workflow

## Purpose

Run one coordinated planning pass: decision intake → specialist planners → detailed delivery plans → compiler → validation → founder approval gate.

## Preconditions

- Active project slug resolved
- Business SSOT on disk
- Capability readiness allows planning (`READY` / `READY_WITH_WARNINGS` or recorded override)
- Founder OS has handed planning to `@master-planner`
- Canonical build root is registered when software delivery is in scope

## Steps

```text
1. ENTRY CHECK
   ├── Read active-project.json + B-SSOT + capability-readiness.md
   ├── Confirm planning is allowed
   └── Write planning session note under projects/<slug>/memory/

2. PLANNING MATRIX
   ├── List required specialist planners from readiness modules
   ├── Record skip reasons for out-of-scope modules
   └── Emit deterministic route order (HB-STR-MASTER-PLANNER-001)

3. FOUNDER DECISION INTAKE (fail closed)
   ├── Create DOC/output/runs/<timestamp>/planning/founder-decision-intake.md
   ├── Use TP-STR-MASTER-DECISION-INTAKE-001
   ├── Ask/record decisions for CMS, DB, auth, email/newsletter, analytics, affiliate, brand/domain
   ├── Ask/record frontend brand/UI/motion and devops/security/testing expectations
   ├── Each required item must be chosen, explicitly_deferred, or not_applicable
   └── If any item is unspecified or blocked_external: STOP with blocked_external; do not compile approval-ready blueprint

4. SPECIALIST PASSES (delegate, do not rewrite)
   ├── @bp-director → Product/UX SSOT
   ├── @engineering-cto → Technical SSOT
   ├── @marketing-cmo → Growth/Monetization/Content-Affiliate SSOT
   ├── @seo-lead → SEO/GEO SSOT
   └── @founder-automation → Automation workflow SSOT

5. DETAILED DELIVERY PLANS (required before lock)
   ├── Frontend plan → brand positioning, design system, UI/UX, page sections, motion, responsive behavior
   ├── Backend plan → DB, API, auth, CMS/content model, affiliate tracking, analytics events
   ├── DevOps plan → env matrix, deploy, CI/CD, monitoring, backup, rollback
   ├── Security plan → privacy, CSP/CORS/rate limits, secrets, compliance
   └── Testing plan → unit/integration/e2e/release gates and acceptance criteria

6. COLLECT
   ├── Verify each required SSOT path exists on disk
   ├── Verify decision intake and detailed delivery plans exist on disk
   ├── Build specialist SSOT index
   └── Block compilation if any required file is missing

7. COMPILE
   ├── Run WF-STR-MASTER-BLUEPRINT-COMPILER-001
   └── Write Master Blueprint per TP-STR-MASTER-BLUEPRINT-001

8. VALIDATE
   ├── Run ST-STR-MASTER-PLANNING-VALIDATION-001
   ├── Missing decisions or missing detailed delivery plans fail validation
   ├── On fail → route rework to owning planner, then recompile
   └── On pass → mark approval_ready_not_locked

9. HUMAN GATE
   ├── Present Master Blueprint + validation report + external actions
   └── Stop. Do not hand to @master-executor until founder locks.

10. HANDOFF MENU
   └── Emit পরবর্তী ধাপ (সহজ বাংলা) with optional next agents
```

## Failure Modes

| Code | Meaning | Action |
|------|---------|--------|
| `BLOCKED_READINESS` | Planning not allowed | Return to `@founder-os` |
| `MISSING_SSOT` | Required specialist file absent | Re-run owning planner |
| `MISSING_DECISION_INTAKE` | Required founder decision intake absent/incomplete | Stop and ask founder decisions |
| `MISSING_DETAILED_DELIVERY_PLAN` | Frontend/backend/devops/security/testing plan missing | Re-run owning planner |
| `BLOCKED_EXTERNAL` | Human-owned provider/brand/account decision not supplied or deferred | Stop with Bangla acquisition checklist |
| `VALIDATION_FAILURE` | Compiler/validation failed | Rework owning planner |
| `AWAITING_HUMAN_LOCK` | Blueprint ready but unlocked | Stop for founder |

## Anti-patterns

- Writing specialist content inside Master Planner
- Compiling from chat summaries instead of disk SSOTs
- Starting implementation before founder lock
- Marking unresolved founder decisions as harmless warnings
- Compiling approval-ready blueprint without frontend/backend/devops/security/testing details
- Skipping SEO/automation when readiness marks them in scope

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I20 — initial Master Planner orchestration workflow. |
| 1.1.0 | 2026-07-31 | I21 — add mandatory decision intake and detailed delivery-plan gates before approval-ready blueprint. |
