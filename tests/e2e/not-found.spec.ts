import { expect, test } from "@playwright/test"

const layouts = [
  {
    name: "desktop",
    viewport: { width: 1440, height: 900 },
    scope: ".bexo-canvas-wrap",
  },
  {
    name: "mobile",
    viewport: { width: 390, height: 844 },
    scope: ".bexo-mobile",
  },
]

const links = [
  ["Mehr Mandanten für Treuhandbüros", "/treuhaender"],
  ["Unsere Leistungen", "/leistungen"],
  ["Wissen aus der Praxis", "/wissen"],
  ["Referenz Zofingen Treuhand AG", "/referenz-zofingen"],
  ["Über uns", "/ueber-uns"],
  ["Kontakt", "/kontakt"],
  ["Zur Startseite", "/"],
  ["Gespräch buchen", "https://calendly.com/bexolutions/discovery-call"],
] as const

for (const layout of layouts) {
  test.describe(`404 page (${layout.name})`, () => {
    test.use({ viewport: layout.viewport })

    test("shows the message, the photo and the links", async ({ page }) => {
      const response = await page.goto("/diese-seite-gibt-es-nicht")
      expect(response?.status()).toBe(404)

      const content = page.locator(`${layout.scope} section`).first()
      await expect(content.getByText("404", { exact: true })).toBeVisible()
      await expect(content.getByRole("heading", { level: 1 })).toHaveText(
        /Diese Seite gibt es\s*nicht \(mehr\)\./,
      )
      await expect(content.getByRole("img")).toBeVisible()

      for (const [name, href] of links) {
        await expect(content.getByRole("link", { name })).toHaveAttribute(
          "href",
          href,
        )
      }

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow).toBeLessThanOrEqual(0)
    })

    test("leads back to the homepage", async ({ page }) => {
      await page.goto("/diese-seite-gibt-es-nicht")
      await page
        .locator(layout.scope)
        .getByRole("link", { name: "Zur Startseite" })
        .click()
      await expect(page).toHaveURL(/:\d+\/$/)
      await expect(page).toHaveTitle(/^Online Marketing für KMU/)
    })
  })
}

test.describe("404 responses", () => {
  for (const path of [
    "/404",
    "/diese-seite-gibt-es-nicht",
    "/wissen/diesen-artikel-gibt-es-nicht",
    "/kein/solcher/pfad",
  ]) {
    test(`${path} returns 404, shows the custom page at /404 and is noindex`, async ({
      page,
    }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBe(404)
      expect(response?.request().redirectedFrom()).toBeNull()
      await expect(page).toHaveURL(/:\d+\/404$/)
      await expect(page).toHaveTitle("Seite nicht gefunden — Bexolutions")
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, nofollow",
      )
      await expect(
        page.locator('script[src*="cookie-banner/latest/banner.js"]'),
      ).toHaveCount(1)
    })
  }
})
