import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasSupabase } from "@/lib/env";

let serviceClient: SupabaseClient | null = null;

export function getServiceSupabase(): SupabaseClient | null {
  if (!hasSupabase()) return null;
  if (!serviceClient) {
    serviceClient = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return serviceClient;
}

/** In-memory fallbacks when Supabase is not configured. */
export type StubAffiliateLink = {
  id: string;
  link_key: string;
  destination_url: string;
  is_active: boolean;
  program_status: "approved" | "pending" | "paused" | "rejected";
  tool_slug: string;
};

export const stubAffiliateLinks: StubAffiliateLink[] = [
  {
    id: "stub-link-1",
    link_key: "notion-ai-demo",
    destination_url: "https://www.notion.so/product/ai",
    is_active: true,
    program_status: "approved",
    tool_slug: "notion-ai",
  },
  {
    id: "stub-link-2",
    link_key: "jasper-demo",
    destination_url: "https://www.jasper.ai/",
    is_active: true,
    program_status: "approved",
    tool_slug: "jasper",
  },
];

export const stubClickEvents: Array<Record<string, unknown>> = [];
export const stubAnalyticsEvents: Array<Record<string, unknown>> = [];
export const stubFreshness = [
  {
    content_id: "review-notion-ai",
    content_type: "review",
    last_reviewed_at: "2026-07-15T00:00:00.000Z",
    next_review_at: "2026-10-15T00:00:00.000Z",
    evidence_basis: "hands_on",
    status: "ok",
  },
];
