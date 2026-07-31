import Link from "next/link";
import type { Metadata } from "next";
import { NewsletterModule } from "@/components/content/NewsletterModule";
import { getHomeContent } from "@/lib/cms/sanity";
import { fixtures } from "@/content/fixtures";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomeContent();
  return {
    title: home.seo.title,
    description: home.seo.description,
  };
}

export default async function HomePage() {
  const home = await getHomeContent();
  const latest = fixtures.reviews.filter((r) =>
    home.latestReviews.includes(r.slug),
  );

  return (
    <>
      <section className="hero" aria-label="Hero">
        <div className="hero__inner reveal">
          <h1 className="hero__brand">{home.brand}</h1>
          <p className="hero__headline">{home.headline}</p>
          <p className="hero__sub">{home.subhead}</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href="/best/best-ai-writing-tools">
              Explore best tools
            </Link>
            <Link className="btn btn--secondary" href="/methodology">
              Read methodology
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="hubs-heading">
        <h2 id="hubs-heading" className="section__title">
          Category hubs
        </h2>
        <p className="section__lead">
          Start from intent — then read evidence, not commission-driven clutter.
        </p>
        <div className="hub-grid">
          {home.featuredCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="hub-link"
            >
              <h3>{cat.title}</h3>
              <p>{cat.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="latest-heading">
        <h2 id="latest-heading" className="section__title">
          Latest reviews
        </h2>
        <ul className="pick-list">
          {latest.map((review) => (
            <li key={review.slug}>
              <Link href={`/reviews/${review.slug}`}>
                <strong>{review.title}</strong>
              </Link>
              <p>{review.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="method-heading">
        <h2 id="method-heading" className="section__title">
          How we evaluate
        </h2>
        <p className="section__lead">{home.methodologyTeaser}</p>
        <Link className="btn btn--primary" href="/methodology">
          Full methodology
        </Link>
      </section>

      <NewsletterModule source="home" />
    </>
  );
}
