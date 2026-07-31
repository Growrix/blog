import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AffiliateCta } from "@/components/content/AffiliateCta";
import { BestForNotFor } from "@/components/content/BestForNotFor";
import { ProsCons } from "@/components/content/ProsCons";
import { VerdictCard } from "@/components/content/VerdictCard";
import { DisclosureBanner } from "@/components/trust/DisclosureBanner";
import { EvidenceBadge } from "@/components/trust/EvidenceBadge";
import { getReviewBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReviewBySlug(slug);
  if (!review) return { title: "Review not found" };
  return {
    title: review.seo.title,
    description: review.seo.description,
  };
}

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const review = await getReviewBySlug(slug);
  if (!review) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    name: review.title,
    dateModified: review.lastReviewedAt,
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: review.toolName,
    },
    reviewBody: review.verdict,
    author: { "@type": "Organization", name: "AI Content and Affiliate Platform" },
  };

  return (
    <article className="prose">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{review.title}</h1>
      <p className="lead">{review.summary}</p>
      <EvidenceBadge
        basis={review.evidenceBasis}
        lastReviewedAt={review.lastReviewedAt}
      />
      {review.disclosureRequired ? <DisclosureBanner /> : null}
      <VerdictCard
        toolName={review.toolName}
        verdict={review.verdict}
        score={review.score}
      />
      <BestForNotFor
        forItems={review.audienceFor}
        notForItems={review.audienceNotFor}
      />
      <ProsCons pros={review.pros} cons={review.cons} />
      <h2>Pricing</h2>
      <p>{review.pricingSummary}</p>
      <h2>Limitations</h2>
      <ul>
        {review.limitations.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Alternatives</h2>
      <ul>
        {review.alternatives.map((alt) => (
          <li key={alt.slug}>
            <Link href={`/reviews/${alt.slug}`}>{alt.name}</Link>
          </li>
        ))}
      </ul>
      {review.affiliateEligible && review.affiliateLinkKey ? (
        <>
          <h2>Next step</h2>
          <AffiliateCta
            linkKey={review.affiliateLinkKey}
            label={`View ${review.toolName}`}
            contentId={`review-${review.slug}`}
            placementId="review-cta"
          />
        </>
      ) : null}
    </article>
  );
}
