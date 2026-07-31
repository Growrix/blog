import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "Editorial independence and correction standards.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Editorial Policy</h1>
      <p className="lead">Editorial independence and correction standards.</p>
      <p>Editors own verdicts. Sponsors cannot buy ranking placement. AI may assist drafts; humans approve claims and publish decisions.</p>
<p>We distinguish hands-on testing from research synthesis and label both clearly.</p>
    </article>
  );
}
