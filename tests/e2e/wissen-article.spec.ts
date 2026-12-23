import { expect, test } from "@playwright/test"

// BexoPageShell keeps mobile and desktop markup in the DOM; article title must not duplicate h1.
const ARTICLE_PATH = "/wissen/seo-schweizer-kmu-einstiegsguide-2026"

test.describe("Wissen article page", () => {
  test("has exactly one h1 in the DOM", async ({ page }) => {
    await page.goto(ARTICLE_PATH)
    await expect(page.locator("h1")).toHaveCount(1)
    await expect(page.locator(".bexo-canvas-wrap h1")).toHaveCount(1)
    await expect(page.locator(".bexo-mobile h1")).toHaveCount(0)
  })

  test("Zofingen case study uses the confirmed session figure everywhere", async ({
    page,
  }) => {
    await page.goto(
      "/wissen/zofingen-treuhand-seo-fallstudie-organische-besucher",
    )
    await expect(page.locator("h1")).toContainText("5'394 organische Sitzungen")
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /5’394 organische Sitzungen von Februar bis Juli 2026/,
    )
    await expect(page.locator(".bexo-canvas-wrap")).toContainText(
      "5’394 (Feb. bis Juli 2026)",
    )
    // Page source: also covers title, structured data and image texts.
    expect(await page.content()).not.toMatch(/1['’]?704/)
  })
})
