import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.categories.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.seo.title,
    description: category.seo.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <article className="prose">
      <h1>{category.title}</h1>
      <p className="lead">{category.intro}</p>
      <h2>Ranked shortlist</h2>
      <ul>
        {category.ranked.map((reviewSlug) => (
          <li key={reviewSlug}>
            <Link href={`/reviews/${reviewSlug}`}>{reviewSlug}</Link>
          </li>
        ))}
      </ul>
      <h2>Comparisons</h2>
      <ul>
        {category.comparisons.length === 0 ? (
          <li>No comparisons yet.</li>
        ) : (
          category.comparisons.map((c) => (
            <li key={c}>
              <Link href={`/comparisons/${c}`}>{c}</Link>
            </li>
          ))
        )}
      </ul>
      <h2>Related tutorials</h2>
      <ul>
        {category.tutorials.length === 0 ? (
          <li>No tutorials yet.</li>
        ) : (
          category.tutorials.map((t) => (
            <li key={t}>
              <Link href={`/tutorials/${t}`}>{t}</Link>
            </li>
          ))
        )}
      </ul>
    </article>
  );
}
