export const evidenceBasisValues = [
  "hands_on",
  "research_based",
  "vendor_provided",
  "needs_update",
] as const;

export type EvidenceBasis = (typeof evidenceBasisValues)[number];

/** Shared buyer-intent field contract for Sanity document types. */
export const buyerIntentFieldNames = [
  "audienceFor",
  "audienceNotFor",
  "evidenceBasis",
  "evidenceRefs",
  "lastReviewedAt",
  "nextReviewAt",
  "pricingSummary",
  "limitations",
  "alternatives",
  "affiliateEligible",
  "disclosureRequired",
  "seo",
  "faq",
] as const;
