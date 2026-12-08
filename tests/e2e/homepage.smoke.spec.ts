import { expect, test } from "@playwright/test"

test.describe("Homepage smoke", () => {
  test("has visible FAQ content without FAQPage JSON-LD", async ({ page }) => {
    await page.goto("/")
    const html = await page.content()
    expect(html).not.toContain("FAQPage")
    // Scope to desktop canvas: mobile + desktop FAQ markup both stay in the DOM.
    const desktop = page.locator(".bexo-canvas-wrap")
    await expect(
      desktop.getByText("Was macht Bexolutions genau?"),
    ).toBeVisible()
    await expect(
      desktop.getByText(/Bexolutions entwickelt das komplette Marketingsystem/),
    ).toBeVisible()
  })

  test("renders the Bexolutions home at / and toggles the FAQ", async ({
    page,
  }) => {
    await page.goto("/")
    const desktop = page.locator(".bexo-canvas-wrap")

    // Hero of the Bexolutions design
    await expect(desktop.getByText("Better Marketing Systems.")).toBeVisible()
    // Wordmark may sit below the fold in the fixed desktop canvas.
    await expect(
      desktop.getByRole("img", { name: "BEXOLUTIONS", exact: true }).first(),
    ).toBeAttached()

    const faqHeading = desktop.getByRole("heading", {
      name: /Was KMU-Inhaber uns am häufigsten fragen\./,
    })
    await expect(faqHeading).toBeVisible()

    // FAQ native <details> accordion: open by default, clicking the summary collapses it
    const firstFaq = desktop.locator("details.faq-item").first()
    await expect(firstFaq).toHaveAttribute("open", "")
    await expect(
      firstFaq.getByText(
        /Bexolutions entwickelt das komplette Marketingsystem/,
      ),
    ).toBeVisible()

    await firstFaq.locator("summary").click()
    await expect(firstFaq).not.toHaveAttribute("open", "")
  })

  test("serves robots, sitemaps, and llms routes", async ({
    page,
    request,
  }) => {
    await page.goto("/")

    const robotsResponse = await request.get("/robots.txt")
    expect(robotsResponse.ok()).toBeTruthy()
    const robotsBody = await robotsResponse.text()
    expect(robotsBody).toContain("Sitemap:")

    const sitemapResponse = await request.get("/sitemap.xml")
    expect(sitemapResponse.ok()).toBeTruthy()
    const sitemapBody = await sitemapResponse.text()
    expect(sitemapBody).toContain("<urlset")
    expect(sitemapBody).toContain("<loc>")
    expect(sitemapBody).toContain("/wissen")
    expect(sitemapBody).not.toContain("cookie-einstellungen")

    const llmsResponse = await request.get("/llms.txt")
    expect(llmsResponse.ok()).toBeTruthy()
    const llmsBody = await llmsResponse.text()
    expect(llmsBody).toContain("# Bexolutions")
    expect(llmsBody).toContain("## Seiten")
    expect(llmsBody).toContain("## Wissen")
    expect(llmsBody).toContain("/wissen/")

    const llmsFullResponse = await request.get("/llms-full.txt")
    expect(llmsFullResponse.ok()).toBeTruthy()
    const llmsFullBody = await llmsFullResponse.text()
    expect(llmsFullBody).toContain("# Bexolutions")
    expect(llmsFullBody).toContain("(Full)")
    expect(llmsFullBody).toContain("TL;DR:")
  })
})
