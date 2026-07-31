# Capability Readiness - AI Content and Affiliate Platform

- **Slug:** `ai-content-affiliate-platform`
- **Date:** 2026-07-31
- **Agent:** AG-STR-FOUNDER-001 (re-run after I20)
- **Verdict:** READY_WITH_WARNINGS
- **Standard:** ST-PLT-CAPABILITY-READINESS-001
- **Business SSOT:** `.cursor/brain/founder-os-memory/projects/ai-content-affiliate-platform/exports/business-source-of-truth.md`

## Initiative Summary

- **Goal:** Build an AI-powered content and affiliate platform that can generate affiliate revenue quickly after launch while compounding into a larger media, newsletter, community, premium, and SaaS ecosystem.
- **Revenue angle:** Affiliate-first launch using high-intent reviews, comparisons, alternatives, best lists, tutorials, category hubs, newsletter capture, sponsorship later, and SaaS only after validated audience pain.
- **Primary tracks:** founder_os, blueprints, engineering_os, marketing_os, seo_os, automation, web_saas, integrations.
- **Target PRJ-*:** PRJ-STR-FOUNDEROS-001, PRJ-BP-WEB-001, PRJ-ENG-SAASOS-001, PRJ-GRO-MKOS-001, PRJ-SAAS-GROWRIXOS-001.
- **Canonical execution root:** `F:/PROJECTS/blog/web/` (`web_saas`, registered 2026-07-31).

## Module Matrix

| Module | CAP-* | Owner AG-* / skill | Class | Evidence | Notes |
|--------|-------|--------------------|-------|----------|-------|
| Business source of truth | CAP-STR-006 / CAP-STR-007 | AG-STR-FOUNDER-001 / founder-os | currently_supported | Existing B-SSOT export | Locked by founder on 2026-07-31; ready for Master Planner. |
| Founder memory and initiative context | CAP-KNW-007 | AG-STR-FOUNDER-001 / founder-os | currently_supported | active-project.json + project memory | Active project is already `ai-content-affiliate-platform`. |
| Market and feasibility research | CAP-STR-001 | AG-STR-RESEARCH-001 / founder-research | currently_supported | Founder OS power pack + web research path | Public research can support niche validation. |
| Website/product experience blueprint | CAP-STR-004 | AG-BP-DIR-001 / website-blueprint-factory | currently_supported | PRJ-BP-WEB-001 + blueprint lane | Strong for website strategy and frontend blueprint. |
| Engineering architecture | CAP-ENG-001 | AG-ENG-CTO-001 / engineering-cto | currently_supported | PRJ-ENG-SAASOS-001 | Strong for technical architecture after B-SSOT approval. |
| SaaS implementation planning | CAP-DLV-001 | AG-DLV-SAAS-001 / senior-saas-developer | currently_supported | web_saas lane + PRJ-SAAS-GROWRIXOS-001 + `F:/PROJECTS/blog/web/` | Root registered; implementation must still wait for locked Master Blueprint. |
| Marketing strategy | CAP-GRO-002 / CAP-GRO-004 | AG-GRO-CMO-001 / marketing-cmo | currently_supported | PRJ-GRO-MKOS-001 | Covers multi-channel strategy, campaign planning, email, CRO, analytics. |
| SEO and GEO strategy | CAP-GRO-003 / CAP-GRO-016 | AG-GRO-SEO-LEAD-001 / seo-lead | currently_supported | seo_os lane + SEO OS KOs | Covers technical SEO, content clusters, GEO, automation, algorithm watch. |
| Frontend preview / HTML prototype | CAP-DLV-002 | AG-DLV-HTML-LEAD-001 / html-website-builder | currently_supported | html_templates lane | Useful for design preview, not the final business architecture. |
| Next.js production delivery | CAP-DLV-002 / CAP-DLV-004 | AG-DLV-NEXT-LEAD-001 / nextjs-site-migrator | currently_supported | nextjs_migrations lane | Migration path exists after HTML approval; full SaaS app likely belongs to web_saas. |
| AI automation planning | CAP-PLT-004 | AG-PLT-AUTOMATION-001 / founder-automation | currently_supported | `founder-automation` extended in I19 | Supports n8n/LangGraph-style planning and explicit human gates. |
| Content operations pipeline | CAP-GRO-008 / CAP-PLT-004 | Marketing CMO + founder-automation | currently_supported | `HB-GRO-CONTENT-AFFILIATE-OPS-001` + `WF-GRO-CONTENT-AFFILIATE-OPS-001` | Covers research, brief, draft, fact check, editorial review, SEO/GEO, affiliate review, publish package, analytics, refresh. |
| Affiliate monetization operations | CAP-GRO-004 / CAP-OPS-004 | Marketing CMO + mkt-analytics + founder-automation | currently_supported | `HB-GRO-CONTENT-AFFILIATE-OPS-001` | Covers disclosure, link governance, program terms review, attribution, and human approvals. |
| CMS / publishing integration | CAP-DLV-005 / CAP-PLT-005 | engineering-cto + integration-platform | currently_supported | Engineering OS + integration-platform + compiler inputs | Planning support exists; final CMS choice remains a founder/CTO decision before implementation. |
| Analytics and revenue attribution | CAP-GRO-014 / CAP-OPS-004 | mkt-analytics + engineering-cto | currently_supported | Content affiliate ops handbook + Marketing Analytics OS | Defines revenue/page/cluster/email attribution requirements for downstream planning. |
| Master Blueprint Compiler | CAP-ORG-003 / CAP-PLT-004 | AG-STR-MASTER-PLANNER-001 / `WF-STR-MASTER-BLUEPRINT-COMPILER-001` | currently_supported | I19 compiler + I20 Master Planner ownership | Compiler runs under Master Planner orchestration. |
| Master planning orchestration | CAP-STR-007 / CAP-ORG-003 | AG-STR-MASTER-PLANNER-001 / master-planner | currently_supported | I20 agent + HB/WF KOs + lane-router intents | One-command planning coordinator; does not replace specialists. |
| Master execution orchestration | CAP-DLV-001 / CAP-DLV-004 | AG-DLV-MASTER-EXECUTOR-001 / master-executor | currently_supported | I20 agent + HB/WF + `ST-DLV-EXECUTION-PHASE-GATES-001` | One-command execution coordinator after Master Blueprint lock. |
| External accounts and credentials | CAP-OPS-005 | Human founder | missing_knowledge | Human-only action rules | Brand/domain, affiliate programs, analytics, newsletter, CMS, and search accounts are not yet supplied; this blocks launch, not system planning. |

## currently_supported

- Founder OS can own intake and Business SSOT creation.
- Business SSOT exists and is founder-approved/locked.
- Blueprint Factory can plan the website/product experience layer.
- Engineering OS can plan architecture after the business SSOT is approved.
- Marketing OS can plan content, positioning, email, CRO, analytics, and launch strategy.
- SEO OS can plan technical SEO, content clusters, AI-search/GEO, and ongoing SEO monitoring.
- SaaS, HTML, and Next.js delivery lanes exist with phase gates.
- Master Blueprint Compiler workflow can synthesize specialist SSOTs into one validated plan.
- Master Planner (`@master-planner`) coordinates specialist planning and compilation.
- Master Executor (`@master-executor`) coordinates gated execution after blueprint lock.
- AI content and affiliate operations now have handbook/workflow coverage.
- Founder Automation now supports n8n/LangGraph-style content workflow plans with human gates.

## requires_extension

- None after I20 for the current planning and execution-orchestration scope.

## missing_knowledge

- Final public brand name and domain.
- Final CMS/publishing direction: WordPress, Sanity, custom Next.js CMS, or hybrid.
- Initial affiliate programs/networks and their terms.
- Newsletter provider choice.
- Analytics stack and account availability.
- Search Console / GA4 / Bing Webmaster / affiliate dashboard access.

## Checklist Results

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1 | Capability map | pass | Major business, growth, engineering, blueprint, SEO, and delivery modules map to CAP-* areas. |
| 2 | Project / PRJ binding | pass | Founder, Blueprint, Marketing, SEO, Engineering, SaaS, HTML, and Next.js PRJ entries exist. |
| 3 | Lane ownership | pass | lane-router.yaml names all major lanes. |
| 4 | Agent coverage | pass | Specialist agents plus thin `@master-planner` / `@master-executor` orchestrators exist. |
| 5 | Skill / instruction depth | pass | `master-planner`, `master-executor`, and `founder-automation` cover orchestration + content workflows. |
| 6 | Rules / bindings | pass | Founder, Marketing, SEO, Engineering, SaaS, HTML, Next.js, and readiness bindings exist. |
| 7 | Knowledge / KO pack | pass | Content-affiliate ops + Master Planner/Executor + compiler/validation/gate KOs exist. |
| 8 | Integrations / playbooks | warning | Planning support exists; final CMS/newsletter/analytics/affiliate providers remain human/project decisions. |
| 9 | Env / external inputs | warning | Human must later supply accounts, domain, CMS/newsletter/analytics/affiliate choices. |
| 10 | Validation gates | pass | Planning validation + execution phase-gate standard both registered. |
| 11 | Known planner gaps | pass | Legacy E2E planner agents remain unenrolled; Master Planner + compiler cover synthesis without duplicates. |
| 12 | System Builder packet | n/a | No remaining system-builder requests after I20. |

## system_builder_requests

None.

## External Inputs (Human-Only)

| Item | Secret? | Why | Where to get | Status |
|------|---------|-----|--------------|--------|
| Final brand name | No | Required before public design, domain, and copy lock | Founder decision | needed |
| Domain name | No | Required before launch, Search Console, email, and tracking | Domain registrar | needed |
| Affiliate networks/programs | Mixed | Needed for monetization model and tracking constraints | Amazon, Impact, CJ, PartnerStack, ShareASale, direct SaaS partner pages | needed |
| CMS direction | No | Determines content model and integration path | Founder decision after CTO/SEO input | needed |
| Newsletter provider | Mixed | Needed for owned audience capture and automation | ConvertKit, Brevo, Beehiiv, etc. | needed |
| Analytics accounts | Mixed | Needed for KPI dashboards and revenue attribution | GA4, Search Console, Bing Webmaster, affiliate dashboards | needed |
| AI/search/research tools | Mixed | Needed for automation feasibility | OpenAI/Claude/Gemini, Tavily/SerpAPI/Firecrawl, SEO tools | needed |

## Delivery Handoff Eligibility

- **Planning handoff allowed now?** Yes, with warnings.
- **Delivery implementation allowed now?** No.
- **Reason:** System readiness is sufficient for Master Planner orchestration and the B-SSOT is now locked. Delivery implementation remains blocked until the Master Blueprint is compiled, validated, and founder-locked.
- **Recommended next owner:** `@master-planner`.
- **Then:** `@master-planner` coordinates Blueprint Director, Engineering CTO, Marketing CMO, SEO Lead, Founder Automation, compiler, and validation; after Master Blueprint lock, `@master-executor`.

## Recommended Planning Sequence After Readiness Is Resolved

1. Run `@master-planner` once:
   - Collects Product/UX, Technical, Growth, SEO/GEO, and Automation SSOTs
   - Compiles Master Blueprint
   - Validates with `ST-STR-MASTER-PLANNING-VALIDATION-001`
2. Human reviews and locks the Master Blueprint.
3. Run `@master-executor` for gated FE/BE/DevOps/QA delivery to production-ready (human still approves deploy).

## Re-run Log

| Date | Trigger | Verdict | Notes |
|------|---------|---------|-------|
| 2026-07-31 | Initial Founder OS preflight after B-SSOT context review | BLOCKED_SYSTEM | System can plan specialist lanes, but compiler/content-ops/affiliate-ops readiness is incomplete. |
| 2026-07-31 | Re-run after I19 system updates | READY_WITH_WARNINGS | I19 closed system gaps. Remaining warnings are founder approval and external launch/provider decisions. |
| 2026-07-31 | Re-run after I20 Master Planner / Executor | READY_WITH_WARNINGS | Planning and execution orchestration now currently_supported. Still blocked on B-SSOT lock + external provider decisions before implementation. |
| 2026-07-31 | Founder locked B-SSOT | READY_WITH_WARNINGS | B-SSOT lock blocker removed. Planning can proceed to `@master-planner`; implementation still waits for locked Master Blueprint and external provider decisions. |
| 2026-07-31 | Registered canonical SaaS root | READY_WITH_WARNINGS | `F:/PROJECTS/blog/web/` bound as the main workspace for `@master-planner`, `@master-executor`, and SaaS delivery agents. |
