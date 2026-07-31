# Launch API Contracts

Source: backend-api-data-plan.md. Status: E1.

## Error envelope

```json
{ "error": { "code": "string", "message": "string", "details": {} } }
```

## Endpoints

| Method | Path | Auth | Body / params | Success |
|--------|------|------|---------------|---------|
| GET | `/api/v1/health` | public | — | `{ "ok": true, "service": "...", "env": "...", "checks": {} }` |
| POST | `/api/v1/newsletter/subscribe` | public + rate limit | `{ "email", "source?", "leadMagnet?", "idempotencyKey?" }` | `{ "ok": true, "status": "subscribed"|"pending"|"already_subscribed" }` |
| GET | `/api/v1/affiliate/r/:linkKey` | public + rate limit | query: `contentId?`, `placementId?` | 302 to allowlisted destination |
| POST | `/api/v1/analytics/events` | public limited | `{ "name", "payload?" }` | `{ "ok": true }` |
| POST | `/api/v1/cms/webhook` | Sanity signature | Sanity payload | `{ "ok": true, "revalidated": [] }` |
| GET | `/api/v1/admin/freshness` | Clerk | — | `{ "items": [] }` |
| GET | `/api/v1/admin/affiliate/links` | Clerk | — | `{ "links": [] }` |

## Rules

- Affiliate redirect never trusts client destination; resolve from allowlist only.
- Admin prefixes registered in `src/proxy.ts` `protectedPrefixes`.
- Unknown event names rejected.
