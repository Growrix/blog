# Sanity content model (launch)

Document types (implement in Sanity Studio project when account is ready):

- `homePage`, `category`, `persona`, `useCase`
- `tool`, `review`, `comparison`, `alternativeSet`, `bestList`, `tutorial`
- `methodologyPage`, `disclosurePage`, `editorialPolicy`, `sponsorshipPolicy`, `correctionsPage`
- `newsletterOffer`, `author`, `faqItem`

Buyer-intent required fields:

- `audienceFor` / `audienceNotFor`
- `evidenceBasis`: `hands_on` | `research_based` | `vendor_provided` | `needs_update`
- `evidenceRefs`, `lastReviewedAt`, `nextReviewAt`
- `pricingSummary`, `limitations`, `alternatives[]`
- `affiliateEligible`, `disclosureRequired`
- `seo` object, optional `faq[]`

Editorial ranking metadata must be independent from commission/sponsor fields.

Until Sanity project IDs are provided, the Next.js app reads typed fixtures from `src/content/fixtures`.
