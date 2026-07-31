import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifySanityWebhookSignature } from "@/lib/security/webhook";

describe("sanity webhook signature", () => {
  it("accepts valid signatures", () => {
    const body = '{"_type":"review"}';
    const secret = "test-secret";
    const sig = createHmac("sha256", secret).update(body).digest("hex");
    expect(verifySanityWebhookSignature(body, sig, secret)).toBe(true);
    expect(verifySanityWebhookSignature(body, `sha256=${sig}`, secret)).toBe(
      true,
    );
  });

  it("rejects invalid signatures", () => {
    expect(
      verifySanityWebhookSignature('{"a":1}', "deadbeef", "test-secret"),
    ).toBe(false);
    expect(verifySanityWebhookSignature("{}", null, "test-secret")).toBe(false);
  });
});
