import { NextResponse } from "next/server";
import { apiError } from "@/lib/api/errors";
import { logAffiliateClick, resolveAffiliateLink } from "@/lib/affiliate/resolve";
import {
  clientKey,
  rateLimit,
  readLimit,
} from "@/lib/security/rate-limit";
import { stubAnalyticsEvents } from "@/lib/db/supabase";
import { getServiceSupabase } from "@/lib/db/supabase";

type Ctx = { params: Promise<{ linkKey: string }> };

export async function GET(request: Request, context: Ctx) {
  const limited = rateLimit(
    clientKey(request, "affiliate"),
    readLimit("RATE_LIMIT_AFFILIATE_MAX", 60),
    readLimit("RATE_LIMIT_AFFILIATE_WINDOW_MS", 60_000),
  );
  if (!limited.ok) {
    return apiError(429, "RATE_LIMITED", "Too many redirect attempts.");
  }

  const { linkKey } = await context.params;
  const resolved = await resolveAffiliateLink(linkKey);
  if (!resolved.ok) {
    const status = resolved.reason === "invalid_key" ? 400 : 404;
    return apiError(status, "AFFILIATE_LINK_UNAVAILABLE", "Link not available.", {
      reason: resolved.reason,
    });
  }

  const url = new URL(request.url);
  await logAffiliateClick({
    linkKey: resolved.linkKey,
    linkId: resolved.linkId,
    destinationUrl: resolved.destinationUrl,
    contentId: url.searchParams.get("contentId"),
    placementId: url.searchParams.get("placementId"),
    referrer: request.headers.get("referer"),
    pageType: url.searchParams.get("pageType"),
    toolId: resolved.toolSlug,
    anonymousSessionId: request.headers.get("x-session-id"),
  });

  const event = {
    name: "affiliate_click",
    payload: {
      linkKey: resolved.linkKey,
      toolId: resolved.toolSlug,
      contentId: url.searchParams.get("contentId"),
    },
  };
  const supabase = getServiceSupabase();
  if (supabase) {
    await supabase.from("analytics_events").insert(event);
  } else {
    stubAnalyticsEvents.push({ ...event, created_at: new Date().toISOString() });
  }

  return NextResponse.redirect(resolved.destinationUrl, 302);
}
