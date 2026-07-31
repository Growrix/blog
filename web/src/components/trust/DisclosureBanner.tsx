type Props = {
  compact?: boolean;
};

export function DisclosureBanner({ compact = false }: Props) {
  return (
    <aside
      className={`disclosure-banner${compact ? " disclosure-banner--compact" : ""}`}
      aria-label="Affiliate disclosure"
    >
      <p>
        <strong>Disclosure:</strong> We may earn a commission when you buy through
        links on this page. Rankings and verdicts are independent of commission
        rates. See our{" "}
        <a href="/affiliate-disclosure">Affiliate Disclosure</a> and{" "}
        <a href="/methodology">Methodology</a>.
      </p>
    </aside>
  );
}
