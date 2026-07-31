# Automation / Agentic Workflow SSOT

Owner: `AG-PLT-AUTOMATION-001` / `@founder-automation`  
Project: `ai-content-affiliate-platform`  
Status: ready_for_compiler  
Source: Automation specialist pass `72d27ad8-1b0c-42ae-9398-5b8959d66d7d`

## Control Statement

Automation may research, draft, classify, package, monitor, and recommend. Humans approve publishing, affiliate terms, sponsored placements, legal claims, provider choices, paid tools, and major content updates.

This SSOT does not implement workflows, create accounts, choose paid tools, store secrets, publish content, or approve affiliate/legal decisions.

## Workflow Principles

- Trust before commission.
- AI accelerates content operations but does not replace editorial judgment.
- No live publishing without human approval.
- No buyer-intent recommendation ships without evidence, disclosure, and negative-fit guidance.
- No “tested,” “hands-on,” or “best” claim without evidence.
- Affiliate link governance is separate from editorial scoring.
- Sponsored placements are labeled and cannot buy rankings.
- Every workflow stage needs inputs, outputs, owner, status, and failure path.
- Secrets/credentials stay outside planning artifacts.
- Revenue attribution tracked by page, cluster, CTA, channel, and program where possible.
- Freshness is a core operating rule.

## Content Operation Workflow Map

Canonical workflow:

1. Opportunity scan.
2. Intent classification.
3. Monetization fit review.
4. Evidence planning.
5. Content brief.
6. Draft generation.
7. Fact and claim check.
8. Editorial review.
9. SEO/GEO pass.
10. Affiliate review.
11. Publish package.
12. Distribution queue.
13. Analytics refresh.
14. Refresh decision.

Canonical statuses:

- `idea`
- `brief_ready`
- `draft_ready`
- `fact_check_needed`
- `editorial_review`
- `seo_review`
- `affiliate_review`
- `publish_ready`
- `published`
- `refresh_needed`
- `retired`

## Tool-Agnostic Node Plan

Workflow A - Opportunity Intake and Scoring:

- Scheduled/manual trigger.
- Collect topic/keyword/SERP/competitor/audience/affiliate signals.
- Normalize and dedupe opportunities.
- Classify intent.
- Score monetization.
- Score priority.
- Human review queue for first batches.

Workflow B - Brief and Draft:

- Approved opportunity trigger.
- Evidence planner.
- Brief generator.
- Brief quality check.
- Draft generator.
- Claim checker.
- Human fact approval.

Workflow C - Editorial, SEO, Affiliate, Publish:

- Editorial reviewer.
- Disclosure checker.
- SEO/GEO optimizer.
- Internal link planner.
- Affiliate placement planner.
- Publish package builder.
- Human publish approval.
- CMS handoff.

Workflow D - Distribution:

- Published content trigger.
- Newsletter snippet generator.
- Social snippet generator.
- Vendor-safe share note.
- Human send approval.
- Distribution log writer.

Workflow E - Analytics and Refresh:

- Scheduled analytics trigger.
- Metric collector.
- Metric normalizer.
- Performance classifier.
- Refresh recommender.
- Human refresh approval.
- Update task generator.

## Human Approval Gates

Required human gates:

- Final brand/domain.
- CMS direction.
- Affiliate accounts/program terms.
- Affiliate link usage policy.
- Sponsored placement.
- Review methodology.
- Buyer-intent claims.
- “Hands-on tested” wording.
- Publish approval.
- Newsletter/social live send.
- Paid tools/subscriptions.
- Major refresh/prune/redirect.
- Legal/compliance posture.

## Data Inputs / Outputs

Required input objects:

- Content opportunity.
- Content asset.
- Evidence checklist.
- Affiliate program record.
- Affiliate link record.
- Publish package.
- Analytics record.

Required output queues:

- Opportunity backlog.
- Brief queue.
- Draft queue.
- Fact-check queue.
- Editorial review queue.
- SEO/GEO queue.
- Affiliate review queue.
- Publish-ready queue.
- Distribution queue.
- Analytics report queue.
- Refresh queue.

## Affiliate / Link Governance Automation

Rules:

- Every monetized page requires visible disclosure.
- Editorial rankings cannot be sold.
- Paid placements are labeled separately.
- Program terms must be reviewed before brand/claim/incentive usage.
- Link placement must serve user decision quality.
- Every recommendation needs negative-fit guidance.
- Unknown terms block monetized publishing or mark page non-affiliate.

Failure states:

- `AFFILIATE_TERMS_UNKNOWN`
- `DISCLOSURE_MISSING`
- `SPONSORSHIP_LABEL_MISSING`
- `RANKING_INTEGRITY_RISK`
- `DESTINATION_UNAVAILABLE`
- `OFFER_CHANGED`
- `EVIDENCE_GAP`
- `REGULATED_CLAIM_RISK`

## Analytics / Refresh Loop

Refresh triggers:

- Freshness age exceeded.
- Ranking drop.
- Low SERP CTR.
- Low affiliate clicks.
- High clicks/low revenue.
- Tool pricing/features change.
- New competitor appears.
- Newsletter click spike.
- Broken affiliate link.
- Disclosure issue.

Refresh decisions:

- `keep`
- `minor_update`
- `major_update`
- `expand_cluster`
- `merge`
- `prune`
- `redirect`
- `republish`
- `convert_to_non_affiliate`
- `needs_human_review`

## Failure Recovery and Monitoring

Monitor workflow runs, stuck review queues, affiliate links, analytics imports, CMS handoff, disclosure compliance, editorial claims, and distribution.

Recovery rules:

- Failed automation routes to review queue.
- Publishing stops on missing disclosure, missing evidence, unknown terms, or missing approval.
- Analytics failures mark reports incomplete.
- CMS failures preserve publish package and create manual task.
- Broken links are paused/replaced/removed after review.
- Stale buyer-intent content enters refresh queue.

## External Tools / Accounts Needed

Human/provider decisions needed:

- Final brand/domain.
- CMS/publishing system.
- Newsletter provider.
- Analytics platform.
- Search webmaster tools.
- Affiliate networks/direct programs.
- Link tracking.
- SEO/research tools.
- AI/research model access.
- Monitoring/alerting channel.
- Legal/compliance review path.

No API keys, webhook secrets, credentials, or paid purchases belong in planning docs.

## Risks / Open Questions

- Thin AI content perception.
- Affiliate bias.
- Search dependency.
- Outdated pricing/features.
- Unknown affiliate terms.
- Fake hands-on claims.
- Analytics gaps.
- CMS uncertainty.
- Provider lock-in.
- Premature automation scale.
- Legal/disclosure non-compliance.

## Master Blueprint Handoff

The Master Blueprint must preserve the plan-only automation boundary, keep CMS/newsletter/analytics/affiliate tools as external decisions until approved, include human approval gates, include workflow states in product/CMS planning, include attribution requirements, and route provider/API details to integration planning only after provider choices are approved.
