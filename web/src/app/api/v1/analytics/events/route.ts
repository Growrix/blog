import { z } from "zod";
import { apiError, apiOk } from "@/lib/api/errors";
import { isAllowedEventName } from "@/lib/analytics/events";
import { getServiceSupabase, stubAnalyticsEvents } from "@/lib/db/supabase";
import {
  clientKey,
  rateLimit,
  readLimit,
} from "@/lib/security/rate-limit";

const bodySchema = z.object({
  name: z.string().min(1).max(80),
  payload: z.record(z.unknown()).optional(),
  anonymousSessionId: z.string().max(120).optional(),
});

export async function POST(request: Request) {
  const limited = rateLimit(
    clientKey(request, "events"),
    readLimit("RATE_LIMIT_EVENTS_MAX", 120),
    readLimit("RATE_LIMIT_EVENTS_WINDOW_MS", 60_000),
  );
  if (!limited.ok) {
    return apiError(429, "RATE_LIMITED", "Too many events.");
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return apiError(400, "INVALID_JSON", "Request body must be JSON.");
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return apiError(400, "VALIDATION_ERROR", "Invalid event payload.");
  }
  if (!isAllowedEventName(parsed.data.name)) {
    return apiError(400, "UNKNOWN_EVENT", "Event name is not allowlisted.");
  }

  const row = {
    name: parsed.data.name,
    payload: parsed.data.payload ?? {},
    anonymous_session_id: parsed.data.anonymousSessionId ?? null,
  };

  const supabase = getServiceSupabase();
  if (supabase) {
    const { error } = await supabase.from("analytics_events").insert(row);
    if (error) {
      return apiError(502, "EVENT_STORE_ERROR", error.message);
    }
  } else {
    stubAnalyticsEvents.push({ ...row, created_at: new Date().toISOString() });
  }

  return apiOk({ ok: true });
}
