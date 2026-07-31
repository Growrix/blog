import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsletterModule } from "@/components/content/NewsletterModule";
import { getTutorialBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.tutorials.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = await getTutorialBySlug(slug);
  if (!tutorial) return { title: "Tutorial not found" };
  return {
    title: tutorial.seo.title,
    description: tutorial.seo.description,
  };
}

export default async function TutorialPage({ params }: Props) {
  const { slug } = await params;
  const tutorial = await getTutorialBySlug(slug);
  if (!tutorial) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: tutorial.title,
    step: tutorial.steps.map((text: string, index: number) => ({
      "@type": "HowToStep",
      position: index + 1,
      text,
    })),
  };

  return (
    <article className="prose">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{tutorial.title}</h1>
      <p className="lead">{tutorial.intro}</p>
      <ol>
        {tutorial.steps.map((step: string) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h2>Tools referenced</h2>
      <ul>
        {tutorial.toolsUsed.map((tool: string) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <NewsletterModule source="tutorial" />
    </article>
  );
}
