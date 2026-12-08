import { expect, test } from "@playwright/test"

const expectedSecurityHeaders: Record<string, string> = {
  "x-frame-options": "SAMEORIGIN",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
}

test.describe("Security response headers", () => {
  for (const path of ["/", "/impressum", "/robots.txt"]) {
    test(`sends required headers on ${path}`, async ({ request }) => {
      const response = await request.get(path)
      expect(response.ok()).toBeTruthy()

      const headers = response.headers()
      expect(
        headers["x-powered-by"],
        `x-powered-by should not be sent on ${path}`,
      ).toBeUndefined()
      for (const [name, value] of Object.entries(expectedSecurityHeaders)) {
        expect(headers[name], `missing or wrong ${name} on ${path}`).toBe(value)
      }
    })
  }
})
