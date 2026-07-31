import Link from "next/link";

const trust = [
  { href: "/methodology", label: "Methodology" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/sponsorship-policy", label: "Sponsorship Policy" },
  { href: "/corrections", label: "Corrections" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__brand">AI Content and Affiliate Platform</p>
        <p className="site-footer__tag">
          Trust-first AI software decisions. Rankings are never sold.
        </p>
        <nav className="site-footer__nav" aria-label="Trust and legal">
          {trust.map((item) => (
            <Link key={item.href} href={item.href} className="site-footer__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
