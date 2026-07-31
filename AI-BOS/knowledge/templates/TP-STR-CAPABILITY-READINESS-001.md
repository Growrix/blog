---
id: TP-STR-CAPABILITY-READINESS-001
title: Founder Capability Readiness Matrix Template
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
  - AG-STR-FOUNDER-001
  - AG-GOV-SYSBUILD-001
dependencies:
  - ST-PLT-CAPABILITY-READINESS-001
  - HB-STR-FOUNDER-001
  - RU-AI-BOS-HANDOFF-001
related:
  - founder-os
  - readiness
  - preflight
  - matrix
review_cycle: quarterly
last_review: 2026-07-31
priority: high
tags:
  - ai-bos
  - template
  - founder
  - readiness
capabilities:
  - CAP-STR-006
  - CAP-STR-007
  - CAP-OPS-005
---

# Founder Capability Readiness Matrix Template

## Purpose

Canonical on-disk shape for Founder OS capability readiness preflight results (`ST-PLT-CAPABILITY-READINESS-001`).

## Scope

Copy into:

```text
.cursor/brain/founder-os-memory/projects/<slug>/exports/capability-readiness.md
```

Optional JSON sibling: `capability-readiness.json` using the Machine shape below.

## Principles

1. One initiative slug per matrix file.
2. Every module classified exactly once.
3. Blockers always produce `system_builder_requests` or external-input checklist.

## Standards

### Markdown skeleton (copy)

```markdown
# Capability Readiness — <initiative title>

- **Slug:** `<slug>`
- **Date:** YYYY-MM-DD
- **Agent:** AG-STR-FOUNDER-001
- **Verdict:** READY | READY_WITH_WARNINGS | BLOCKED_SYSTEM | BLOCKED_EXTERNAL | UNSUPPORTED
- **Standard:** ST-PLT-CAPABILITY-READINESS-001

## Initiative summary

- Goal:
- Revenue angle:
- Primary tracks: (web / sites / Frontend_Nextjs / blueprints / marketing / automation)
- Target PRJ-* (if known):

## Module matrix

| Module | CAP-* | Owner AG-* / skill | Class | Evidence | Notes |
|--------|-------|--------------------|-------|----------|-------|
| e.g. Blog CMS | CAP-DLV-002 | AG-DLV-HTML-LEAD-001 / html-website-builder | currently_supported | lane-router html_templates | |
| e.g. AI automation | CAP-PLT-004 | AG-PLT-AUTOMATION-001 | requires_extension | HB-PLT-AUTOMATION-001 thin on X | |

### currently_supported

- …

### requires_extension

- …

### missing_knowledge

- …

## Checklist results

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1 | Capability map | pass/fail | |
| 2 | Project / PRJ binding | pass/fail | |
| 3 | Lane ownership | pass/fail | |
| 4 | Agent coverage | pass/fail | |
| 5 | Skill / instruction depth | pass/fail | |
| 6 | Rules / bindings | pass/fail | |
| 7 | Knowledge / KO pack | pass/fail | |
| 8 | Integrations / playbooks | pass/fail | |
| 9 | Env / external inputs | pass/fail | |
| 10 | Validation gates | pass/fail | |
| 11 | Known planner gaps | pass/fail | |
| 12 | System Builder packet | pass/fail/n/a | |

## system_builder_requests

| id | change_class | severity | surface | title | suggested_mode | likely_paths | acceptance |
|----|--------------|----------|---------|-------|----------------|--------------|------------|
| SBR-<slug>-001 | skill_gap | blocker | skill | … | EXTEND | … | Re-run preflight |

## External inputs (human-only)

| Item | Secret? | Why | Where to get | Status |
|------|---------|-----|--------------|--------|
| | | | | needed / received |

## Delivery handoff eligibility

- **Allowed now?** yes / no
- **If no:** pause department/delivery handoff; suggest `@system-builder` first
- **If yes:** next agents (optional menu): …

## Re-run log

| Date | Trigger | Verdict | Notes |
|------|---------|---------|-------|
| | initial | | |
```

### Machine shape (optional JSON)

```json
{
  "schema": "TP-STR-CAPABILITY-READINESS-001",
  "slug": "example-blog-ai",
  "date": "2026-07-31",
  "verdict": "BLOCKED_SYSTEM",
  "currently_supported": ["html_blog_shell"],
  "requires_extension": ["ai_content_pipeline"],
  "missing_knowledge": ["affiliate_network_api"],
  "system_builder_requests": [
    {
      "id": "SBR-example-blog-ai-001",
      "change_class": "skill_gap",
      "severity": "blocker",
      "surface": "skill",
      "title": "Extend founder-automation for AI content pipeline",
      "suggested_mode": "EXTEND",
      "likely_paths": [
        "AI-BOS/.cursor/skills/founder-automation/",
        "AI-BOS/knowledge/handbooks/HB-PLT-AUTOMATION-001-founder-automation.md"
      ],
      "acceptance": "Module ai_content_pipeline moves to currently_supported"
    }
  ],
  "handoff_allowed": false
}
```

## Best Practices

- Keep module names stable across re-runs so diffs are readable.
- Link evidence to concrete paths (registry IDs, skill files, rules).
- For Bangla user summary, list only blocker titles + recommended `@system-builder`; full matrix stays on disk.

## Anti-patterns

- Empty `system_builder_requests` while verdict is `BLOCKED_SYSTEM`
- Classifying a module supported without naming owner AG-* and skill
- Omitting planner-gap check when Stage A E2E planning is in scope

## Related Knowledge Objects

- ST-PLT-CAPABILITY-READINESS-001
- WF-STR-FOUNDER-001
- HB-PLT-SYSBUILD-001

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I18 — initial readiness matrix template. |
