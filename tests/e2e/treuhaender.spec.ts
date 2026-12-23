import { expect, test } from "@playwright/test"

test.describe("Treuhänder desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/treuhaender")
  })

  test("shows the new texts and none of the removed ones", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      /Mehr Mandanten für Ihr\s*Treuhandbüro\.\s*Systematisch und messbar\./,
    )
    for (const name of [
      "Fachbeiträge, die Ihr Wissen zeigen",
      "Lokale Sichtbarkeit",
      "Laufende Messung",
      "Ein persönlicher Ansprechpartner",
      "Messbare Resultate im Treuhandbereich",
    ]) {
      await expect(
        desktop.getByRole("heading", { level: 3, name }),
      ).toBeVisible()
    }

    for (const removed of [
      "Ohne Werbebudget",
      "Sichtbarkeitsanalyse",
      "Termin vereinbaren",
      "1'704",
      "Engagement-Rate",
      "15+",
      "30+",
      "93%",
      "SEMrush",
      "GEO Readiness",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("shows a loaded photo for each of the six problems", async ({
    page,
  }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    for (const alt of [
      "Beratungsgespräch am Schreibtisch",
      "Laptop und Smartphones mit geöffneten Websites",
      "Grosse Uhr in Nahaufnahme",
      "Holzwürfel mit dem Schriftzug Google",
      "Fünf rote Spielfiguren in einer Reihe",
      "Smartphone mit geöffnetem ChatGPT",
    ]) {
      const photo = desktop.getByRole("img", { name: alt })
      await photo.scrollIntoViewIfNeeded()
      await expect
        .poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0)
    }
  })

  test("shows the case study figures with their source", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    for (const text of [
      "+200%",
      "+302%",
      "5'394",
      "Sitzungen aus der Google-Suche",
      "21 Mt.",
      "16 Mt.",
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
        "Unternehmen, die uns vertrauen.",
        "Warum Mandanten Ihr Treuhandbüro bei Google nicht finden.",
        "Ein Treuhandbüro. 21 Monate Messzeitraum.",
        "SEO und Sichtbarkeit für Treuhandbüros, konkret umgesetzt.",
        "Von der Analyse zum Ergebnis in vier Schritten.",
        "Warum Treuhandbüros Bexolutions wählen",
        "KI-Sichtbarkeit für Treuhandbüros",
        "Was Treuhänder uns am häufigsten fragen.",
        "Bereit für mehr Mandanten über Google?",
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
    const answer = last.getByText("Sie kennen den Preis vor dem Start")
    const closing = desktop.getByRole("heading", {
      name: "Bereit für mehr Mandanten über Google?",
    })
    await expect(async () => {
      if (!(await answer.isVisible())) await last.locator("summary").click()
      await expect(answer).toBeVisible({ timeout: 500 })
      const a = await last.boundingBox()
      const b = await closing.boundingBox()
      expect(b!.y).toBeGreaterThan(a!.y + a!.height + 200)
    }).toPass()
    await checkOrder()
  })

  test("buttons lead to a real target", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const calendly = "https://calendly.com/bexolutions/discovery-call"
    for (const [name, href] of [
      ["Gratis Website-Analyse starten", "/kontakt"],
      ["Zur Fallstudie", "/referenz-zofingen"],
      ["Zur vollständigen Fallstudie", "/referenz-zofingen"],
      ["Mehr über KI-Sichtbarkeit erfahren", "/wissen"],
      ["Gespräch buchen", calendly],
      ["20 Minuten Gespräch buchen", calendly],
    ]) {
      await expect(
        desktop.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", href)
    }
    await expect(desktop.locator('a[href="#"]')).toHaveCount(0)
  })
})
