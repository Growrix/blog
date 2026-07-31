import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AffiliateCta } from "@/components/content/AffiliateCta";
import { ComparisonMatrix } from "@/components/content/ComparisonMatrix";
import { DisclosureBanner } from "@/components/trust/DisclosureBanner";
import { EvidenceBadge } from "@/components/trust/EvidenceBadge";
import { getComparisonBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.comparisons.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const comparison = await getComparisonBySlug(slug);
  if (!comparison) return { title: "Comparison not found" };
  return {
    title: comparison.seo.title,
    description: comparison.seo.description,
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const comparison = await getComparisonBySlug(slug);
  if (!comparison) notFound();

  return (
    <article className="prose">
      <h1>{comparison.title}</h1>
      <p className="lead">{comparison.intro}</p>
      <EvidenceBadge
        basis={comparison.evidenceBasis}
        lastReviewedAt={comparison.lastReviewedAt}
      />
      {comparison.disclosureRequired ? <DisclosureBanner /> : null}
      <ComparisonMatrix tools={comparison.tools} rows={comparison.rows} />
      <h2>Tradeoffs</h2>
      <p>{comparison.narrative}</p>
      <h2>Winner by persona</h2>
      <ul>
        {comparison.winnerByPersona.map((w) => (
          <li key={w.persona}>
            <strong>{w.persona}:</strong> {w.pick} — {w.reason}
          </li>
        ))}
      </ul>
      {comparison.affiliateLinkKeys?.length ? (
        <>
          <h2>Next steps</h2>
          {comparison.affiliateLinkKeys.map((key) => (
            <AffiliateCta
              key={key}
              linkKey={key}
              label="View option"
              contentId={`comparison-${comparison.slug}`}
              placementId={key}
            />
          ))}
        </>
      ) : null}
    </article>
  );
}
