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

for (const layout of layouts) {
  test.describe(`Footer (${layout.name})`, () => {
    test.use({ viewport: layout.viewport })

    for (const path of ["/", "/impressum", "/404"]) {
      test(`${path} shows the claim and a sharp logo`, async ({ page }) => {
        await page.goto(path)
        const footer = page.locator(`${layout.scope} footer`)

        await expect(footer.getByRole("heading")).toHaveText(
          /Gefunden\.\s*Verstanden\.\s*Angefragt\./,
        )
        await expect(footer).not.toContainText("Better than")

        const logo = footer.getByRole("img", { name: "BEXOLUTIONS" })
        await logo.scrollIntoViewIfNeeded()
        // A 1px source used to be stretched into a grey block on mobile.
        await expect
          .poll(() =>
            logo.evaluate((img: HTMLImageElement) => img.naturalWidth),
          )
          .toBeGreaterThan(1000)
        const box = await logo.boundingBox()
        expect(box!.width / box!.height).toBeGreaterThan(10)
      })
    }
  })
}
