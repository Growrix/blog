---
id: ST-PLT-CAPABILITY-READINESS-001
title: Founder System Capability Readiness Preflight
type: standard
category: platform
domain: ai-bos
version: 1.0.0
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
dependencies:
  - HB-STR-FOUNDER-001
  - WF-STR-FOUNDER-001
  - HB-PLT-SYSBUILD-001
  - WF-PLT-SYSBUILD-001
  - RU-AI-BOS-FOUNDER-001
  - RU-AI-BOS-HANDOFF-001
  - RU-AI-BOS-VAULT-001
  - AR-AI-BOS-004
  - ST-PLT-REWIRE-001
  - TP-STR-CAPABILITY-READINESS-001
related:
  - founder-os
  - readiness
  - preflight
  - system-builder
  - gap-detection
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - standard
  - founder
  - platform
  - readiness
capabilities:
  - CAP-STR-006
  - CAP-STR-007
  - CAP-PLT-001
  - CAP-PLT-003
  - CAP-OPS-005
---

# Founder System Capability Readiness Preflight

## Purpose

Require `AG-STR-FOUNDER-001` to validate that the AI-BOS vault and downstream agents can plan and deliver a new initiative **before** E2E build planning or delivery handoff. Detect gaps early and emit a concrete `@system-builder` change packet instead of assuming readiness.

## Scope

All material founder initiatives that will route to Engineering OS, Marketing OS, SEO OS, delivery lanes (`web/`, `sites/`, `Frontend_Nextjs/`, `blueprints/`), automation planning, or vault/system changes. Does **not** apply to quick Q&A that never hands off to delivery.

## Principles

1. **Detect before delegate** — never hand off to CTO/CMO/delivery while required lanes are `requires_extension` or `missing_knowledge` without an explicit human override.
2. **Evidence over memory** — readiness comes from registries, skills, rules, KOs, and lane-router — not chat recall.
3. **Founder monitors; System Builder mutates** — Founder OS reports gaps; `@system-builder` (AG-GOV-SYSBUILD-001) applies structural updates after human approval.
4. **No invented coverage** — unknown tools, APIs, env vars, agents, or playbooks are `missing_knowledge`.
5. **Disk artifact** — every preflight writes a matrix under project memory using `TP-STR-CAPABILITY-READINESS-001`.

## Standards

### When preflight is mandatory

Run after **Business Architecture** and before **E2E Build Plan** / department handoff when any of:

- New initiative or new project slug
- Scope maps to a delivery lane or department (engineering, marketing, SEO, automation)
- Scope mentions integrations, AI automation, CMS, payments, auth, or new product type
- Returning initiative after vault/agent changes, or after a prior blocked preflight

Skip only for pure advisory questions with no delivery intent.

### Preflight checklist (ordered)

| # | Check | Evidence sources | Pass condition |
|---|-------|------------------|----------------|
| 1 | **Capability map** | `AR-AI-BOS-004`, initiative modules | Each module maps to CAP-* or is `missing_knowledge` |
| 2 | **Project / PRJ binding** | `project-registry/registry.json` | Target PRJ-* exists or rewire path clear (`ST-PLT-REWIRE-001`) |
| 3 | **Lane ownership** | `.cursor/brain/lane-router.yaml` | Path prefixes + primary agents/skills named |
| 4 | **Agent coverage** | `agent-registry/registry.json`, `.cursor/agents/` | Required AG-* registered + vault projection exists |
| 5 | **Skill / instruction depth** | `AI-BOS/.cursor/skills/`, host `.cursor/skills/` | SKILL.md + handbook cover the module; no stub-only owners |
| 6 | **Rules / bindings** | `.cursor/rules/`, `RU-AI-BOS-*` | Domain binding rules present for chosen lane |
| 7 | **Knowledge / KO pack** | `knowledge-registry/`, domain HBs/STs/WFs | Consumes list covers planning + delivery gates |
| 8 | **Integrations / playbooks** | `@integration-platform`, MCP registry | Providers known or listed as `missing_knowledge` |
| 9 | **Env / external inputs** | skill docs, playbooks | Human-only secrets listed; no invented env vars |
| 10 | **Validation gates** | lane-router `phase_end_gate_agent`, QG skills | Gate owner named for each delivery track |
| 11 | **Known planner gaps** | `docs/reference/planner-agent-gap-matrix.md` | Legacy/unenrolled planners not silently assumed |
| 12 | **System Builder packet** | this standard + `HB-PLT-SYSBUILD-001` | If any gap: change class + surfaces listed |

### Classification taxonomy

Every initiative module must land in exactly one bucket:

| Class | Meaning | Delivery handoff |
|-------|---------|------------------|
| `currently_supported` | Lane, agent, skill, KO, rule, and gate exist and are sufficient | Allowed after human plan approval |
| `requires_extension` | Something exists but instructions/templates/rules/validation are incomplete | **Blocked** until `@system-builder` closes gap (or human override recorded) |
| `missing_knowledge` | Unknown tool, API, env, integration, or no owning agent/skill | **Blocked**; acquire knowledge or design new capability |

### System Builder request packet (required fields)

When `requires_extension` or structural `missing_knowledge` appears, Founder OS must emit:

```yaml
system_builder_requests:
  - id: SBR-<slug>-001
    change_class: skill_gap | rule_gap | governance_gap | registry_drift | knowledge_gap | handoff_drift | archetype_gap | validation_gap
    severity: blocker | major | minor
    surface: skill | rule | agent | ko | registry | lane | mcp | command
    title: short name
    why: one sentence impact on this initiative
    proposed_owner: AG-GOV-SYSBUILD-001
    suggested_mode: DESIGN | EXTEND | REPAIR | ALIGN | AUDIT
    likely_paths:
      - AI-BOS/.cursor/skills/...
      - AI-BOS/knowledge/...
    acceptance: how Founder OS will re-check after update
```

Founder OS **must not** create/edit those structural files itself.

### Verdict states

| Verdict | Condition | Next step |
|---------|-----------|-----------|
| `READY` | All modules `currently_supported`; no blocker requests | Continue E2E plan → human gate → handoff |
| `READY_WITH_WARNINGS` | Only `minor` extensions; no blockers | Continue with warnings listed; optional `@system-builder` |
| `BLOCKED_SYSTEM` | Any `blocker`/`major` `requires_extension` or structural gap | Suggest `@system-builder` with packet; pause delivery handoff |
| `BLOCKED_EXTERNAL` | Human-only credentials/accounts/tools | Bangla acquisition protocol; pause |
| `UNSUPPORTED` | Archetype unclear / needs new knowledge before design | Research or human decision; then re-run preflight |

### Output artifact path

```text
.cursor/brain/founder-os-memory/projects/<slug>/exports/capability-readiness.md
```

Optional machine copy (same folder): `capability-readiness.json` matching `TP-STR-CAPABILITY-READINESS-001`.

### Re-run rule

After `@system-builder` completes requested updates, Founder OS **must** re-run this preflight and update the artifact before opening delivery handoff again.

## Best Practices

- Map modules at business-architecture grain (e.g. blog CMS, AI content pipeline, affiliate tracking, auth, SEO) — not one giant blob.
- Prefer EXTEND existing AG-* over proposing duplicate agents (`~/.cursor/docs/agents_cursor.md` anti-duplication).
- Reference `planner-agent-gap-matrix.md` when Stage A E2E planning agents are implied.
- Keep chat summary short; put the full matrix on disk.

## Anti-patterns

- Claiming “we can build it” without a written readiness matrix
- Handing off to `@engineering-cto` while automation/CMS agents are missing
- Founder OS silently editing skills/rules to “fix” gaps
- Treating `missing_knowledge` as supported by inventing playbooks
- Skipping preflight because the user is in a hurry (record override instead)

## References

- WF-STR-FOUNDER-001 — insert step after business architecture
- HB-PLT-SYSBUILD-001 — structural change ownership
- TP-STR-CAPABILITY-READINESS-001 — matrix template
- docs/reference/planner-agent-gap-matrix.md — known planner enrollment gaps

## Related Knowledge Objects

- HB-STR-FOUNDER-001
- RU-AI-BOS-FOUNDER-001
- ST-PLT-REWIRE-001
- WF-PLT-SYSBUILD-001

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I18 — initial Founder system capability readiness preflight. |
