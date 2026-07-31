import Link from "next/link";

const nav = [
  { href: "/best/best-ai-writing-tools", label: "Best Tools" },
  { href: "/reviews/notion-ai", label: "Reviews" },
  { href: "/comparisons/jasper-vs-notion-ai", label: "Comparisons" },
  { href: "/tutorials/ai-content-workflow-checklist", label: "Tutorials" },
  { href: "/newsletter", label: "Newsletter" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Home">
          <span className="site-header__brand-mark">AI</span>
          <span className="site-header__brand-text">
            Content &amp; Affiliate Platform
          </span>
        </Link>
        <nav className="site-header__nav" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="site-header__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
