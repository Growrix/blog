---
document_id: EXP-AI-CONTENT-AFFILIATE-001
title: Execution Plan - AI Content and Affiliate Platform
project_slug: ai-content-affiliate-platform
created: 2026-07-31
updated: 2026-07-31
agent: AG-DLV-MASTER-EXECUTOR-001
execution_mode: unattended_chain
master_blueprint: locked
approved_by: human: founder
canonical_build_root: web/
status: e6_complete_awaiting_human_deploy
---

# Execution Plan — AI Content and Affiliate Platform

## Control

- Master Blueprint: `LOCKED` (`approved_by: human: founder`)
- `execution_mode: unattended_chain` (authorized by founder cloud mission; recorded on disk)
- Code root: `web/` only
- Production deploy: **blocked** until human approval (`AWAITING_HUMAN_DEPLOY`)
- Secrets: scaffold adapters + `.env.example` only; no invented keys

## Phase checklist

| Phase | Name | Owner | Status | Gate |
|-------|------|-------|--------|------|
| E0 | Engineering program brief | `@engineering-cto` | complete | Brief on disk |
| E1 | Schemas / contracts / CMS model | `@api-contract-architect` + BE | complete | Contracts + Sanity schemas + Supabase SQL |
| E2 | Frontend / public surfaces | `@senior-frontend-specialist` | complete | Templates + DS + a11y smoke |
| E3 | Backend / CMS / newsletter / affiliate | `@senior-backend-devops-developer` | complete | APIs + proxy protectedPrefixes + stubs |
| E4 | SEO / analytics | `@seo-lead` + FE | complete | Metadata + events hooks |
| E5 | DevOps / env / CI / monitoring | `@devops-release-engineer` | complete | env matrix + health/ci scripts |
| E6 | Release package | `@master-executor` + enforcers | complete | `npm run health:check` green; deploy deferred (`AWAITING_HUMAN_DEPLOY`) |

## Stack (locked — do not reopen)

Sanity · Supabase · Clerk · SendGrid · Beehiiv · GA4 + first-party events · Vercel · Sentry · Lark later

## Non-goals

Reader accounts · premium community · vendor dashboard · sold rankings · custom CMS · autonomous AI publish · production deploy

## Failure protocol

STOP → DEBUG → FIX → RE-RUN failed gate. Do not advance red.

## Human hard stops

- Provider account secrets paste
- Affiliate terms review before monetized publish
- Final brand/domain
- Production deploy approval
