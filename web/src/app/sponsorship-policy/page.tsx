import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsorship Policy",
  description: "How labeled sponsorships are handled (deferred at launch).",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Sponsorship Policy</h1>
      <p className="lead">How labeled sponsorships are handled (deferred at launch).</p>
      <p>Sponsorship is deferred until traffic and trust justify it. When used, sponsorships are labeled and never alter editorial rankings.</p>
    </article>
  );
}
