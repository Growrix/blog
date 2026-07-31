# Detailed Frontend Delivery Plan

Owner: `AG-DLV-FE-001` / `@senior-frontend-specialist`  
Support: `@frontend-content-strategist`  
Project: `ai-content-affiliate-platform`  
Run: `2026-07-31-2017-master-planner-repair`  
Status: ready_for_compiler  
Code root after lock: `F:/PROJECTS/blog/web/`

## Brand Direction

- Positioning: trust-first AI software decision media, not thin affiliate clutter.
- Visual mood: calm confidence, editorial authority, practical clarity.
- Working brand label until public name lock: AI Content and Affiliate Platform.
- Avoid hype language ("AI-powered" hype, fake urgency, sold rankings cues).

## Design System

Tokens (CSS custom properties / Tailwind theme once scaffolded):

| Token family | Decision |
|--------------|----------|
| Color | Deep navy `#0B1F33`, ink `#102A43`, paper `#F7F4EF`, accent warm amber `#D97706`, success teal `#0F766E`, danger `#B91C1C` |
| Neutrals | Slate scale for borders/surfaces; dark mode via token swap |
| Typography | Inter (UI/sans) + Source Serif 4 (editorial titles/body emphasis) |
| Spacing | 4px base scale; section rhythm 64/80/96 desktop, 40/56 mobile |
| Radius | 8 / 12 / 16; cards 12 |
| Elevation | Soft paper shadows only; no neon glassmorphism |
| Motion | 150–250ms ease-out; scroll reveals gated by `prefers-reduced-motion` |

Component primitives:

- Button (primary/secondary/ghost/affiliate-safe)
- Badge (evidence status, last updated, sponsored, disclosure)
- Card / VerdictCard / ComparisonMatrix
- DisclosureBanner / StickyDisclosureBar
- NewsletterModule
- ToolLogoMark / ProsCons / BestForNotFor
- Content TOC / Breadcrumbs / RelatedRail

## UI / UX Layout Plan

Global chrome:

- Sticky header with primary nav: Best Tools, Reviews, Comparisons, Tutorials, Newsletter.
- Footer with Methodology, Disclosure, Editorial Policy, Sponsorship, Corrections, Privacy, Terms.
- Persistent but non-intrusive affiliate disclosure on monetized templates.

Page templates:

1. Home — hero value prop, featured category hubs, latest reviews, methodology teaser, newsletter.
2. Category hub — intent intro, ranked shortlist, comparison shortcuts, related tutorials.
3. Best list — criteria, ranked picks with evidence badges, who-it's-for filters.
4. Review — verdict, evidence basis, pricing, pros/cons, alternatives, CTA after evidence.
5. Comparison — matrix first, then narrative tradeoffs, winner by persona.
6. Alternatives — "if not X then Y" paths.
7. Tutorial — steps, tools used, checklist CTA, newsletter.
8. Newsletter landing — lead magnet, trust copy, no dark patterns.
9. Trust pages — methodology, disclosure, editorial/sponsorship/corrections.

Conversion UX rules:

- Primary affiliate CTA only after verdict/evidence context.
- Disclosure microcopy adjacent to every outbound monetized CTA.
- Newsletter ask after value delivery, not before content.

## Animation / Motion Plan

Allowed:

- Subtle hover elevation on cards.
- Focus-visible rings.
- Reduced-motion-safe fade/slide section reveals.
- Soft sticky disclosure appearance.

Forbidden at launch:

- Parallax hero theaters.
- Auto-playing video backgrounds.
- Confetti / gamified affiliate urgency.
- Layout-shifting loaders that hurt CLS.

## Responsive Behavior

- Mobile-first from 320px.
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536.
- Comparison matrices become horizontally scrollable or stacked attribute cards under 768.
- Desktop card grids use equal-height stretch patterns.
- Modals/sheets (newsletter confirm, future offer) follow oneshot viewport geometry: desktop max-h ≤ 88dvh with internal scroll; mobile bottom sheet ≤ 90dvh + safe-area.

## Accessibility Gates

- WCAG AA+ contrast for text and UI chrome.
- Keyboard complete for nav, filters, CTAs, newsletter forms.
- Visible focus states.
- Semantic headings and landmarks.
- Form errors announced; loading/empty/error states for dynamic modules.
- Prefer native controls over custom where possible.

## Frontend Delivery Gates (post-lock)

- Design tokens before section build.
- Shared marketing primitives reused across templates.
- `ReadLints` on touched files during mid-phase.
- Phase-end: `npm run health:check` from `web/` before claiming frontend complete.
- Release gates include accessibility smoke and homepage load budgets.

## Explicit Non-Goals

- Reader account UI at launch.
- Premium membership UI.
- Community UI.
- Vendor submission portal.
- Custom CMS admin UI (Sanity Studio is the editorial UI).
