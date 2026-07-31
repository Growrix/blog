import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corrections",
  description: "How to request a correction.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Corrections</h1>
      <p className="lead">How to request a correction.</p>
      <p>Found an error? Email corrections via the operations contact once the public domain is live. Material corrections are logged with timestamps on the affected page.</p>
    </article>
  );
}
