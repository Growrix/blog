import {
  getServiceSupabase,
  stubAffiliateLinks,
  stubClickEvents,
} from "@/lib/db/supabase";
import { isAllowlistedDestination, isValidLinkKey } from "@/lib/affiliate/link-key";

export type ResolveResult =
  | {
      ok: true;
      destinationUrl: string;
      linkKey: string;
      linkId: string;
      toolSlug: string;
    }
  | { ok: false; reason: "invalid_key" | "not_found" | "inactive" | "unsafe_destination" };

export async function resolveAffiliateLink(linkKey: string): Promise<ResolveResult> {
  if (!isValidLinkKey(linkKey)) {
    return { ok: false, reason: "invalid_key" };
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    const stub = stubAffiliateLinks.find((l) => l.link_key === linkKey);
    if (!stub) return { ok: false, reason: "not_found" };
    if (!stub.is_active || stub.program_status !== "approved") {
      return { ok: false, reason: "inactive" };
    }
    if (!isAllowlistedDestination(stub.destination_url)) {
      return { ok: false, reason: "unsafe_destination" };
    }
    return {
      ok: true,
      destinationUrl: stub.destination_url,
      linkKey: stub.link_key,
      linkId: stub.id,
      toolSlug: stub.tool_slug,
    };
  }

  const { data, error } = await supabase
    .from("affiliate_links")
    .select("id, link_key, destination_url, is_active, tool_slug, affiliate_programs(status)")
    .eq("link_key", linkKey)
    .maybeSingle();

  if (error || !data) return { ok: false, reason: "not_found" };
  if (!data.is_active) return { ok: false, reason: "inactive" };
  const program = data.affiliate_programs as { status?: string } | { status?: string }[] | null;
  const status = Array.isArray(program) ? program[0]?.status : program?.status;
  if (status !== "approved") return { ok: false, reason: "inactive" };
  if (!isAllowlistedDestination(data.destination_url)) {
    return { ok: false, reason: "unsafe_destination" };
  }

  return {
    ok: true,
    destinationUrl: data.destination_url,
    linkKey: data.link_key,
    linkId: data.id,
    toolSlug: data.tool_slug ?? "",
  };
}

export async function logAffiliateClick(input: {
  linkKey: string;
  linkId: string;
  destinationUrl: string;
  contentId?: string | null;
  placementId?: string | null;
  referrer?: string | null;
  pageType?: string | null;
  toolId?: string | null;
  anonymousSessionId?: string | null;
}) {
  const supabase = getServiceSupabase();
  const row = {
    affiliate_link_id: input.linkId,
    link_key: input.linkKey,
    content_id: input.contentId ?? null,
    tool_id: input.toolId ?? null,
    page_type: input.pageType ?? null,
    placement_id: input.placementId ?? null,
    referrer: input.referrer ?? null,
    anonymous_session_id: input.anonymousSessionId ?? null,
    destination_url: input.destinationUrl,
  };

  if (!supabase) {
    stubClickEvents.push({ ...row, created_at: new Date().toISOString() });
    return;
  }

  await supabase.from("outbound_click_events").insert(row);
}
