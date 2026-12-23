import type { IKontaktForm } from "~/types/dto/IKontaktForm"
import { escapeHtml } from "~/server/utils/escapeHtml"

export const FORM_NAME_KONTAKT = "kontakt"

export const INSERT_FORM_SUBMISSION_SQL =
  "INSERT INTO form_submissions (form_name, payload) VALUES (:form_name, CAST(:payload AS jsonb))"

export const INSERT_FORM_SUBMISSION_LOG_SQL =
  "INSERT INTO form_submission_logs (form_name, message, payload) VALUES (:form_name, :message, CAST(:payload AS jsonb))"

export type SqlExecute = (
  sql: string,
  bindings: Record<string, string>,
) => Promise<void>

export type KontaktPayload = {
  salutation: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  website: string
  topic: string
  message: string
  attribution: Record<string, string>
}

export function buildKontaktPayload(form: IKontaktForm): KontaktPayload {
  return {
    salutation: form.salutation?.trim() ?? "",
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    email: form.email.trim(),
    phone: form.phone?.trim() ?? "",
    company: form.company?.trim() ?? "",
    website: form.website?.trim() ?? "",
    topic: form.topic?.trim() ?? "",
    message: form.message.trim(),
    attribution: form.attribution ?? {},
  }
}

function errorText(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message.trim().slice(0, 500)
  }
  return "unknown error"
}

export function buildStorageFailureEmailHtml(
  message: string,
  payload: KontaktPayload,
) {
  const fields: [string, string][] = [
    ["Fehler", message],
    ["Ansprache", payload.salutation],
    ["Vorname", payload.firstName],
    ["Nachname", payload.lastName],
    ["E-Mail", payload.email],
    ["Telefon", payload.phone],
    ["Unternehmen", payload.company],
    ["Website", payload.website],
    ["Thema", payload.topic],
    ["Nachricht", payload.message],
    ["Herkunft", JSON.stringify(payload.attribution)],
  ]

  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px 12px">${escapeHtml(value)}</td></tr>`,
    )
    .join("")

  return `<!DOCTYPE html><html><body style="font-family:sans-serif;color:#0e2138"><h2 style="margin:0 0 16px">Kontaktanfrage nicht in Orbitype gespeichert</h2><p>Die E-Mail an das Büro wurde bereits gesendet. Die Anfrage steht unten noch einmal, weil die Speicherung fehlgeschlagen ist.</p><table style="border-collapse:collapse;width:100%;max-width:640px">${rows}</table></body></html>`
}

async function notifyQuietly(
  notifyFailure: (details: {
    message: string
    payload: KontaktPayload
  }) => Promise<void>,
  message: string,
  payload: KontaktPayload,
) {
  try {
    await notifyFailure({ message, payload })
  } catch (error) {
    console.error(
      "Orbitype failure email failed:",
      error instanceof Error ? error.message : "unknown error",
    )
  }
}

/**
 * Stores a Kontakt submission. On failure the caller already sent the enquiry
 * email; this notifies the admin and tries to write a private log row.
 * Never throws. Never logs the payload.
 */
export async function storeKontaktSubmission(options: {
  execute: SqlExecute | null
  form: IKontaktForm
  notifyFailure: (details: {
    message: string
    payload: KontaktPayload
  }) => Promise<void>
}): Promise<"stored" | "failed"> {
  const payload = buildKontaktPayload(options.form)
  const payloadJson = JSON.stringify(payload)

  if (!options.execute) {
    await notifyQuietly(
      options.notifyFailure,
      "Orbitype SQL is not configured",
      payload,
    )
    return "failed"
  }

  try {
    await options.execute(INSERT_FORM_SUBMISSION_SQL, {
      form_name: FORM_NAME_KONTAKT,
      payload: payloadJson,
    })
    return "stored"
  } catch (error) {
    const message = errorText(error)
    console.error("Orbitype form save failed")

    try {
      await options.execute(INSERT_FORM_SUBMISSION_LOG_SQL, {
        form_name: FORM_NAME_KONTAKT,
        message,
        payload: payloadJson,
      })
    } catch {
      console.error("Orbitype form log save failed")
    }

    await notifyQuietly(options.notifyFailure, message, payload)
    return "failed"
  }
}
