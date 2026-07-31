import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How affiliate relationships work on this site.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Affiliate Disclosure</h1>
      <p className="lead">How affiliate relationships work on this site.</p>
      <p>We may earn commissions when you purchase through links on this site. Commissions never determine rankings or verdicts.</p>
<p>Monetized CTAs appear only after evidence context, with disclosure microcopy adjacent to the link.</p>
<p>Affiliate program terms are human-reviewed before monetized publish.</p>
    </article>
  );
}
