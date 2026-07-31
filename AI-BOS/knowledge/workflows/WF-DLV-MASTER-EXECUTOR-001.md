---
id: WF-DLV-MASTER-EXECUTOR-001
title: Master Executor Orchestration Workflow
type: workflow
category: delivery
domain: ai-bos
version: 1.1.0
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
  - RU-AI-BOS-UNATTENDED-CHAIN-001
related:
  - master-executor
  - execution
  - orchestration
  - unattended_chain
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

Drive a locked Master Blueprint from approval through coordinated implementation phases to a production-ready package — interactively or via opt-in `unattended_chain`.

## Preconditions

- Master Blueprint path exists
- Blueprint status is **locked** (founder-approved), or founder lock authorization is applied to disk in this session before coding
- Capability readiness does not block delivery
- Founder OS / Master Planner has handed execution to `@master-executor` (or founder starts executor directly after lock)

## Steps

```text
1. ENTRY CHECK
   ├── Read Master Blueprint + readiness matrix
   ├── Refuse if unlocked and no founder lock authorization
   ├── Detect execution_mode: interactive (default) | unattended_chain
   ├── Write execution session note + plan with execution_mode on disk
   └── If unattended_chain: require RU-AI-BOS-UNATTENDED-CHAIN-001 activation conditions

2. PROGRAM BRIEF (E0)
   ├── Interactive: hand off / suggest @engineering-cto
   ├── Unattended: runtime_subagent_invoke engineering-cto
   ├── Resolve delivery track(s): web/ | sites/ | Frontend_Nextjs/ | multi
   └── Record phase plan against ST-DLV-EXECUTION-PHASE-GATES-001

3. PHASE LOOP (E1–E5)
   ├── E1 Contracts / schema / content model
   ├── E2 Frontend
   ├── E3 Backend / API / integrations
   ├── E4 SEO / analytics instrumentation
   ├── E5 DevOps / CI / env
   ├── Interactive: pause for human next-agent choice between phases when needed
   ├── Unattended: invoke next specialist without human @ pause when prior gate green
   └── After each phase: gate checklist; STOP → DEBUG → FIX → RE-RUN on red

4. QUALITY PACKAGE (E6)
   ├── Frontend / backend quality enforcers as applicable
   ├── Lane verify commands from lane-router.yaml
   └── Assemble production-ready evidence

5. HUMAN RELEASE GATE
   ├── Present Bangla deploy / secrets / OAuth checklist
   └── Do not deploy to production without explicit human approval
       (AWAITING_HUMAN_DEPLOY / AWAITING_HUMAN_SECRETS)

6. SESSION END
   └── Emit পরবর্তী ধাপ (সহজ বাংলা) — required even after unattended_chain
```

## Failure Modes

| Code | Meaning | Action |
|------|---------|--------|
| `BLOCKED_UNLOCKED_BLUEPRINT` | Blueprint not locked | Return to `@founder-os` / human |
| `GATE_FAILURE` | Phase-end gate red | STOP → DEBUG → FIX → RE-RUN |
| `MISSING_SPECIALIST` | Required delivery agent unavailable | `@system-builder` packet via Founder OS |
| `AWAITING_HUMAN_SECRETS` | Env/accounts missing | Bangla intake; stop |
| `AWAITING_HUMAN_DEPLOY` | Ready package, no prod approval | Stop |

## Anti-patterns

- Implementing from chat instead of locked Master Blueprint
- Skipping Engineering CTO on multi-track software programs
- Declaring done with failing gates
- Deploying production secrets or live traffic without human approval
- Replacing specialists by writing all code in this orchestrator when a lead exists
- Auto-chaining without disk-recorded `execution_mode: unattended_chain`
- Pausing unattended runs for interactive next-agent menus mid-phase (session-end menu only)

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I20 — initial Master Executor orchestration workflow. |
| 1.1.0 | 2026-07-31 | I22 — unattended_chain branch, secrets failure mode, disk-recorded mode. |
