import { expect, test } from "@playwright/test"

test.describe("Über uns desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/ueber-uns")
  })

  test("shows the new sections in order, without the old ones", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      "Das Team, das inhabergeführte KMU in der Deutschschweiz zu Anfragen führt",
    )

    let previousBottom = 0
    for (const name of [
      "Ihre Kunden entscheiden in vier Schritten.",
      "Sichtbarkeit der Websites, die wir betreuen.",
      "Warum wir tun, was wir tun.",
      "Nicht Versprechen. Prinzipien.",
      "Ein Netzwerk, das für Sie arbeitet.",
      "Sie haben Ziele. Wir sind interessiert.",
    ]) {
      const heading = desktop.getByRole("heading", { level: 2, name })
      await expect(heading).toBeVisible()
      const box = await heading.boundingBox()
      expect(box!.y, name).toBeGreaterThan(previousBottom)
      previousBottom = box!.y + box!.height
    }

    await expect(desktop.locator(".visibility-num")).toHaveText([
      "15",
      "+2,7 Mio.",
      "+70'000",
    ])

    for (const removed of [
      "Wir leben Marketing.",
      "12 Spezialisten",
      "Keine Screenshots.",
      "1'704",
      "Philippe Bally",
      "Unternehmen, die uns vertrauen.",
      "Wie wir denken",
      "Reseller-Partner",
      "Area Director",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("lists the ten team members with name, role and photo", async ({
    page,
  }) => {
    const cards = page.locator(".bexo-canvas-wrap .team-card")
    await expect(cards).toHaveText([
      /Balaram Furrer\s*Geschäftsführer/,
      /Georges Mauch\s*Stv\. Geschäftsführer/,
      /Silvia Mondragon\s*Projektleiterin/,
      /Andrijana Stojanovic\s*Backoffice/,
      /Alberto Culebro\s*Webentwickler/,
      /Fernanda Arciniega\s*Grafik Designerin/,
      /Marc Krahnich\s*SEO Experte/,
      /Chris Burger\s*Strategischer Berater/,
      /Peter Gustafson\s*Ads Manager/,
      /Darko Djalovic\s*Foto- und Videopartner/,
    ])
    await cards.last().scrollIntoViewIfNeeded()
    for (const img of await cards.locator("img").all()) {
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0)
    }
  })

  test("buttons lead to a real target", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const booking = desktop.getByRole("link", { name: "Gespräch buchen" })
    await expect(booking).toHaveCount(3)
    for (const link of await booking.all()) {
      await expect(link).toHaveAttribute(
        "href",
        "https://calendly.com/bexolutions/discovery-call",
      )
    }
    await expect(
      desktop.getByRole("link", { name: "Spontanbewerbung senden" }),
    ).toHaveAttribute(
      "href",
      "mailto:info@bexolutions.ch?subject=Spontanbewerbung",
    )
    await expect(desktop.locator('a[href="#"]')).toHaveCount(0)
  })
})
