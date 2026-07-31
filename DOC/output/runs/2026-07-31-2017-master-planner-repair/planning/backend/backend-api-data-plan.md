# Detailed Backend / API / Data Plan

Owner: `AG-DLV-BE-001` / `@senior-backend-devops-developer`  
Support: `@api-contract-architect`  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Code root after lock: `F:/PROJECTS/blog/web/`

## Stack Decisions

| Layer | Choice | Role |
|-------|--------|------|
| App | Next.js App Router in `web/` | Public site + API routes |
| CMS | Sanity | Editorial content system of record |
| Database | Supabase Postgres | App/ops data, events, affiliate links |
| Auth | Clerk | Protected admin/app APIs only at launch |
| Transactional email | SendGrid | System/transactional messages |
| Newsletter | Beehiiv | Owned audience growth |
| Ops chat | Lark | Human alerts / approval notifications |

## Content Model (Sanity)

Document types:

- `homePage`, `category`, `persona`, `useCase`
- `tool`, `review`, `comparison`, `alternativeSet`, `bestList`, `tutorial`
- `methodologyPage`, `disclosurePage`, `editorialPolicy`, `sponsorshipPolicy`, `correctionsPage`
- `newsletterOffer`, `author`, `faqItem`

Required fields on buyer-intent docs:

- `audienceFor` / `audienceNotFor`
- `evidenceBasis` enum: `hands_on` | `research_based` | `vendor_provided` | `needs_update`
- `evidenceRefs` (optional asset/note refs)
- `lastReviewedAt`, `nextReviewAt`
- `pricingSummary`, `limitations`, `alternatives[]`
- `affiliateEligible` boolean
- `disclosureRequired` boolean
- `seo` object (title, description, canonical, og)
- `faq[]` where useful

Editorial ranking metadata must be independent from commission/sponsor fields.

## Database Domains (Supabase)

Launch tables:

- `affiliate_programs`
- `affiliate_links`
- `outbound_click_events`
- `newsletter_leads` (minimal mirror / sync status; Beehiiv remains audience SoR)
- `content_freshness`
- `sponsor_placements` (for labeled future use; empty at launch OK)
- `audit_logs`
- `integration_sync_jobs`

Suggested key columns for `outbound_click_events`:

- `id`, `created_at`, `affiliate_link_id`, `content_id`, `tool_id`, `page_type`, `placement_id`, `utm_*`, `referrer`, `anonymous_session_id`, `destination_url`

RLS:

- Public write only through server routes with validation/rate limits.
- No broad anon write policies for revenue/event tables.
- Service role used only on server.

## Auth Model

Launch:

- Public pages: no Clerk requirement.
- Protected API prefixes for admin/ops endpoints via Clerk + `proxy.ts` `protectedPrefixes`.
- Sanity Studio roles for editors/publishers.
- Reader accounts: deferred.

Future membership:

- Clerk user mirror into Supabase only when membership is approved.

## API Contracts (launch)

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| GET | `/api/v1/health` | public | Health |
| POST | `/api/v1/newsletter/subscribe` | public + rate limit | Beehiiv subscribe + optional SendGrid confirm |
| GET | `/api/v1/affiliate/r/:linkKey` | public + rate limit | Resolve affiliate link, log click, redirect |
| POST | `/api/v1/analytics/events` | public limited | First-party conversion events |
| POST | `/api/v1/cms/webhook` | signed Sanity webhook | Revalidate / sync freshness |
| GET | `/api/v1/admin/freshness` | Clerk | Ops freshness queue |
| GET | `/api/v1/admin/affiliate/links` | Clerk | Link health inventory |

Contract rules:

- JSON error envelope consistently.
- Idempotency key for newsletter subscribe where practical.
- No secrets in client bundles.
- Affiliate redirect never trusts client-supplied destination blindly; resolve from DB/CMS allowlist.

## Integration Boundaries

- Sanity = content SoR.
- Supabase = ops/events/affiliate SoR.
- Beehiiv = newsletter audience SoR.
- SendGrid = transactional email only.
- GA4 = marketing analytics; Supabase stores first-party attribution events.
- Lark = human notification channel (webhook/bot later); not a data SoR.
- Clerk = identity for protected app surfaces only at launch.

## Affiliate Tracking

1. Editor attaches approved `affiliate_links` to content CTAs.
2. Public CTA uses first-party `/api/v1/affiliate/r/:linkKey`.
3. Server validates link active + program approved.
4. Event written to Supabase.
5. 302 redirect to destination with preserved approved params.
6. Weekly human revenue import until partner APIs exist.

## Analytics Events

Persist/send:

- `affiliate_click`
- `newsletter_signup`
- `lead_magnet_download`
- `tool_profile_view`
- `comparison_cta_click`
- `sponsor_click` (future-ready)

## Security Notes (backend-owned)

- Validate webhook signatures.
- Rate-limit public write/redirect endpoints.
- Sanitize redirect destinations.
- Minimize PII; newsletter email handled primarily by Beehiiv.
- Audit log changes to affiliate links and sponsor labels.

## Launch Non-Goals

- Payments / Stripe.
- Full membership entitlements.
- Community APIs.
- Vendor submission APIs.
- Custom CMS CRUD replacing Sanity.
