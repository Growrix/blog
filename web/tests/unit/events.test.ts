import { describe, expect, it } from "vitest";
import { isAllowedEventName } from "@/lib/analytics/events";

describe("analytics events", () => {
  it("allowlists launch events", () => {
    expect(isAllowedEventName("affiliate_click")).toBe(true);
    expect(isAllowedEventName("newsletter_signup")).toBe(true);
  });

  it("rejects unknown events", () => {
    expect(isAllowedEventName("password_dump")).toBe(false);
  });
});
