import assert from "node:assert/strict"
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import {
  INSERT_FORM_SUBMISSION_LOG_SQL,
  INSERT_FORM_SUBMISSION_SQL,
  buildKontaktPayload,
  buildStorageFailureEmailHtml,
  storeKontaktSubmission,
} from "~/server/utils/formSubmissionStore"
import type { IKontaktForm } from "~/types/dto/IKontaktForm"

const form: IKontaktForm = {
  salutation: "Frau",
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  phone: "079 000 00 00",
  company: "Analytical",
  website: " www.analytical.ch ",
  topic: "SEO",
  message: "Bitte um Rückruf",
  attribution: { landing_page: "/kontakt", utm_source: "google" },
}

describe("Kontakt submissions stored for Orbitype", () => {
  it("keeps the full form in the payload", () => {
    const payload = buildKontaktPayload(form)
    assert.equal(payload.message, "Bitte um Rückruf")
    assert.equal(payload.company, "Analytical")
    assert.equal(payload.website, "www.analytical.ch")
    assert.equal(payload.topic, "SEO")
    assert.equal(payload.attribution.utm_source, "google")
  })

  it("inserts the submission and does not notify when Orbitype accepts it", async () => {
    const calls: string[] = []
    let notified = false
    const result = await storeKontaktSubmission({
      execute: async (sql) => {
        calls.push(sql)
      },
      form,
      notifyFailure: async () => {
        notified = true
      },
    })
    assert.equal(result, "stored")
    assert.deepEqual(calls, [INSERT_FORM_SUBMISSION_SQL])
    assert.equal(notified, false)
    assert.equal(INSERT_FORM_SUBMISSION_SQL.includes("RETURNING"), false)
  })

  it("still resolves, emails the admin, and writes a log when the insert fails", async () => {
    const calls: string[] = []
    let notice = ""
    const result = await storeKontaktSubmission({
      execute: async (sql) => {
        calls.push(sql)
        if (sql === INSERT_FORM_SUBMISSION_SQL) {
          throw new Error("relation form_submissions does not exist")
        }
      },
      form,
      notifyFailure: async ({ message, payload }) => {
        notice = buildStorageFailureEmailHtml(message, payload)
      },
    })
    assert.equal(result, "failed")
    assert.deepEqual(calls, [
      INSERT_FORM_SUBMISSION_SQL,
      INSERT_FORM_SUBMISSION_LOG_SQL,
    ])
    assert.match(notice, /relation form_submissions does not exist/)
    assert.match(notice, /ada@example.com/)
    assert.match(notice, /www\.analytical\.ch/)
    assert.match(notice, /Bitte um Rückruf/)
  })

  it("still emails the admin when the log insert also fails", async () => {
    let notices = 0
    const result = await storeKontaktSubmission({
      execute: async () => {
        throw new Error("database unavailable")
      },
      form,
      notifyFailure: async () => {
        notices += 1
      },
    })
    assert.equal(result, "failed")
    assert.equal(notices, 1)
  })

  it("emails the admin when Orbitype is not configured", async () => {
    let message = ""
    const result = await storeKontaktSubmission({
      execute: null,
      form,
      notifyFailure: async (details) => {
        message = details.message
      },
    })
    assert.equal(result, "failed")
    assert.match(message, /not configured/)
  })
})

describe("public API cannot read form submissions", () => {
  it("has no SELECT of form_submissions under server/api", () => {
    const root = join(process.cwd(), "server/api")
    const files: string[] = []
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name)
        if (statSync(path).isDirectory()) walk(path)
        else files.push(path)
      }
    }
    walk(root)

    for (const file of files) {
      const text = readFileSync(file, "utf8")
      assert.equal(
        /select[\s\S]{0,120}form_submission/i.test(text),
        false,
        file,
      )
    }
  })

  it("does not return stored fields from the Kontakt handler", () => {
    const source = readFileSync(
      join(process.cwd(), "server/api/forms/kontakt.post.ts"),
      "utf8",
    )
    assert.match(source, /return \{ ok: true \}/)
    assert.equal(source.includes("RETURNING"), false)
    assert.equal(source.includes("form_submissions"), false)
  })
})
