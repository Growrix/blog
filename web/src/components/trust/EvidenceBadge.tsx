import type { EvidenceBasis } from "@/content/fixtures";

const labels: Record<EvidenceBasis, string> = {
  hands_on: "Hands-on tested",
  research_based: "Research-based",
  vendor_provided: "Vendor-provided",
  needs_update: "Needs update",
};

type Props = {
  basis: EvidenceBasis;
  lastReviewedAt?: string;
};

export function EvidenceBadge({ basis, lastReviewedAt }: Props) {
  return (
    <div className="evidence-badge" role="group" aria-label="Evidence status">
      <span className={`evidence-badge__pill evidence-badge__pill--${basis}`}>
        {labels[basis]}
      </span>
      {lastReviewedAt ? (
        <span className="evidence-badge__updated">
          Last updated {lastReviewedAt}
        </span>
      ) : null}
    </div>
  );
}
