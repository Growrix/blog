---
id: WF-DLV-MASTER-EXECUTOR-001
title: Master Executor Orchestration Workflow
type: workflow
category: delivery
domain: ai-bos
version: 1.0.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-DLV-MASTER-EXECUTOR-001
  - AG-STR-FOUNDER-001
  - AG-ENG-CTO-001
dependencies:
  - HB-DLV-MASTER-EXECUTOR-001
  - ST-DLV-EXECUTION-PHASE-GATES-001
  - TP-STR-MASTER-BLUEPRINT-001
  - WF-ENG-PROGRAM-001
  - RU-AI-BOS-HANDOFF-001
related:
  - master-executor
  - execution
  - orchestration
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - workflow
  - execution
  - orchestrator
capabilities:
  - CAP-DLV-001
  - CAP-DLV-004
  - CAP-ENG-001
---

# Master Executor Orchestration Workflow

## Purpose

Drive a locked Master Blueprint from approval through coordinated implementation phases to a production-ready package.

## Preconditions

- Master Blueprint path exists
- Blueprint status is **locked** (founder-approved)
- Capability readiness does not block delivery
- Founder OS / Master Planner has handed execution to `@master-executor`

## Steps

```text
1. ENTRY CHECK
   ├── Read locked Master Blueprint + readiness matrix
   ├── Refuse if approval_ready_not_locked or missing lock
   └── Write execution session note

2. PROGRAM BRIEF
   ├── Delegate @engineering-cto for engineering program brief when software in scope
   ├── Resolve delivery track(s): web/ | sites/ | Frontend_Nextjs/ | multi
   └── Record phase plan against ST-DLV-EXECUTION-PHASE-GATES-001

3. PHASE LOOP
   ├── E1 Contracts / schema / content model
   ├── E2 Frontend
   ├── E3 Backend / API / integrations
   ├── E4 SEO / analytics instrumentation
   ├── E5 DevOps / CI / env
   └── After each phase: run applicable gate checklist; STOP on red

4. QUALITY PACKAGE (E6)
   ├── Frontend quality enforcer / backend quality enforcer as applicable
   ├── Lane verify commands from lane-router.yaml
   └── Assemble production-ready evidence

5. HUMAN RELEASE GATE
   ├── Present Bangla deploy / secrets / OAuth checklist
   └── Do not deploy to production without explicit human approval

6. HANDOFF MENU
   └── Emit পরবর্তী ধাপ (সহজ বাংলা)
```

## Failure Modes

| Code | Meaning | Action |
|------|---------|--------|
| `BLOCKED_UNLOCKED_BLUEPRINT` | Blueprint not locked | Return to `@founder-os` / human |
| `GATE_FAILURE` | Phase-end gate red | STOP → DEBUG → FIX → RE-RUN |
| `MISSING_SPECIALIST` | Required delivery agent unavailable | `@system-builder` packet via Founder OS |
| `AWAITING_HUMAN_DEPLOY` | Ready package, no prod approval | Stop |

## Anti-patterns

- Implementing from chat instead of locked Master Blueprint
- Skipping Engineering CTO on multi-track software programs
- Declaring done with failing gates
- Deploying production secrets or live traffic without human approval
- Replacing specialists by writing all code in this orchestrator when a lead exists

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I20 — initial Master Executor orchestration workflow. |
