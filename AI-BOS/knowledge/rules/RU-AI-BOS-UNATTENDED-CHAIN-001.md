---
id: RU-AI-BOS-UNATTENDED-CHAIN-001
title: Unattended Chain Execution Mode
type: rule
category: governance
domain: ai-bos
version: 1.0.0
status: active
owner: AI-BOS
visibility: internal
audience:
  - human
  - ai
consumers:
  - AG-GOV-SYSBUILD-001
  - AG-DLV-MASTER-EXECUTOR-001
  - AG-DLV-SAAS-001
  - AG-ENG-CTO-001
  - AG-STR-FOUNDER-001
dependencies:
  - AR-AI-BOS-009
  - RU-AI-BOS-HANDOFF-001
  - HB-DLV-MASTER-EXECUTOR-001
  - WF-DLV-MASTER-EXECUTOR-001
  - ST-DLV-EXECUTION-PHASE-GATES-001
related:
  - unattended_chain
  - orchestration
  - cloud-execution
  - handoff
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - rule
  - unattended
  - execution
  - chain
capabilities:
  - CAP-ORG-003
  - CAP-DLV-001
  - CAP-DLV-004
  - CAP-OPS-005
---

# Unattended Chain Execution Mode

## Purpose

Govern an **opt-in** execution mode where `AG-DLV-MASTER-EXECUTOR-001` (`@master-executor`) may invoke delivery specialists through the runtime's subagent/projection mechanism for phases E0→E6 **without pausing for human `@agent` selection** between green phases. Designed for unattended Cursor Cloud (and similar) runs.

Default interactive sessions remain under `RU-AI-BOS-HANDOFF-001` (human chooses next agent).

## Scope

Applies when **all** activation conditions are met. Does not replace quality gates, vault integrity, or human authority for secrets and production deploy.

## Modes

| Mode | Behavior |
|------|----------|
| `interactive` (default) | Suggest next `@agent`; human chooses; no auto-chain |
| `unattended_chain` | Master Executor may `runtime_subagent_invoke` the phase specialist matrix without mid-phase human agent selection |

## Activation (all required)

1. Human/founder prompt explicitly includes `execution_mode: unattended_chain` (or equivalent clear authorization language).
2. Master Blueprint is **locked** (`lock_status=LOCKED`), or the same prompt contains explicit founder lock authorization that the executor applies to disk before coding.
3. Executor writes `execution_mode: unattended_chain` into the on-disk execution plan / session note under the project engineering memory or planning run.
4. Sole orchestrator allowed to auto-invoke specialists: **`AG-DLV-MASTER-EXECUTOR-001`**.

Without disk-recorded mode + locked blueprint → mode is inactive; fall back to interactive handoffs.

## Orchestrator duties (when active)

1. Write execution plan with `execution_mode: unattended_chain` and phase checklist.
2. Invoke specialists in handbook order (E0→E6) via runtime subagent projection (e.g. Cursor Task tool — projection only; KO stays vendor-independent as `runtime_subagent_invoke`).
3. Prefer specialist agents over monopolizing all product code in the orchestrator.
4. After each phase: run applicable gates from `ST-DLV-EXECUTION-PHASE-GATES-001`.
5. On gate failure: `STOP → DEBUG → FIX → RE-RUN`. Do not advance red.
6. Record provenance in the lane ledger: agent/skill, phase, evidence path, gate result.
7. Child specialists complete assigned scope, update ledger, return evidence to parent — they **must not** emit interactive “choose next agent” menus that halt the parent mid-phase.
8. At **session end** or hard stop: emit Bangla human checklist (secrets/deploy) per `RU-AI-BOS-HANDOFF-001` (session-end menu still required).

## Always human-gated (even in unattended_chain)

| Condition | Code / action |
|-----------|----------------|
| Blueprint not locked and no founder lock authorization | `BLOCKED_UNLOCKED_BLUEPRINT` — stop |
| Missing secrets / external accounts | `AWAITING_HUMAN_SECRETS` — Bangla intake; stop |
| Production deploy / paid purchases / OAuth account creation | `AWAITING_HUMAN_DEPLOY` — stop |
| Gate failure after retries exhausted | `GATE_FAILURE` — stop for human |

## Anti-patterns

- Unattended auto-invoke without disk-recorded `execution_mode: unattended_chain`
- Unattended coding with unlocked Master Blueprint
- Any agent other than Master Executor starting an unattended specialist chain
- Skipping phase-end enforcers to “keep the cloud run moving”
- Production deploy from unattended mode without explicit human approval
- Child agent pausing the program for interactive next-agent choice mid-phase while mode is active

## Relationship to handoff rule

- Interactive default unchanged (`RU-AI-BOS-HANDOFF-001`).
- This rule is the **only** approved exception allowing mid-phase `runtime_subagent_invoke` by Master Executor.
- Bangla next-step block remains mandatory at material **session end** and on hard stops.

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I22 — initial unattended chain execution rule for Cloud E2E builds. |
