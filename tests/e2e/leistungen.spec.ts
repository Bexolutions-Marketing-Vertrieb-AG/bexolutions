import { expect, test } from "@playwright/test"

test.describe("Leistungen desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/leistungen")
  })

  test("shows the four pillars with the confirmed prices", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      /SEO, Website und Google Sichtbarkeit\s*als ein System, das zu Anfragen führt\./,
    )
    await expect(
      desktop.getByRole("heading", { level: 2, name: /^Säule \d/ }),
    ).toHaveText([
      "Säule 1 · Fundament · ab CHF 5'490 einmalig",
      "Säule 2 · Sichtbarkeit · ab CHF 1'500 pro Monat",
      "Säule 3 · Botschaft und Beweis · ab CHF 2'990 einmalig",
      "Säule 4 · Aktive Ansprache · ab CHF 1'490 pro Monat",
    ])

    for (const removed of [
      "Säule 5",
      "Fixe Rate",
      "1'704",
      "CHF 4'997",
      "CHF 1'890",
      "CHF 790",
      "Orbitype-Lizenz",
      "Sichtbarkeitsanalyse",
      "Termin vereinbaren",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("lists only what the price of pillars 1 to 3 includes", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const pillar = (name: string) =>
      desktop
        .locator("section")
        .filter({ has: page.getByRole("heading", { level: 2, name }) })

    const foundation = pillar("Säule 1 · Fundament")
    await expect(foundation.locator("li")).toHaveText([
      /Gratis Website-Analyse als Start/,
      /Website-Aufbau nach StoryBrand/,
      /Schnelle Website mit Nuxt und Orbitype/,
      /Technik und Messung für Google eingerichtet/,
      /Kontaktwege, die zur Anfrage führen/,
      /Google- und LinkedIn-Profil eingerichtet/,
    ])

    const visibility = pillar("Säule 2 · Sichtbarkeit")
    await expect(visibility.locator("li")).toHaveText([
      /Laufend neue Artikel für Ihre Website/,
      /Zu jedem Thema ein Google- und ein LinkedIn-Beitrag/,
      /Inhalte, die auch KI-Assistenten gut verstehen/,
      /Wöchentlicher Bericht per E-Mail/,
      /Persönliche Besprechung einmal pro Monat/,
      /Laufzeit mindestens 6 Monate/,
    ])
    await expect(visibility).toContainText(
      "Google Unternehmensprofil, Verzeichnissen und Bewertungen ist separat buchbar",
    )

    const proof = pillar("Säule 3 · Botschaft und Beweis")
    await expect(proof.locator("li")).toHaveText([
      /Botschaft nach StoryBrand, als Dokument für Sie/,
      /Zwei vertiefte Fachbeiträge mit Interview/,
      /Eine Fallstudie, mit Freigabe Ihres Kunden/,
      /Report während drei Monaten/,
      /Foto und Video als optionale Ergänzung/,
    ])
    await expect(proof).not.toContainText("Newsletter")
    await expect(proof).not.toContainText("Keyword-Analyse")
  })

  test("shows the case study figures with their source", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    for (const text of [
      "+200%",
      "+302%",
      "5'394",
      "Sitzungen aus der Google-Suche",
      "Quelle Google Search Console und Google Analytics",
    ]) {
      await expect(desktop).toContainText(text)
    }
  })

  test("keeps every section below the previous one, also with open answers", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const faq = desktop.locator("details")
    await expect(faq).toHaveCount(7)

    const checkOrder = async () => {
      let previousBottom = -Infinity
      for (const name of [
        "Vier Säulen, ein Ziel. Die passende Anfrage.",
        "Kein Flickenteppich. Ein System.",
        "Alles aus einer Hand. Preise im Voraus.",
        "Zofingen Treuhand AG als Beispiel.",
        "Was KMU-Inhaber uns zu unseren Leistungen fragen.",
        "Sind Sie Treuhänder oder Steuerberater?",
        "Bereit zu erfahren, welche Leistungen Ihr KMU jetzt braucht?",
        "Gefunden. Verstanden. Angefragt.",
      ]) {
        const box = await desktop
          .getByRole("heading", { level: 2, name })
          .boundingBox()
        expect(box!.y, name).toBeGreaterThan(previousBottom)
        previousBottom = box!.y + box!.height
      }
    }
    await checkOrder()

    const last = faq.last()
    const answer = last.getByText("Ihr Profil und Ihre Reputation")
    const banner = desktop.getByRole("heading", {
      name: "Sind Sie Treuhänder oder Steuerberater?",
    })
    await expect(async () => {
      if (!(await answer.isVisible())) await last.locator("summary").click()
      await expect(answer).toBeVisible({ timeout: 500 })
      const a = await last.boundingBox()
      const b = await banner.boundingBox()
      expect(b!.y).toBeGreaterThan(a!.y + a!.height + 85)
    }).toPass()
    await checkOrder()
  })

  test("buttons lead to a real target", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    await expect(
      desktop.getByRole("link", { name: "Gespräch buchen" }),
    ).toHaveAttribute("href", "https://calendly.com/bexolutions/discovery-call")
    const analyse = desktop.getByRole("link", {
      name: "Gratis Website-Analyse starten",
    })
    await expect(analyse).toHaveCount(2)
    for (const link of await analyse.all()) {
      await expect(link).toHaveAttribute("href", "/kontakt")
    }
    await expect(desktop.locator('a[href="#"]')).toHaveCount(0)
  })
})
