import { expect, test } from "@playwright/test"

const sections = [
  ["KI-Sichtbarkeit", "ki-geo", true],
  ["Local SEO", "local-seo", true],
  ["SEO für KMU", "seo-fuer-kmu", true],
  ["Treuhand-spezifisch", "treuhand-spezifisch", true],
  ["LinkedIn & Personal Branding", "linkedin-personal-branding", false],
] as const

test.describe("Wissen desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/wissen")
  })

  test("shows the new texts and none of the removed ones", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      /Wissen aus der Praxis\.\s*SEO, Google und KI-Sichtbarkeit für inhabergeführte KMU\./,
    )
    for (const removed of [
      "ohne Theorie",
      "über 100 KMU",
      "KI & GEO",
      "Umsetzung ist besser",
      "Wissen nach Thema",
      "Sichtbarkeitsanalyse",
      "Termin vereinbaren",
      "E-Mail-Adresse",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("shows real articles with their own picture and a working link", async ({
    page,
    request,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const cards = desktop.locator('a[href^="/wissen/"]:has(h3)')
    await expect(cards).toHaveCount(15)

    const hrefs = await cards.evaluateAll((els) =>
      els.map((el) => el.getAttribute("href")!),
    )
    expect(new Set(hrefs).size).toBe(15)

    for (const [i, href] of hrefs.entries()) {
      const photo = cards.nth(i).locator("img")
      await expect(photo).toHaveAttribute(
        "src",
        new RegExp(`/images/blog/${href.replace("/wissen/", "")}/hero\\.jpg`),
      )
      await photo.scrollIntoViewIfNeeded()
      await expect
        .poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0)
      expect((await request.get(href)).status(), href).toBe(200)
    }

    await expect(
      desktop.getByRole("heading", { level: 2, name: "Kundenwert berechnen" }),
    ).toBeVisible()
    await expect(
      desktop.getByRole("link", { name: "Weiterlesen →" }),
    ).toHaveAttribute("href", "/wissen/kundenwert-berechnen-kmu")
  })

  test("keeps every section below the previous one", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    let previousBottom = -Infinity
    for (const name of [
      "Kundenwert berechnen",
      ...sections.map(([label]) => label),
      "Neues Wissen direkt in Ihr Postfach.",
      "Sie möchten umsetzen, was Sie hier lesen?",
      "Gefunden. Verstanden. Angefragt.",
    ]) {
      const box = await desktop
        .getByRole("heading", { level: 2, name, exact: true })
        .boundingBox()
      expect(box!.y, name).toBeGreaterThan(previousBottom)
      previousBottom = box!.y + box!.height
    }
  })

  test("every topic leads to all of its articles", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    for (const [label, slug, hasMore] of sections) {
      const href = `/wissen?kategorie=${slug}`
      await expect(
        desktop.getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("href", href)
      const more = desktop.getByRole("link", {
        name: `Mehr anzeigen: ${label}`,
      })
      await expect(more).toHaveCount(hasMore ? 1 : 0)
      if (hasMore) await expect(more).toHaveAttribute("href", href)
    }

    await page.goto("/wissen?kategorie=local-seo")
    await expect(desktop.locator('a[href^="/wissen/"]')).toHaveCount(4)
    await expect(
      desktop.locator('a[href="/wissen/google-business-profile-optimieren"]'),
    ).toBeVisible()
  })

  test("buttons lead to a real target", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const calendly = "https://calendly.com/bexolutions/discovery-call"
    for (const [name, href] of [
      ["Gespräch buchen", calendly],
      ["20 Minuten Gespräch buchen", calendly],
      ["Anmelden", "/kontakt"],
    ] as const) {
      await expect(
        desktop.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", href)
    }
    await expect(desktop.locator('a[href="#"]')).toHaveCount(0)
  })
})
