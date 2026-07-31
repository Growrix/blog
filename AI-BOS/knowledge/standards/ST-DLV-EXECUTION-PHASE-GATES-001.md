---
id: ST-DLV-EXECUTION-PHASE-GATES-001
title: Execution Phase Gate Checklist Standard
type: standard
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
  - AG-ENG-CTO-001
  - AG-DLV-QA-001
  - AG-DLV-QA-BE-001
dependencies:
  - HB-DLV-MASTER-EXECUTOR-001
  - WF-DLV-MASTER-EXECUTOR-001
  - WF-ENG-PROGRAM-001
  - RU-AI-BOS-HANDOFF-001
related:
  - phase-gates
  - zero-gate
  - release
review_cycle: quarterly
last_review: 2026-07-31
priority: critical
tags:
  - ai-bos
  - standard
  - gates
  - execution
capabilities:
  - CAP-DLV-001
  - CAP-DLV-004
  - CAP-OPS-005
---

# Execution Phase Gate Checklist Standard

## Purpose

Provide the mandatory phase-gate checklist for `@master-executor` so frontend, backend, devops, SEO, analytics, and release checks are enforced before production-ready declaration.

## Entry gates (must be true)

- [ ] Master Blueprint status = **locked**
- [ ] Capability readiness allows delivery
- [ ] Delivery track(s) selected from blueprint (not invented)
- [ ] Execution plan written under project engineering memory or lane ledger

## Per-phase gates

### E0 Program

- [ ] Engineering program brief on disk (when software in scope)
- [ ] Primary delivery lead assigned per track

### E1 Contracts / content model

- [ ] API/schema contracts exist before cross-layer coding (when APIs in scope)
- [ ] Content / CMS model documented when content platform in scope

### E2 Frontend

- [ ] Mid-phase: scoped lint/typecheck only
- [ ] Phase-end: `@frontend-quality-enforcer` or lane verify command
- [ ] Accessibility + responsive smoke for touched surfaces

### E3 Backend / API / integrations

- [ ] Auth-protected routes registered in middleware/proxy when applicable
- [ ] Phase-end: `@backend-quality-enforcer` when backend surfaces changed
- [ ] Integration secrets requested via Bangla human checklist (not stored in memory)

### E4 SEO / analytics

- [ ] Metadata / structured data plan implemented for public pages in scope
- [ ] Analytics / attribution hooks match Master Blueprint (no invented trackers)

### E5 DevOps / CI

- [ ] Env matrix documented
- [ ] CI parity command identified for the lane (`ci:check` for `web/`, build for Next, HTML QA for `sites/`)
- [ ] Rollback / preview notes recorded when deployable

### E6 Release package

- [ ] All applicable phase-end enforcers green
- [ ] Zero unresolved diagnostics on touched files
- [ ] Production deploy explicitly approved by human (or deferred with `AWAITING_HUMAN_DEPLOY`)

## Failure protocol

`STOP → DEBUG → FIX → RE-RUN` the failed gate. Do not advance phases with red gates.

## Completion definition

Production-ready means: locked blueprint implemented for in-scope phases, all applicable gates green, and human deploy checklist presented. It does **not** mean silent production deploy.

## Change History

| Version | Date | Change |
|---------|------|--------|
| 1.0.0 | 2026-07-31 | I20 — initial execution phase gate standard. |
