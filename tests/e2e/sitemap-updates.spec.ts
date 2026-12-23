import { expect, test } from "@playwright/test"

const CHECK = "/google-sichtbarkeit-check"
const GBP_ARTICLE = "/wissen/google-business-profile-optimieren"

// Exact title tags from version 3 of the sitemap in Figma (max. 60 characters).
const TITLES: Record<string, string> = {
  "/": "Online Marketing für KMU: mehr Anfragen statt nur Besucher",
  "/leistungen": "Leistungen: Website, SEO, LinkedIn und Ansprache für KMU",
  "/wissen": "Wissen für KMU: SEO, GEO und Online Marketing",
  "/treuhaender": "SEO für Treuhänder: Mehr Mandanten über Google",
  "/referenz-zofingen": "Referenz Zofingen Treuhand: mehr Mandate über Google",
  "/ueber-uns": "Über Bexolutions: Marketing-Agentur in Hunzenschwil",
  "/kontakt": "Kontakt und Termin | Bexolutions Hunzenschwil",
  [CHECK]: "Google-Sichtbarkeit prüfen: Gratis-Check für KMU",
  "/wissen/seo-treuhandbuero-schweiz-mandanten-google":
    "SEO für Treuhandbüros: Mandanten über Google gewinnen",
}

test.describe("Sitemap version 3 on existing pages", () => {
  for (const [path, title] of Object.entries(TITLES)) {
    test(`${path} has the planned title tag`, async ({ page }) => {
      expect(title.length).toBeLessThanOrEqual(60)
      await page.goto(path)
      await expect(page).toHaveTitle(title)
    })
  }

  test("the homepage links to the visibility check", async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/")
    const card = page
      .locator(".bexo-canvas-wrap article")
      .filter({ hasText: "Local SEO & Google Sichtbarkeit" })
    const link = card.getByRole("link", {
      name: "Gratis-Check Google-Sichtbarkeit",
    })
    await expect(link).toHaveAttribute("href", CHECK)
    // The added link must stay inside the fixed-height card.
    const cardBox = (await card.boundingBox())!
    const linkBox = (await link.boundingBox())!
    expect(linkBox.y + linkBox.height).toBeLessThan(cardBox.y + cardBox.height)
    await link.click()
    await expect(page).toHaveURL(new RegExp(`${CHECK}$`))
  })

  for (const [path, href] of [
    [GBP_ARTICLE, CHECK],
    ["/wissen/local-seo-schweiz-google-maps-platz-1-kmu", CHECK],
    ["/wissen/google-maps-vs-organische-suche-kmu-schweiz", CHECK],
    ["/wissen/seo-treuhandbuero-schweiz-mandanten-google", "/treuhaender"],
  ] as const) {
    test(`${path} links to ${href} on desktop and mobile`, async ({ page }) => {
      await page.goto(path)
      for (const layout of [".bexo-canvas-wrap", ".bexo-mobile"]) {
        await expect(
          page.locator(`${layout} .prose a[href="${href}"]`),
        ).toHaveCount(1)
      }
    })
  }

  test("the Google Business Profile article has all 10 measures", async ({
    page,
  }) => {
    await page.goto(GBP_ARTICLE)
    const eyebrows = Array.from(
      { length: 10 },
      (_, i) => `MASSNAHME ${String(i + 1).padStart(2, "0")}`,
    )
    for (const layout of [".bexo-canvas-wrap", ".bexo-mobile"]) {
      await expect(
        page.locator(layout).getByText(/^\s*MASSNAHME \d\d\s*$/),
      ).toHaveText(eyebrows)
    }
    const desktop = page.locator(".bexo-canvas-wrap")
    await expect(desktop).toContainText(
      "Google archiviert Posts nach 6 Monaten",
    )
    await expect(desktop).not.toContainText("Posts bleiben 7 Tage sichtbar")
  })
})
