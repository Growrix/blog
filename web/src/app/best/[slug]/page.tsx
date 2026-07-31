import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateCta } from "@/components/content/AffiliateCta";
import { DisclosureBanner } from "@/components/trust/DisclosureBanner";
import { EvidenceBadge } from "@/components/trust/EvidenceBadge";
import { getBestListBySlug } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fixtures.bestLists.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const list = await getBestListBySlug(slug);
  if (!list) return { title: "Best list not found" };
  return { title: list.seo.title, description: list.seo.description };
}

export default async function BestListPage({ params }: Props) {
  const { slug } = await params;
  const list = await getBestListBySlug(slug);
  if (!list) notFound();

  return (
    <article className="prose">
      <h1>{list.title}</h1>
      <p className="lead">{list.intro}</p>
      <EvidenceBadge
        basis="research_based"
        lastReviewedAt={list.lastReviewedAt}
      />
      {list.disclosureRequired ? <DisclosureBanner /> : null}
      <h2>Ranking criteria</h2>
      <ul>
        {list.criteria.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <ol className="pick-list">
        {list.picks.map((pick) => (
          <li key={pick.reviewSlug}>
            <h3>
              #{pick.rank}{" "}
              <Link href={`/reviews/${pick.reviewSlug}`}>{pick.toolName}</Link>
            </h3>
            <EvidenceBadge basis={pick.evidenceBasis} />
            <p>{pick.blurb}</p>
            {pick.affiliateLinkKey ? (
              <AffiliateCta
                linkKey={pick.affiliateLinkKey}
                label={`View ${pick.toolName}`}
                contentId={`best-${list.slug}`}
                placementId={`rank-${pick.rank}`}
              />
            ) : null}
          </li>
        ))}
      </ol>
    </article>
  );
}
