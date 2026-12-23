import { expect, test } from "@playwright/test"

const CALENDLY_URL = "https://calendly.com/bexolutions/discovery-call"

test.describe("Kontakt desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/kontakt")
  })

  test("shows the new texts, without the old ones", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      /Wir sind für Sie da\.\s*Schreiben Sie uns\s*oder buchen Sie direkt\./,
    )
    for (const text of [
      "Für die Gratis Website-Analyse brauchen wir Ihre Website.",
      "Gespräch von 20 Minuten",
      "Wählen Sie einen Termin mit Balaram Furrer.",
      "Schweiz, Hauptsitz",
      "Wir behandeln Ihre Angaben vertraulich.",
      "Website-Analyse und persönliche Antwort in 1 bis 2 Arbeitstagen.",
      "Die Website-Analyse ist kostenlos und unverbindlich.",
      "Sitz in Hunzenschwil, Kanton Aargau.",
      "Zofingen Treuhand AG, mehr Anfragen über Google",
      "Entdecken Sie unser Wissen",
    ]) {
      await expect(desktop).toContainText(text)
    }
    for (const removed of [
      "Sichtbarkeitsanalyse",
      "1 Werktag",
      "nicht an Dritte",
      "seit 2019",
      "+200%",
      "Termin vereinbaren",
      // No tool delivers an instant result yet.
      "sofort",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("sections follow each other without overlapping", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    let previousBottom = 0
    for (const [name, section] of [
      ["title", desktop.getByRole("heading", { level: 1 })],
      ["form", desktop.locator("section", { has: page.locator("form") })],
      ["map", desktop.locator("section", { has: page.locator("iframe") })],
      ["badges", desktop.getByText("Vertraulich", { exact: true })],
      ["links", desktop.locator("section", { hasText: "Noch nicht sicher?" })],
      ["footer", desktop.locator("footer")],
    ] as const) {
      const box = await section.boundingBox()
      expect(box!.y, name).toBeGreaterThanOrEqual(previousBottom)
      previousBottom = box!.y + box!.height
    }
  })

  test("buttons lead to a real target", async ({ page }) => {
    const desktop = page.locator(".bexo-canvas-wrap")
    const booking = desktop.getByRole("link", { name: "Gespräch buchen" })
    await expect(booking).toHaveCount(2)
    for (const link of await booking.all()) {
      await expect(link).toHaveAttribute("href", CALENDLY_URL)
    }
    for (const [name, href] of [
      [/Zofingen Treuhand AG/, "/referenz-zofingen"],
      [/Entdecken Sie unsere Leistungen/, "/leistungen"],
      [/Entdecken Sie unser Wissen/, "/wissen"],
    ] as const) {
      await expect(desktop.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      )
    }
  })
})

for (const [layout, width, wrap] of [
  ["desktop", 1512, ".bexo-canvas-wrap"],
  ["mobile", 390, ".bexo-mobile"],
] as const) {
  test(`${layout} form asks for the website and sends it`, async ({ page }) => {
    let requestBody = null as Record<string, any> | null
    await page.route("**/api/forms/kontakt", async (route) => {
      requestBody = route.request().postDataJSON()
      await route.fulfill({ json: { ok: true } })
    })
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/kontakt")
    await page.waitForLoadState("networkidle")

    const form = page.locator(`${wrap} form`)
    const topic = form.getByLabel("Thema")
    const website = form.getByLabel("Website", { exact: true })
    await expect(topic).toHaveValue("Website-Analyse")
    await expect(website).toHaveAttribute("required", "")

    // Other requests do not need a website.
    await topic.selectOption("Allgemeine Anfrage")
    await expect(website).not.toHaveAttribute("required", "")
    await topic.selectOption("Website-Analyse")

    await form.getByLabel("Vorname").fill("Test")
    await form.getByLabel("Nachname").fill("Person")
    await form.getByLabel("E-Mail").fill("test.person@example.com")
    await website.fill("www.example.com")
    await form.getByLabel("Nachricht").fill("Bitte um Analyse")
    await form.getByRole("button", { name: "Nachricht senden" }).click()

    // The page gets shorter after sending; the confirmation must stay in view.
    const confirmation = page.locator(`${wrap} [role=status]`)
    await expect(confirmation).toBeInViewport({ ratio: 1 })
    await expect(confirmation).toBeFocused()
    expect(requestBody).toMatchObject({
      topic: "Website-Analyse",
      website: "www.example.com",
    })
  })
}

test("mobile texts match the website analysis", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/kontakt")
  const mobile = page.locator(".bexo-mobile")
  for (const text of [
    "Für die Gratis Website-Analyse brauchen wir Ihre Website.",
    "Gespräch von 20 Minuten",
    "Website-Analyse und persönliche Antwort in 1 bis 2 Arbeitstagen.",
    "Die Website-Analyse ist kostenlos und unverbindlich.",
  ]) {
    await expect(mobile).toContainText(text)
  }
  for (const removed of ["Sichtbarkeitsanalyse", "1 Werktag"]) {
    await expect(mobile).not.toContainText(removed)
  }
})

for (const path of ["/", "/leistungen", "/treuhaender"]) {
  test(`${path} does not promise an instant analysis`, async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto(path)
    const desktop = page.locator(".bexo-canvas-wrap")
    await expect(desktop).toContainText("Gratis Website-Analyse")
    // textContent also covers closed FAQ answers that are in the page.
    expect(await page.content()).not.toMatch(/sofort/i)
  })
}
