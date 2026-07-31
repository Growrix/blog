type Props = {
  linkKey: string;
  label: string;
  contentId?: string;
  placementId?: string;
};

export function AffiliateCta({
  linkKey,
  label,
  contentId,
  placementId,
}: Props) {
  const params = new URLSearchParams();
  if (contentId) params.set("contentId", contentId);
  if (placementId) params.set("placementId", placementId);
  const href = `/api/v1/affiliate/r/${encodeURIComponent(linkKey)}${
    params.size ? `?${params.toString()}` : ""
  }`;

  return (
    <div className="affiliate-cta">
      <a className="btn btn--affiliate" href={href} rel="sponsored noopener">
        {label}
      </a>
      <p className="affiliate-cta__note">
        Affiliate link — we may earn a commission. Verdicts are independent.
      </p>
    </div>
  );
}
