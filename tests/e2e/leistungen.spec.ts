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
      "Säule 2 · Sichtbarkeit · ab CHF 1'890 pro Monat",
      "Säule 3 · Botschaft und Beweis · ab CHF 2'990 einmalig",
      "Säule 4 · Aktive Ansprache · ab CHF 1'490 pro Monat",
    ])

    for (const removed of [
      "Säule 5",
      "Fixe Rate",
      "1'704",
      "CHF 790",
      "Orbitype",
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
      /Schnelle Website mit Nuxt/,
      /Technik und Messung für Google eingerichtet/,
      /Kontaktwege, die zur Anfrage führen/,
      /Google- und LinkedIn-Profil eingerichtet/,
    ])

    const visibility = pillar("Säule 2 · Sichtbarkeit")
    await expect(visibility.locator("li")).toHaveText([
      /Laufend Artikel, Google- und LinkedIn-Beiträge/,
      /Inhalte, die auch KI-Assistenten gut verstehen/,
      /Google-Profil überarbeitet und gepflegt/,
      /Über 30 Einträge in Verzeichnissen und Karten/,
      /Antworten auf Bewertungen und Vorlage für neue/,
      /Report und persönliche Besprechung jeden Monat/,
      /Laufzeit mindestens 12 Monate/,
    ])
    await expect(visibility).not.toContainText("separat buchbar")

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

  test("keeps each pillar price apart from the smaller single offer", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const pillar = (n: number) =>
      desktop.locator("section").filter({
        has: page.getByRole("heading", { level: 2, name: `Säule ${n} ·` }),
      })

    for (const [n, note, price] of [
      [
        1,
        "Im Fundament ist die Einrichtung des Google Unternehmensprofils und von LinkedIn enthalten. Die Website allein gibt es ab CHF 4'997.",
        "CHF 4'997",
      ],
      [
        2,
        "Die Säule Sichtbarkeit ist das vollständige System. SEO und GEO allein gibt es ab CHF 1'500 pro Monat.",
        "CHF 1'500",
      ],
    ] as const) {
      await expect(pillar(n).getByText(note, { exact: true })).toBeVisible()
      await expect(desktop.getByText(price)).toHaveCount(1)
    }

    const outreach = pillar(4)
    await expect(
      outreach.getByText("Einrichtung CHF 497 einmalig.", { exact: true }),
    ).toBeVisible()
    await expect(outreach).toContainText("per LinkedIn oder E-Mail")
    await expect(outreach).toContainText(
      "Den zweiten Kanal gibt es zum Festpreis in der Offerte.",
    )

    // The texts and the list of a pillar end above the next section.
    for (const n of [1, 2, 3]) {
      const next = await pillar(n + 1).boundingBox()
      for (const part of [
        pillar(n).locator("p").last(),
        pillar(n).locator("ul").locator(".."),
      ]) {
        const box = await part.boundingBox()
        expect(box!.y + box!.height, `pillar ${n}`).toBeLessThan(next!.y - 10)
      }
    }
    const lastText = await outreach.locator("p").last().boundingBox()
    const section = await outreach.boundingBox()
    expect(lastText!.y + lastText!.height).toBeLessThan(
      section!.y + section!.height - 10,
    )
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

test("Leistungen names no platform on desktop or mobile", async ({ page }) => {
  await page.goto("/leistungen")
  const text = await page.locator("body").textContent()
  expect(text).toContain("StoryBrand kombiniert mit KI-Technologie.")
  expect(text).toContain("Benötigte Lizenzen werden vor dem Start ausgewiesen.")
  expect(text).not.toContain("Orbitype")
})
