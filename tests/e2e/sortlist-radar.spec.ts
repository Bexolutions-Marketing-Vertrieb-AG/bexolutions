import { expect, test } from "@playwright/test"

test.describe("Sortlist Radar", () => {
  test("embeds the Radar snippet with the Bexolutions profile", async ({
    page,
  }) => {
    const radarRequest = page.waitForRequest(
      (req) =>
        req.url().includes("collector.sortlist.com") ||
        req.url().includes("radar.sortlist.com"),
      { timeout: 15000 },
    )

    await page.goto("/")

    const html = await page.content()
    expect(html).toContain("collector.sortlist.com")
    expect(html).toContain("roveD6N6IvY")
    expect(html).toContain("SortlistRadar")

    await radarRequest
    await expect(page.locator("#__radar__")).toBeAttached()
  })
})
