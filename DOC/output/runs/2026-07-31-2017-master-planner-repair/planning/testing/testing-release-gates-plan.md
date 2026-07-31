# Detailed Testing / Release Gates Plan

Owner: `@frontend-quality-enforcer` + `@backend-quality-enforcer`  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Code root after lock: `F:/PROJECTS/blog/web/`

## Testing Pyramid

| Layer | Scope | Tools / location |
|-------|-------|------------------|
| Unit | Pure helpers (slug, disclosure flags, link key validation, event mappers) | Vitest/Jest under `web/` |
| Contract | API request/response shapes, webhook signature helpers | Unit + route tests |
| Integration | Newsletter subscribe happy/error paths; affiliate redirect logging | API tests with mocked providers |
| E2E | Critical public journeys + release gates | Playwright |
| Manual | Editorial trust review, affiliate terms, brand/domain | Human founder/CMO |

## Critical Path Test Cases

1. Homepage loads and exposes primary nav + disclosure/methodology links.
2. Review page shows verdict, evidence badge, disclosure, and CTA.
3. Comparison matrix renders and remains usable on mobile.
4. Newsletter subscribe success/error/empty states.
5. Affiliate redirect: known link logs event and redirects; unknown link 404/410.
6. Sanity webhook invalid signature rejected.
7. Clerk-protected admin route returns 401 without session.
8. SEO metadata present on key templates.
9. Accessibility smoke on homepage and one review template.
10. Security headers present.

## Release Gate Bundle

From `web/`:

```bash
npm run health:check
```

Includes lint, typecheck, perf budgets, unit tests, build, and e2e release gates (`tests/e2e/release-gates.spec.ts` desktop chrome).

Before push from repo root:

```bash
npm run ci:check --prefix web
```

## Coverage Expectations (launch)

- Critical helpers and API validators covered.
- At least one e2e path per launch revenue surface: content page CTA, newsletter, affiliate redirect.
- No requirement for 100% line coverage; require zero failed gates.

## Editorial / Trust QA (non-code)

Before monetized publish:

- [ ] Evidence basis accurate
- [ ] No banned/hype claims
- [ ] Disclosure present
- [ ] Affiliate program terms reviewed
- [ ] Alternatives and not-for guidance present
- [ ] Last-reviewed date set

## Failure Protocol

STOP → DEBUG → FIX → RE-RUN failed gate(s) → only then continue phase or declare complete.

## Phase Discipline Reminder

- Mid-phase: narrow lint/typecheck/ReadLints.
- Phase-end / delivery complete: full health matrix.
- Push: always full `ci:check`.
