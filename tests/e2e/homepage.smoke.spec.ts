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
      desktop.getByText("Häufige Fragen zu Online Marketing und SEO für KMU"),
    ).toBeVisible()
  })

  test("renders the Bexolutions home at / and toggles the FAQ", async ({
    page,
  }) => {
    await page.goto("/")
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(desktop.getByRole("heading", { level: 1 })).toHaveText(
      "Online Marketing für inhabergeführte KMU in der Deutschschweiz",
    )

    // FAQ native <details> accordion: closed by default, the summary toggles it
    const firstFaq = desktop.locator("details.faq-item").first()
    const answer = firstFaq.getByText(/Wir helfen KMU, online gefunden/)
    await expect(answer).toBeHidden()
    await firstFaq.locator("summary").click()
    await expect(answer).toBeVisible()
    await firstFaq.locator("summary").click()
    await expect(answer).toBeHidden()
  })

  test("desktop home shows the new sections in order, without the old ones", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/")
    const desktop = page.locator(".bexo-canvas-wrap")

    const headings = [
      "Diese KMU vertrauen uns",
      /Zofingen Treuhand AG\s*21 Monate, mehr Anfragen über Google/,
      "Ihre Firma ist gut, aber online kaum zu finden?",
      "Online Marketing aus einer Hand, das Interessenten zu Anfragen führt",
      "Von der Gratis Website-Analyse zur Anfrage in vier Schritten",
      /Warum KMU in der Deutschschweiz\s*auf Bexolutions setzen\./,
      /Treuhänder oder Steuerberater\?\s*SEO, die Mandanten bringt!/,
      "Häufige Fragen zu Online Marketing und SEO für KMU",
      /Wo steht Ihre Website heute\?\s*Wählen Sie Ihren Einstieg\./,
    ]
    let previousBottom = 0
    for (const name of headings) {
      const heading = desktop.getByRole("heading", { level: 2, name })
      await expect(heading).toBeVisible()
      const box = await heading.boundingBox()
      expect(box!.y, String(name)).toBeGreaterThan(previousBottom)
      previousBottom = box!.y + box!.height
    }

    await expect(desktop.locator(".stat-num")).toHaveText([
      "+200%",
      "+302%",
      "5'394",
      "Top 3",
      "60%",
    ])

    for (const removed of [
      "Better Marketing Systems",
      "Mehr Kunden über Google und KI",
      "93% der KI-Suchen",
      "1'704",
    ]) {
      await expect(desktop).not.toContainText(removed)
    }
  })

  test("desktop FAQ shows the confirmed prices", async ({ page }) => {
    await page.goto("/")
    const priceFaq = page
      .locator(".bexo-canvas-wrap details.faq-item")
      .filter({ hasText: "Was kostet die Zusammenarbeit mit Bexolutions?" })
    await priceFaq.locator("summary").click()
    const answer = priceFaq.locator("p")
    await expect(answer).toBeVisible()
    const text = (await answer.textContent()) ?? ""
    expect(text.match(/CHF [\d']+/g)).toEqual([
      "CHF 5'490",
      "CHF 1'890",
      "CHF 1'500",
      "CHF 2'990",
      "CHF 1'490",
      "CHF 497",
    ])
    expect(text).toContain(
      "Sichtbarkeit als vollständiges System ab CHF 1'890 pro Monat, SEO und GEO allein ab CHF 1'500 pro Monat.",
    )
    expect(text).not.toContain("Orbitype-Lizenz")
  })

  test("desktop home buttons lead to pages that exist", async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 1512, height: 900 })
    await page.goto("/")
    const desktop = page.locator(".bexo-canvas-wrap")

    await expect(
      desktop.getByRole("link", { name: "Gespräch buchen" }),
    ).toHaveAttribute("href", "https://calendly.com/bexolutions/discovery-call")

    for (const [name, count] of [
      ["Gratis Website-Analyse starten", 2],
      ["Fallstudie ansehen", 2],
      ["Zur vollständigen Fallstudie", 1],
      ["Mehr erfahren", 1],
    ] as const) {
      const links = desktop.getByRole("link", { name })
      await expect(links).toHaveCount(count)
      const href = await links.first().getAttribute("href")
      expect((await request.get(href!)).status(), `${name}: ${href}`).toBe(200)
    }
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
