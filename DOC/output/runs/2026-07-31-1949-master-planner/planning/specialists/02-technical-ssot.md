# Technical SSOT

Owner: `AG-ENG-CTO-001` / `@engineering-cto`  
Project: `ai-content-affiliate-platform`  
Status: ready_for_compiler  
Source: Technical specialist pass `49a2294c-8e8c-40cb-b25a-4b8673d94823`

## Control Statement

The technical plan supports a content/affiliate media launch first, not a SaaS-first product. It must optimize for publishing velocity, trust surfaces, affiliate disclosure, newsletter capture, SEO, analytics, and future expansion without overbuilding speculative SaaS features.

Implementation is not authorized until Master Blueprint lock.

## Implementation Track and Root

- Track: `web_saas`
- Canonical future code root: `F:/PROJECTS/blog/web/`
- Planning files must remain outside `web/`
- `sites/` may be used later only for preview experiments if Founder OS records a new binding

## Architecture Principles

- Content first, SaaS later.
- Trust is a system requirement: disclosure, sponsor labels, evidence, update history, and negative-fit guidance belong in the model.
- Contract-first delivery: schemas, event names, API routes, and attribution fields before cross-layer coding.
- Progressive capability staging: directory, membership, premium, community, vendor intelligence, and SaaS are later contexts.
- CMS portability via repository/service layer.
- Analytics by design.
- Editorial ranking must be independent of sponsorship/commission metadata.
- Human gates for deploy, secrets, OAuth, paid tools, affiliate account setup, and legal approvals.
- Static or cache-friendly content pages with strong metadata and Core Web Vitals discipline.

## Bounded Contexts

Launch contexts:

- Editorial Publishing
- Tool Catalog
- Affiliate Monetization
- Newsletter / Audience Capture
- Analytics / Attribution
- SEO / Structured Data
- Admin / Editorial Operations

Growth contexts:

- Directory / Discovery
- Premium Intelligence
- Community

Future contexts:

- Membership / Identity
- Vendor Intelligence
- SaaS Products

## CMS / Content Model Recommendation

Use a staged headless-CMS-compatible architecture. Define structured content schemas and a content repository abstraction in `web/`, but choose the provider before implementation.

Options:

- Git/MDX: good for developer-led proof, weaker editorial UX.
- Headless CMS: recommended if frequent publishing and non-developer editing matter.
- Custom database CMS: defer; too expensive for launch.
- Headless WordPress: viable if classic editorial workflow matters most.

Recommendation: avoid custom CMS at launch; structure content/tool/disclosure/affiliate data cleanly and keep authoring infrastructure lean.

## Data Domains

Launch:

- `ContentEntry`
- `Tool`
- `Category`
- `Persona`
- `UseCase`
- `ReviewMethodology`
- `Disclosure`
- `AffiliateProgram`
- `AffiliateLink`
- `OutboundClickEvent`
- `NewsletterLead`
- `AttributionSource`
- `ContentFreshness`
- `SponsorPlacement`
- `AuditLog`

Future:

- `UserAccount`
- `SavedTool`
- `SavedStack`
- `PremiumEntitlement`
- `CommunityPost`
- `VendorSubmission`
- `BenchmarkDataset`
- `PriceChangeAlert`
- `SaaSWorkflowProject`

## API / Integration Surface

Launch API surface should remain small:

- Cached/static public content read layer.
- Newsletter capture endpoint.
- Affiliate outbound redirect/click endpoint.
- Optional search endpoint only if directory/search is in launch scope.
- CMS preview/webhook endpoints.
- Analytics event ingestion for conversion-critical events.

Integration candidates:

- CMS: pending.
- Newsletter: pending.
- Analytics: GA4/Search Console-compatible baseline plus first-party affiliate click event storage.
- Affiliate networks/direct programs: pending founder choice.
- Error/uptime monitoring: choose during implementation planning.

Exclude payments, OAuth-heavy membership, vendor dashboards, and production automation from launch unless separately approved.

## Auth / Membership Timing

Launch:

- Public content pages.
- Newsletter signup without user accounts.
- Affiliate click tracking without user identity.
- Admin through CMS/provider roles or minimal protected internal admin only if required.

Early growth:

- Optional accounts only for saved stacks, alerts, preferences, or premium previews.

Premium/SaaS:

- Membership, entitlements, payments, and full workspace model only after validated demand.

## Analytics / Attribution Architecture

The system must answer:

- Which pages drive affiliate clicks?
- Which clusters produce revenue?
- Which tools/categories generate high CTR?
- Which pages convert newsletter subscribers?
- Which sources bring high-intent users?
- Which content needs refresh?

Track events such as `affiliate_click`, `newsletter_signup`, `lead_magnet_download`, `tool_profile_view`, `comparison_cta_click`, and `sponsor_click`.

Persist content ID, tool ID, category ID, page type, placement ID, outbound destination, UTM/referrer, and session/anonymous ID where privacy permits.

Avoid invasive tracking or identity requirements for launch attribution.

## Security / Privacy / Compliance

- Clear affiliate disclosure on monetized pages and CTAs.
- Sponsored content labeled.
- No sold rankings.
- No fake testing claims.
- Avoid regulated categories at launch.
- Consent-aware newsletter signup.
- Secure secrets handling.
- Role-based CMS/admin access.
- Audit trail for affiliate link, sponsor label, and editorial scoring changes.
- Strong security headers, HTTPS, CSP planning, dependency scanning.
- Minimal PII collection before membership exists.

## Observability and Operations

Launch operations:

- Error monitoring.
- Uptime monitoring for homepage, major content paths, newsletter capture, affiliate redirect endpoint.
- Logs for CMS webhook, newsletter sync, click tracking, and API failures.
- Performance/CWV monitoring.
- Content freshness reports.
- Affiliate link health checks.
- Sitemap/Search Console readiness.
- CMS/content backup/export plan.
- Runbooks for publish failure, CMS outage, newsletter sync failure, affiliate redirect failure, analytics outage.

## Launch vs Future SaaS Scope

Launch includes publishing architecture, structured content models, tool catalog data, affiliate disclosure/click tracking, newsletter capture, SEO metadata/schema/canonicals, basic editorial workflow, analytics, security, and operations.

Launch excludes full SaaS dashboard, reader accounts, paid membership, community, vendor dashboard, sold placements, AI stack recommender, comparison assistant, custom CMS, and complex production automation.

Future SaaS requires behavior evidence, monetizable pain, differentiation, and founder approval.

## Risks / Open Questions

- CMS choice pending.
- Newsletter provider pending.
- Affiliate programs pending.
- Analytics stack pending.
- Brand/domain pending.
- Legal region/disclosure posture pending.
- Evidence standard for “tested” pending.

## Master Blueprint Handoff

The Master Blueprint must preserve `F:/PROJECTS/blog/web/` as the future code root, keep planning outside `web/`, stage launch around content/affiliate/newsletter/SEO/analytics, and route execution through `@master-executor` then `@senior-saas-developer` only after lock.
