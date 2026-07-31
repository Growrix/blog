import { z } from "zod";
import { apiError, apiOk } from "@/lib/api/errors";
import { subscribeNewsletter } from "@/lib/newsletter/subscribe";
import {
  clientKey,
  rateLimit,
  readLimit,
} from "@/lib/security/rate-limit";

const bodySchema = z.object({
  email: z.string().email(),
  source: z.string().max(120).optional(),
  leadMagnet: z.string().max(160).optional(),
  idempotencyKey: z.string().max(120).optional(),
});

export async function POST(request: Request) {
  const limited = rateLimit(
    clientKey(request, "newsletter"),
    readLimit("RATE_LIMIT_NEWSLETTER_MAX", 10),
    readLimit("RATE_LIMIT_NEWSLETTER_WINDOW_MS", 60_000),
  );
  if (!limited.ok) {
    return apiError(429, "RATE_LIMITED", "Too many subscribe attempts.", {
      retryAfterSec: limited.retryAfterSec,
    });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return apiError(400, "INVALID_JSON", "Request body must be JSON.");
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return apiError(400, "VALIDATION_ERROR", "Invalid subscribe payload.", {
      issues: parsed.error.flatten(),
    });
  }

  const result = await subscribeNewsletter(parsed.data);
  if (result.status === "error") {
    return apiError(502, "NEWSLETTER_PROVIDER_ERROR", result.message);
  }

  return apiOk({ ok: true, status: result.status, mode: result.mode });
}
