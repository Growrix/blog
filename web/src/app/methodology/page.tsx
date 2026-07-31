import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How we research, review, and update AI software recommendations.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Methodology</h1>
      <p className="lead">How we research, review, and update AI software recommendations.</p>
      <p>Buyer-intent pages must include who it is for, who it is not for, evidence basis, pricing summary, limitations, alternatives, disclosures, and a next step.</p>
<p>Evidence labels: hands-on, research-based, vendor-provided, or needs update. Hands-on claims require stored evidence artifacts. Humans approve buyer-intent publish.</p>
<p>Rankings are independent of commission rates and sponsorship.</p>
    </article>
  );
}
