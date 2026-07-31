import type { Metadata } from "next";
import { Ga4Snippet } from "@/components/analytics/Ga4Snippet";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { env } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: {
    default: env.siteName,
    template: `%s · ${env.siteName}`,
  },
  description:
    "Evidence-led AI software reviews, comparisons, and best lists with clear affiliate disclosures.",
  openGraph: {
    type: "website",
    siteName: env.siteName,
    title: env.siteName,
    description:
      "Trusted AI software decisions — evidence before the CTA.",
  },
  twitter: {
    card: "summary_large_image",
    title: env.siteName,
    description:
      "Trusted AI software decisions — evidence before the CTA.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: env.siteName,
    url: env.appUrl,
    description:
      "Trust-first AI software decision media with disclosed affiliate partnerships.",
  };

  return (
    <html lang="en">
      <body>
        <Ga4Snippet />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="shell">
          <SiteHeader />
          <main className="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
