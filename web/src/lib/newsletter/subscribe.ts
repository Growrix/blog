import { createHash } from "node:crypto";
import { env, hasBeehiiv } from "@/lib/env";

export type SubscribeInput = {
  email: string;
  source?: string;
  leadMagnet?: string;
  idempotencyKey?: string;
};

export type SubscribeResult =
  | { status: "subscribed" | "pending" | "already_subscribed"; mode: "beehiiv" | "stub" }
  | { status: "error"; message: string };

function hashEmail(email: string): string {
  return createHash("sha256").update(email.toLowerCase()).digest("hex");
}

export async function subscribeNewsletter(
  input: SubscribeInput,
): Promise<SubscribeResult> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) {
    return { status: "error", message: "Valid email required." };
  }

  if (!hasBeehiiv()) {
    // Stub path for local/CI without Beehiiv keys
    void hashEmail(email);
    return { status: "pending", mode: "stub" };
  }

  const url = `https://api.beehiiv.com/v2/publications/${env.beehiivPublicationId}/subscriptions`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.beehiivApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      event_source: input.source ?? "website",
      reactivate_existing: true,
      send_welcome_email: true,
      utm_source: input.source,
      referring_site: env.appUrl,
      custom_fields: input.leadMagnet
        ? [{ name: "lead_magnet", value: input.leadMagnet }]
        : undefined,
    }),
  });

  if (res.status === 409) {
    return { status: "already_subscribed", mode: "beehiiv" };
  }
  if (!res.ok) {
    const text = await res.text();
    return {
      status: "error",
      message: `Beehiiv error (${res.status}): ${text.slice(0, 200)}`,
    };
  }
  return { status: "subscribed", mode: "beehiiv" };
}
