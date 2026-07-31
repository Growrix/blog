# Detailed Security / Privacy Plan

Owner: `@backend-quality-enforcer` (requirements) + delivery BE/FE leads  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Code root after lock: `F:/PROJECTS/blog/web/`

## Threat Model (launch)

Assets:

- Editorial integrity / rankings
- Affiliate link integrity and click attribution
- Newsletter emails / PII
- CMS webhook authenticity
- Admin API access
- Secrets and service tokens

Primary threats:

- Open redirect abuse via affiliate endpoint
- Spam/abuse on newsletter and event endpoints
- Webhook forgery
- Secret leakage in client or git
- Undisclosed sponsored influence (trust/compliance)
- Fake hands-on claims (business + legal risk)

## Security Controls

### Application

- HTTPS only.
- Security headers: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- CORS least-privilege for APIs.
- Rate limits on public POST/redirect endpoints.
- Affiliate destinations resolved from allowlisted DB/CMS records only.
- Sanity webhook signature verification.
- Clerk protection on admin/app routes; register prefixes in `proxy.ts` with `requireAuthenticatedUser`.
- No service-role keys in browser.

### Data / Privacy

- Minimize PII before membership: newsletter email primarily in Beehiiv.
- Consent-aware newsletter signup copy + unsubscribe via provider.
- Retention: operational click/event data ~24 months.
- No invasive fingerprinting.
- GDPR-aware baseline: privacy/terms pages, data export/deletion process via human ops initially.

### Content Trust / Compliance

- Affiliate disclosure on every monetized page and CTA.
- Sponsored content labeled; cannot alter editorial rank.
- Evidence basis required; no fake testing claims.
- Avoid regulated recommendation categories at launch.
- Audit log for affiliate link and sponsor label changes.

### Dependency / Supply Chain

- Lockfile committed.
- Dependency audit in CI where available.
- Prefer official SDKs for Clerk/Sanity/Supabase/SendGrid.

## AuthZ Matrix

| Actor | Can |
|-------|-----|
| Anonymous reader | Read public content; subscribe; click tracked affiliate links |
| Editor (Sanity) | Draft/edit content per role |
| Publisher (Sanity/founder) | Publish buyer-intent pages |
| Admin (Clerk) | Ops freshness/affiliate health APIs |
| Service roles | Server-only sync/jobs |

## Incident Response (lightweight)

1. Detect via Sentry/uptime/Lark.
2. Rollback Vercel deploy if app regression.
3. Disable suspect affiliate links in Supabase.
4. Rotate leaked secrets immediately.
5. Record incident in audit log / ops note.
6. Founder approval before public status messaging.

## Security Acceptance Gates

- Headers present in release-gate e2e.
- Protected routes return 401 JSON when unauthenticated.
- Webhook rejects bad signatures.
- Redirect rejects unknown link keys.
- No secrets in client bundle or git history.
- Disclosure surfaces present on monetized templates.
