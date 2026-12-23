import { expect, test } from "@playwright/test"

test.describe("Zofingen reference desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/referenz-zofingen")
  })

  test("shows the new texts and none of the removed ones", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      /Zofingen Treuhand AG\.\s*Mehr Anfragen über Google,\s*Team verstärkt\./,
    )
    for (const name of [
      "SEO-Content-Strategie",
      "Fachbeiträge mit fachlicher Prüfung",
      "Google Unternehmensprofil",
      "Lokale Sichtbarkeit",
      "KI-Sichtbarkeit",
    ]) {
      await expect(
        desktop.getByRole("heading", { level: 3, name, exact: true }),
      ).toBeVisible()
    }

    for (const removed of [
      "1'704",
      "1705",
      "Engagement-Rate",
      "15+",
      "30+",
      "93%",
      "Kanal-Performance",
      "Top Rankings",
      "GEO Readiness",
      "Orbitype",
      "Sichtbarkeitsanalyse",
      "Termin vereinbaren",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("shows the figures with their source", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    for (const text of [
      "+200%",
      "+302%",
      "5'394",
      "Sitzungen aus der Google-Suche",
      "Top 3",
      "21 Mt.",
      "16 Mt.",
      "Zeitraum der Mehranfragen laut Kunde",
      "Quelle Google Search Console und Google Analytics",
    ]) {
      await expect(desktop).toContainText(text)
    }
  })

  test("keeps every section below the previous one", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    let previousBottom = -Infinity
    for (const name of [
      "SEO, Google Unternehmensprofil und lokale Sichtbarkeit, konkret umgesetzt.",
      "Was die Zahlen für das Treuhandbüro bedeuten.",
      "Mehr Anfragen für Ihr Treuhandbüro?",
      "Gefunden. Verstanden. Angefragt.",
    ]) {
      const box = await desktop
        .getByRole("heading", { level: 2, name })
        .boundingBox()
      expect(box!.y, name).toBeGreaterThan(previousBottom)
      previousBottom = box!.y + box!.height
    }
  })

  test("buttons and the article link lead to a real target", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const calendly = "https://calendly.com/bexolutions/discovery-call"
    for (const [name, href] of [
      ["Gespräch buchen", calendly],
      ["20 Minuten Gespräch buchen", calendly],
      ["Mehr über unsere Treuhand-Methode", "/leistungen"],
    ]) {
      await expect(
        desktop.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", href)
    }

    await desktop
      .getByRole("link", { name: "Zum Fachbeitrag über diese Fallstudie" })
      .click()
    await expect(page).toHaveURL(
      /\/wissen\/zofingen-treuhand-seo-fallstudie-organische-besucher$/,
    )
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      "Zofingen Treuhand AG",
    )
  })
})
