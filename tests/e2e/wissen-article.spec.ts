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
})
