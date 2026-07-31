import { expect, test } from "@playwright/test";

test.describe("release gates", () => {
  test("homepage loads with brand, nav, and trust links", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBeTruthy();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /AI Content and Affiliate Platform/i,
      }),
    ).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Methodology" }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Affiliate Disclosure" }),
    ).toBeVisible();
  });

  test("review page shows verdict, evidence, disclosure, and CTA", async ({
    page,
  }) => {
    await page.goto("/reviews/notion-ai");
    await expect(
      page.getByRole("heading", { name: /Notion AI Review/i }),
    ).toBeVisible();
    await expect(page.getByText("Hands-on tested")).toBeVisible();
    await expect(
      page.getByRole("complementary", { name: "Affiliate disclosure" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /View Notion AI/i }),
    ).toBeVisible();
  });

  test("comparison matrix renders", async ({ page }) => {
    await page.goto("/comparisons/jasper-vs-notion-ai");
    await expect(
      page.getByRole("region", { name: "Comparison matrix" }),
    ).toBeVisible();
    await expect(page.getByRole("columnheader", { name: "Jasper" })).toBeVisible();
  });

  test("health endpoint is ok", async ({ request }) => {
    const res = await request.get("/api/v1/health");
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    expect(json.ok).toBe(true);
  });

  test("affiliate unknown link returns 404 JSON", async ({ request }) => {
    const res = await request.get("/api/v1/affiliate/r/does-not-exist");
    expect(res.status()).toBe(404);
    const json = await res.json();
    expect(json.error.code).toBe("AFFILIATE_LINK_UNAVAILABLE");
  });

  test("affiliate known stub link redirects", async ({ request }) => {
    const res = await request.get("/api/v1/affiliate/r/notion-ai-demo", {
      maxRedirects: 0,
    });
    expect(res.status()).toBe(302);
    expect(res.headers()["location"]).toContain("https://");
  });

  test("newsletter subscribe validates empty/invalid", async ({ request }) => {
    const res = await request.post("/api/v1/newsletter/subscribe", {
      data: { email: "not-an-email" },
    });
    expect(res.status()).toBe(400);
  });

  test("newsletter subscribe stub success", async ({ request }) => {
    const res = await request.post("/api/v1/newsletter/subscribe", {
      data: {
        email: "founder@example.com",
        source: "e2e",
        leadMagnet: "AI Tool Stack Checklist",
      },
    });
    expect(res.ok()).toBeTruthy();
    const json = await res.json();
    expect(json.ok).toBe(true);
  });

  test("cms webhook rejects when secret missing without stub header", async ({
    request,
  }) => {
    const res = await request.post("/api/v1/cms/webhook", {
      data: { _type: "review" },
    });
    expect(res.status()).toBe(503);
  });

  test("admin freshness closed without Clerk", async ({ request }) => {
    const res = await request.get("/api/v1/admin/freshness");
    expect([401, 503]).toContain(res.status());
  });

  test("security headers present on homepage", async ({ page }) => {
    const response = await page.goto("/");
    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["content-security-policy"]).toBeTruthy();
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });
});
