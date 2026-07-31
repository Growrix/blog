import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAlternativesBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.alternatives.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getAlternativesBySlug(slug);
  if (!page) return { title: "Alternatives not found" };
  return { title: page.seo.title, description: page.seo.description };
}

export default async function AlternativesPage({ params }: Props) {
  const { slug } = await params;
  const page = await getAlternativesBySlug(slug);
  if (!page) notFound();

  return (
    <article className="prose">
      <h1>{page.title}</h1>
      <p className="lead">{page.intro}</p>
      <ul>
        {page.options.map((opt) => (
          <li key={opt.slug}>
            <Link href={`/reviews/${opt.slug}`}>
              <strong>{opt.name}</strong>
            </Link>
            <p>{opt.when}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
