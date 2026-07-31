import { createClient, type SanityClient } from "@sanity/client";
import { env, hasSanity } from "@/lib/env";
import { fixtures } from "@/content/fixtures";
import type {
  AlternativesContent,
  BestListContent,
  CategoryContent,
  ComparisonContent,
  HomeContent,
  ReviewContent,
  TutorialContent,
} from "@/lib/cms/types";

let client: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!hasSanity()) return null;
  if (!client) {
    client = createClient({
      projectId: env.sanityProjectId,
      dataset: env.sanityDataset,
      apiVersion: env.sanityApiVersion,
      useCdn: true,
      token: env.sanityReadToken || undefined,
    });
  }
  return client;
}

export async function getHomeContent(): Promise<HomeContent> {
  const sanity = getSanityClient();
  if (!sanity) return fixtures.home;
  try {
    const data = await sanity.fetch<HomeContent | null>(
      `*[_type == "homePage"][0]`,
    );
    return data ?? fixtures.home;
  } catch {
    return fixtures.home;
  }
}

export async function getReviewBySlug(
  slug: string,
): Promise<ReviewContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.reviews.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<ReviewContent | null>(
      `*[_type == "review" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.reviews.find((r) => r.slug === slug) ?? null;
  }
}

export async function getBestListBySlug(
  slug: string,
): Promise<BestListContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.bestLists.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<BestListContent | null>(
      `*[_type == "bestList" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.bestLists.find((r) => r.slug === slug) ?? null;
  }
}

export async function getComparisonBySlug(
  slug: string,
): Promise<ComparisonContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.comparisons.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<ComparisonContent | null>(
      `*[_type == "comparison" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.comparisons.find((r) => r.slug === slug) ?? null;
  }
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.categories.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<CategoryContent | null>(
      `*[_type == "category" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.categories.find((r) => r.slug === slug) ?? null;
  }
}

export async function getTutorialBySlug(
  slug: string,
): Promise<TutorialContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.tutorials.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<TutorialContent | null>(
      `*[_type == "tutorial" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.tutorials.find((r) => r.slug === slug) ?? null;
  }
}

export async function getAlternativesBySlug(
  slug: string,
): Promise<AlternativesContent | null> {
  const sanity = getSanityClient();
  if (!sanity) {
    return fixtures.alternatives.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await sanity.fetch<AlternativesContent | null>(
      `*[_type == "alternativeSet" && slug.current == $slug][0]`,
      { slug },
    );
  } catch {
    return fixtures.alternatives.find((r) => r.slug === slug) ?? null;
  }
}
