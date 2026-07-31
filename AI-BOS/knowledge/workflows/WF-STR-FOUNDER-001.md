---
id: WF-STR-FOUNDER-001
title: Founder Intake-to-Plan Workflow
type: workflow
category: strategy
domain: ai-bos
version: 1.3.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-STR-FOUNDER-001
  - AG-STR-MASTER-PLANNER-001
  - AG-DLV-MASTER-EXECUTOR-001
dependencies:
  - HB-STR-FOUNDER-001
  - ST-STR-MEMORY-001
  - ST-PLT-CAPABILITY-READINESS-001
  - TP-STR-CAPABILITY-READINESS-001
  - WF-STR-MASTER-PLANNER-001
  - WF-STR-MASTER-BLUEPRINT-COMPILER-001
  - ST-STR-MASTER-PLANNING-VALIDATION-001
  - WF-DLV-MASTER-EXECUTOR-001
  - AR-AI-BOS-009
  - RU-AI-BOS-HANDOFF-001
related:
  - founder-os
  - intake
  - e2e-plan
  - readiness
  - preflight
  - master-planner
  - master-executor
review_cycle: quarterly
last_review: 2026-07-31
priority: high
tags:
  - ai-bos
  - workflow
  - founder
capabilities:
  - CAP-STR-006
  - CAP-STR-007
  - CAP-KNW-007
  - CAP-OPS-005
---

# Founder Intake-to-Plan Workflow

## Purpose

Define the repeatable workflow from founder intake through business architecture, readiness, handoff to Master Planner for specialist planning + Master Blueprint compilation, founder lock, and handoff to Master Executor for delivery coordination.

## Scope

All new initiatives handled by `AG-STR-FOUNDER-001`. Does not include implementation phases (those follow delivery workflows).

## Principles

1. **Disk before chat** — material plans must exist as files before handoff.
2. **Human gates at external actions** — stop for credentials, subscriptions, account setup.
3. **One initiative at a time** — finish intake and plan before spawning delivery work.
4. **Readiness before planning handoff** — run `ST-PLT-CAPABILITY-READINESS-001` after business architecture; block downstream planning or delivery when the system cannot cover the initiative.
5. **Compile before delivery** — complex multi-lane initiatives must pass Master Planner + `WF-STR-MASTER-BLUEPRINT-COMPILER-001` before implementation.
6. **Execute via Master Executor** — after Master Blueprint lock, default delivery orchestration is `@master-executor` (not ad-hoc specialist spam).

## Standards

### Workflow steps

```text
1. SESSION START
   ├── Read founder-os-brain.md
   ├── Read founder-os-memory/ (recent memory + inbox)
   └── Read AI-BOS/tasks.md for I12+ governance state

2. INTAKE
   ├── Capture founder goal (services / digital product / SaaS / automation)
   ├── Ingest client conversations, forms, pasted files from inbox/
   ├── Read database (read-only) if credentials supplied
   └── Write raw intake record → founder-os-memory/memory/

3. RESEARCH (when needed)
   ├── Market / competitor / feasibility research
   ├── Report missing_knowledge if unverified
   └── Record findings → memory/

4. BUSINESS ARCHITECTURE
   ├── Revenue model, audience, offer, constraints
   ├── Map to AI-BOS capabilities and delivery lanes
   └── Produce scope doc on disk (path per initiative type)

5. CAPABILITY READINESS PREFLIGHT (mandatory for delivery intent)
   ├── Run ST-PLT-CAPABILITY-READINESS-001 checklist
   ├── Classify modules: currently_supported | requires_extension | missing_knowledge
   ├── Write matrix → projects/<slug>/exports/capability-readiness.md
   │   (shape: TP-STR-CAPABILITY-READINESS-001)
   ├── If BLOCKED_SYSTEM → emit system_builder_requests; suggest @system-builder
   ├── If BLOCKED_EXTERNAL → Bangla acquisition protocol; pause
   └── If READY / READY_WITH_WARNINGS → continue

6. HANDOFF TO MASTER PLANNER (only when preflight allows)
   ├── Founder OS locks/approves Business SSOT or records human override
   ├── Route full planning orchestration to AG-STR-MASTER-PLANNER-001 (@master-planner)
   └── Master Planner runs WF-STR-MASTER-PLANNER-001:
       ├── Specialist planners produce SSOTs
       ├── Compiler WF-STR-MASTER-BLUEPRINT-COMPILER-001
       └── Validation ST-STR-MASTER-PLANNING-VALIDATION-001

7. HUMAN GATE (Master Blueprint)
   ├── Present approval-ready Master Blueprint + readiness + external actions
   └── Wait for founder lock before execution

8. HANDOFF TO MASTER EXECUTOR (after lock)
   ├── Route to AG-DLV-MASTER-EXECUTOR-001 (@master-executor)
   ├── Pass structured brief (goal, locked Master Blueprint path, readiness path, blockers)
   └── Master Executor runs WF-DLV-MASTER-EXECUTOR-001 and may still delegate AG-ENG-CTO-001 / AG-DLV-*

9. MENU
   └── Emit পরবর্তী ধাপ (সহজ বাংলা) per RU-AI-BOS-HANDOFF-001
```

### Output artifacts (minimum)

| Artifact | When |
|----------|------|
| Intake record (JSON + MD summary) | Every session with new input |
| Scope doc | Before delivery handoff |
| Capability readiness matrix | Before E2E plan / department handoff (delivery intent) |
| Master Blueprint | Before delivery handoff for multi-lane initiatives |
| Master Planning Validation report | Before Master Blueprint lock |
| External action checklist | When human-only steps exist |
| Handoff brief | At delivery delegation |

## Best Practices

- Use `ST-PLT-REWIRE-001` when switching the active delivery project
- Link memory records by project slug under `founder-os-memory/projects/`
- For returning clients, read prior project memory before re-planning

## Anti-patterns

- Skipping intake and jumping to code requests
- Handing off without a scope doc on disk
- Handing off without a readiness matrix when delivery is intended
- Handing off a multi-lane initiative without a compiled Master Blueprint
- Storing API keys in memory files
- Running full E2E planning when user only asked a quick question
- Claiming system readiness without checking agent/skill/KO coverage

## References

- HB-STR-FOUNDER-001
- ST-STR-MEMORY-001
- ST-PLT-CAPABILITY-READINESS-001
- WF-STR-MASTER-BLUEPRINT-COMPILER-001
- ST-STR-MASTER-PLANNING-VALIDATION-001
- AR-AI-BOS-009 — execution architecture

## Related Knowledge Objects

- WF-DLV-SAAS-FEATURE-001 — downstream SaaS delivery
- ST-PLT-REWIRE-001 — project rewire
- TP-STR-CAPABILITY-READINESS-001 — matrix template
- WF-STR-MASTER-BLUEPRINT-COMPILER-001 — multi-planner synthesis
- TP-STR-MASTER-BLUEPRINT-001 — final plan template
- ST-STR-MASTER-PLANNING-VALIDATION-001 — final planning gate
- WF-PLT-SYSBUILD-001 — system update after gap packet

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-18 | Initial intake-to-plan workflow (I12). |
| 1.1.0 | 2026-07-31 | I18 — insert CAPABILITY READINESS PREFLIGHT before E2E plan/handoff. |
| 1.2.0 | 2026-07-31 | I19 — insert Master Blueprint Compiler and master planning validation before delivery handoff. |
| 1.3.0 | 2026-07-31 | I20 — hand planning to `@master-planner` and execution to `@master-executor`. |
