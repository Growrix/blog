import { revalidatePath } from "next/cache";
import { apiError, apiOk } from "@/lib/api/errors";
import { env } from "@/lib/env";
import { verifySanityWebhookSignature } from "@/lib/security/webhook";

export async function POST(request: Request) {
  const body = await request.text();
  const signature =
    request.headers.get("sanity-webhook-signature") ||
    request.headers.get("x-sanity-signature");

  if (!env.sanityWebhookSecret) {
    // Local/CI without secret: accept only explicit stub header
    if (request.headers.get("x-webhook-stub") !== "1") {
      return apiError(
        503,
        "WEBHOOK_NOT_CONFIGURED",
        "SANITY_WEBHOOK_SECRET is not configured.",
      );
    }
  } else if (!verifySanityWebhookSignature(body, signature, env.sanityWebhookSecret)) {
    return apiError(401, "INVALID_SIGNATURE", "Webhook signature rejected.");
  }

  let payload: { _type?: string; slug?: { current?: string } | string } = {};
  try {
    payload = JSON.parse(body || "{}") as typeof payload;
  } catch {
    return apiError(400, "INVALID_JSON", "Webhook body must be JSON.");
  }

  const revalidated: string[] = ["/", "/newsletter"];
  const type = payload._type;
  const slug =
    typeof payload.slug === "string"
      ? payload.slug
      : payload.slug?.current;

  if (type === "review" && slug) revalidated.push(`/reviews/${slug}`);
  if (type === "bestList" && slug) revalidated.push(`/best/${slug}`);
  if (type === "comparison" && slug) revalidated.push(`/comparisons/${slug}`);
  if (type === "category" && slug) revalidated.push(`/categories/${slug}`);
  if (type === "tutorial" && slug) revalidated.push(`/tutorials/${slug}`);
  if (type === "alternativeSet" && slug) {
    revalidated.push(`/alternatives/${slug}`);
  }

  for (const path of revalidated) {
    revalidatePath(path);
  }

  return apiOk({ ok: true, revalidated });
}
