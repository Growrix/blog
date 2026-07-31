# Founder Decision Intake — AI Content Affiliate Platform

Run ID: `2026-07-31-2017-master-planner-repair`  
Template: `TP-STR-MASTER-DECISION-INTAKE-001`  
Agent: `AG-STR-MASTER-PLANNER-001`  
Status: complete  
Created: 2026-07-31

## Founder Inputs

| Item | Decision | Status | Source |
|------|----------|--------|--------|
| CMS | Sanity | chosen | Founder |
| Database | Supabase (Postgres) | chosen | Founder |
| Auth | Clerk | chosen | Founder |
| Email | SendGrid | chosen | Founder |
| Collaboration / ops chat | Lark | chosen | Founder |
| Remaining stack choices | Master Planner best-fit defaults | chosen | Founder delegated |

## Decision Matrix

### Business / Brand

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Final public brand name | Working name retained: AI Content and Affiliate Platform | explicitly_deferred | Public brand/domain naming remains founder launch decision |
| Domain direction | Deferred until public brand lock | explicitly_deferred | Blocks public launch, not planning |
| Primary region / compliance posture | English-first global; privacy baseline GDPR-aware + US common-law disclosure | chosen | Best-fit default for AI software affiliate media |
| Sponsorship at launch | Deferred until editorial trust and traffic exist | explicitly_deferred | Matches locked B-SSOT |
| Evidence standard for "tested"/"hands-on" | Allowed only with stored evidence artifact (screenshots, notes, date, owner) | chosen | Default trust rule |

### Content / CMS

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| CMS provider | Sanity | chosen | Founder |
| Editorial roles | Founder as publisher; AI agents draft; human approve buyer-intent publish | chosen | Best-fit |
| Content migration/import | Seed content authored in Sanity from day one; no legacy CMS migration | chosen | Best-fit |
| Media storage | Sanity assets for editorial media; Supabase Storage only if app-generated assets later | chosen | Best-fit |

### Data / Database

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Database provider | Supabase Postgres | chosen | Founder |
| First-party analytics/event storage | Yes — store affiliate clicks, newsletter events, content freshness ops in Supabase | chosen | Best-fit |
| Data retention | Operational events retained 24 months; exportable | chosen | Best-fit |
| Backup/export | Supabase automated backups + Sanity export before major releases | chosen | Best-fit |

### Auth / Membership

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Reader auth at launch | No public reader accounts at launch | chosen | Matches B-SSOT deferral of membership/SaaS |
| Admin/editor auth owner | Sanity for content editors; Clerk for protected app/admin APIs | chosen | Best-fit split |
| Future membership timing | Deferred until validated demand | explicitly_deferred | B-SSOT |
| Auth provider | Clerk | chosen | Founder |

### Email / Newsletter

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Newsletter provider | Beehiiv | chosen | Best-fit for owned newsletter media growth |
| Transactional email | SendGrid | chosen | Founder; for transactional/system email |
| Lead magnet delivery | Beehiiv signup + SendGrid confirmation/transactional fallback | chosen | Best-fit |
| Segmentation | Persona/use-case tags from launch forms | chosen | Best-fit |

### Analytics / Attribution

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Analytics provider | GA4 + first-party Supabase event store | chosen | Best-fit |
| Search Console / Bing Webmaster | Required before public launch | explicitly_deferred | Human account connection |
| Affiliate click tracking | First-party redirect/event endpoint + UTM metadata | chosen | Best-fit |
| Revenue import | Manual weekly import from affiliate dashboards at launch | chosen | Best-fit until APIs are available |
| Privacy constraints | No invasive fingerprinting; consent-aware newsletter; clear affiliate disclosure | chosen | Best-fit |

### Affiliate / Monetization

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Initial affiliate programs/networks | Prefer PartnerStack + Impact + direct SaaS partner programs; Amazon Associates only if needed | chosen | Best-fit default shortlist |
| Terms reviewed | No | explicitly_deferred | Human must review/approve each program before monetized publishing |
| Link management/tracking | First-party affiliate link table in Supabase + outbound redirect | chosen | Best-fit |
| Disclosure owner | Founder / Marketing CMO | chosen | Best-fit |
| Sponsor policy owner | Founder / Marketing CMO | chosen | Best-fit |

### Frontend / Brand / UI

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Visual style | Trust-first editorial SaaS: clean, high-contrast, evidence-led, calm confidence | chosen | Best-fit |
| Typography | Inter + Source Serif 4 pairing | chosen | Best-fit |
| Color / mood | Deep navy + warm accent + white paper surfaces | chosen | Best-fit |
| Motion / animation | Subtle, performance-safe, reduced-motion aware | chosen | Best-fit |
| Reference direction | Decision platforms / practical review sites; avoid thin affiliate clutter | chosen | Best-fit |
| Accessibility target | WCAG AA+ | chosen | System standard |
| Mobile-first | Required | chosen | System standard |

### Backend / DevOps / Security / Testing

| Item | Decision | Status | Notes |
|------|----------|--------|-------|
| Deployment platform | Vercel for `web/` | chosen | Best-fit for Next.js SaaS lane |
| Environment names | `local`, `preview`, `production` | chosen | Best-fit |
| Secret ownership | Human founder via Vercel/Supabase/Clerk/Sanity/SendGrid dashboards | chosen | Best-fit |
| Monitoring/error tracking | Sentry | chosen | Best-fit |
| Backup/rollback | Supabase backups + Vercel rollback + Sanity export | chosen | Best-fit |
| Security/compliance | Security headers, CSP, CORS, rate limits, secret hygiene, disclosure compliance | chosen | Best-fit |
| Testing expectations | Unit + contract + e2e release gates via `npm run health:check` / `ci:check` | chosen | Best-fit |
| Ops collaboration | Lark for human alerts/status and approval notifications | chosen | Founder |

## Explicit Deferrals

These remain founder/human launch actions and do not block planning completion:

- Final public brand name.
- Domain purchase/DNS.
- Search Console / Bing Webmaster account connection.
- Affiliate program applications and terms review.
- Creating live Sanity/Supabase/Clerk/SendGrid/Beehiiv/GA4/Sentry accounts and pasting secrets.

## Gate Result

Decision intake status: `complete`

No required item is unspecified or `blocked_external`.  
All remaining launch-account items are `explicitly_deferred` with human ownership.
