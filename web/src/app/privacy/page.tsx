import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How we handle newsletter and analytics data.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Privacy Policy</h1>
      <p className="lead">How we handle newsletter and analytics data.</p>
      <p>Newsletter emails are processed primarily by Beehiiv. First-party analytics events may be stored in Supabase without invasive fingerprinting.</p>
<p>We minimize PII before membership features exist. Contact ops for export/deletion requests once production accounts are live.</p>
    </article>
  );
}
