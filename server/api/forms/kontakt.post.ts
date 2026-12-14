import { createError, defineEventHandler, readBody } from "h3"
import type { H3Event } from "h3"
import { useRuntimeConfig } from "#imports"
import { syncLeadToHubspot } from "~/server/utils/hubspotLead"
import {
  buildKontaktEmailHtml,
  cleanAttribution,
} from "~/server/utils/kontaktEmail"
import {
  buildStorageFailureEmailHtml,
  storeKontaktSubmission,
} from "~/server/utils/formSubmissionStore"
import { sendFormEmail } from "~/server/utils/sendEmail"
import type { IKontaktForm } from "~/types/dto/IKontaktForm"

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Partial<IKontaktForm>
  validateKontaktForm(body)

  const form = {
    ...(body as IKontaktForm),
    attribution: cleanAttribution(body.attribution),
  }

  await sendFormEmail(event, {
    subject: `Kontaktanfrage: ${form.topic} — ${form.firstName} ${form.lastName}`,
    html: buildKontaktEmailHtml(form),
    replyTo: form.email,
  })

  await sendToHubspot(event, form)
  await storeKontaktSubmission({
    execute: orbitypeExecute(),
    form,
    notifyFailure: async ({ message, payload }) => {
      await sendFormEmail(event, {
        subject: "Orbitype: Kontaktanfrage nicht gespeichert",
        html: buildStorageFailureEmailHtml(message, payload),
        replyTo: form.email,
      })
    },
  })

  return { ok: true }
})

function orbitypeExecute() {
  const url = import.meta.env.ORBITYPE_API_SQL_URL
  const key = import.meta.env.ORBITYPE_API_SQL_KEY
  if (!url || !key) return null

  return async (sql: string, bindings: Record<string, string>) => {
    await $fetch(url, {
      method: "POST",
      headers: { "X-API-KEY": key },
      body: { sql, bindings },
    })
  }
}

async function sendToHubspot(event: H3Event, form: IKontaktForm) {
  const config = useRuntimeConfig(event)
  if (!config.hubspotAccessToken) return

  try {
    await syncLeadToHubspot(form, {
      token: config.hubspotAccessToken,
      ownerId: config.hubspotOwnerId || undefined,
    })
  } catch (error) {
    // The office email already went out; the CRM entry is best-effort.
    console.error(
      "HubSpot sync failed:",
      error instanceof Error ? error.message : "unknown error",
    )
  }
}

function validateKontaktForm(body: Partial<IKontaktForm>) {
  if (
    !body.firstName?.trim() ||
    !body.lastName?.trim() ||
    !body.email?.trim()
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Vorname, Nachname und E-Mail sind erforderlich",
    })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    throw createError({
      statusCode: 400,
      statusMessage: "Ungültige E-Mail-Adresse",
    })
  }

  if (!body.message?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: "Nachricht ist erforderlich",
    })
  }
}
