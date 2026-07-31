import type {
  BestListFixture,
  ComparisonFixture,
  ReviewFixture,
  SeoFields,
} from "@/content/fixtures";

export type HomeContent = {
  brand: string;
  headline: string;
  subhead: string;
  featuredCategories: { slug: string; title: string; blurb: string }[];
  latestReviews: string[];
  methodologyTeaser: string;
  seo: SeoFields;
};

export type CategoryContent = {
  slug: string;
  title: string;
  intro: string;
  ranked: string[];
  comparisons: string[];
  tutorials: string[];
  seo: SeoFields;
};

export type AlternativesContent = {
  slug: string;
  title: string;
  intro: string;
  sourceTool: string;
  options: { name: string; slug: string; when: string }[];
  seo: SeoFields;
};

export type TutorialContent = {
  slug: string;
  title: string;
  intro: string;
  steps: string[];
  toolsUsed: string[];
  seo: SeoFields;
};

export type ReviewContent = ReviewFixture;
export type BestListContent = BestListFixture;
export type ComparisonContent = ComparisonFixture;
