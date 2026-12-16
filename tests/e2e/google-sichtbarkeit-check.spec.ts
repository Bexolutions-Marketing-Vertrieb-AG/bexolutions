import { expect, test } from "@playwright/test"

const TOOL_URL = "https://localcheck.bexolutions.ch"

test.describe("Google Sichtbarkeit Check landing", () => {
  test("desktop canvas shows the hero, the example card and the tool link", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/google-sichtbarkeit-check")

    const canvas = page.locator(".bexo-canvas-wrap")
    await expect(canvas.locator("h1")).toContainText(
      "Wird Ihre Firma bei Google gefunden?",
    )
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/images\/google-sichtbarkeit-check\/og\.jpg$/,
    )
    await expect(canvas.getByText("Musterfirma AG")).toBeVisible()

    const cta = canvas.getByRole("link", { name: "Gratis-Check starten" })
    await expect(cta).toHaveCount(2)
    await expect(cta.first()).toHaveAttribute("href", TOOL_URL)
    await expect(cta.first()).toHaveAttribute("target", "_blank")
  })

  test("desktop FAQ items open and close", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/google-sichtbarkeit-check")

    const first = page.locator(".bexo-canvas-wrap details").first()
    await expect(first).toHaveJSProperty("open", true)
    await first.locator("summary").click()
    await expect(first).toHaveJSProperty("open", false)
  })

  test("mobile stacks the same content without horizontal scroll", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto("/google-sichtbarkeit-check")

    const mobile = page.locator(".bexo-mobile")
    await expect(mobile.locator("h1")).toContainText(
      "Wird Ihre Firma bei Google gefunden?",
    )
    await expect(
      mobile.getByRole("link", { name: "Gratis-Check starten" }).first(),
    ).toHaveAttribute("href", TOOL_URL)

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)
  })
})
