import { expect, test } from "@playwright/test"

test.describe("Self-hosted fonts", () => {
  test("homepage does not load Google Fonts stylesheets", async ({
    request,
  }) => {
    const response = await request.get("/")
    expect(response.ok()).toBeTruthy()

    const html = await response.text()
    expect(html).not.toContain("fonts.googleapis.com")
    expect(html).not.toContain("fonts.gstatic.com")
  })
})
