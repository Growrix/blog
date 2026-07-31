import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using this informational media site.",
};

export default function Page() {
  return (
    <article className="prose">
      <h1>Terms of Use</h1>
      <p className="lead">Terms for using this informational media site.</p>
      <p>Content is for informational purposes and is not professional, legal, or financial advice. Tool availability and pricing change; verify on vendor sites before purchase.</p>
    </article>
  );
}
