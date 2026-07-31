import type { Metadata } from "next";
import { NewsletterModule } from "@/components/content/NewsletterModule";
import { fixtures } from "@/content/fixtures";

export const metadata: Metadata = {
  title: fixtures.newsletter.seo.title,
  description: fixtures.newsletter.seo.description,
};

export default function NewsletterPage() {
  const page = fixtures.newsletter;
  return (
    <article className="prose">
      <h1>{page.title}</h1>
      <p className="lead">{page.body}</p>
      <NewsletterModule leadMagnet={page.leadMagnet} source="newsletter-landing" />
    </article>
  );
}
