import { describe, expect, it } from "vitest";
import {
  isAllowlistedDestination,
  isValidLinkKey,
} from "@/lib/affiliate/link-key";

describe("link-key", () => {
  it("accepts safe link keys", () => {
    expect(isValidLinkKey("notion-ai-demo")).toBe(true);
    expect(isValidLinkKey("a1")).toBe(true);
  });

  it("rejects unsafe link keys", () => {
    expect(isValidLinkKey("../evil")).toBe(false);
    expect(isValidLinkKey("UPPER")).toBe(false);
    expect(isValidLinkKey("")).toBe(false);
  });

  it("only allows https destinations", () => {
    expect(isAllowlistedDestination("https://example.com/x")).toBe(true);
    expect(isAllowlistedDestination("http://example.com/x")).toBe(false);
    expect(isAllowlistedDestination("javascript:alert(1)")).toBe(false);
  });
});
