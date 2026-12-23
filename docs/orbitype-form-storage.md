# Orbitype form storage (Nuxt reference, Astro port)

This site (Bexolutions) stores every contact-form submission in its own Orbitype database. The same contract works on an Astro site that already uses Orbitype as a headless CMS. Copy the SQL and the server-side behaviour. Do not share Vue or Nuxt code.

Read the paths below. Do not edit them while porting another site.

## Decisions

- Store the **full form** as JSON in Orbitype. The old `contacts` table (first name, last name, email, phone only) is not this system.
- One Orbitype API key is one database. Each website gets the same table names in **its own** database. There is no shared table across sites.
- Monthly counts are **not** a cron and **not** a stored counter. `created_at` is enough. A report runs when someone asks, from the rows.
- The enquiry email still goes out if Orbitype fails. The visitor still gets success.
- On a failed save, email the site contact address. The mail contains the error and the form, so the mail is the log. Then try to insert the same error into `form_submission_logs`. If that insert also fails, stop. Do not fail the request.
- Submissions are **not public**. No page, no `GET`, no export URL, no `RETURNING` of the row to the browser. The response is `{ ok: true }`.
- The SQL text is fixed on the server. The browser sends form fields only.
- The SQL key stays server-only. In Nuxt it is not `NUXT_PUBLIC_`. In Astro it must not be `PUBLIC_`.
- Server logs say that a save failed. They do not print the form.
- Existing mail and CRM (on this site, Brevo and HubSpot) stay. Orbitype is an extra store.

## Read-only paths in this repo

Branch `claude-agent/tracking-orbitype-form-storage`. Pull request: https://github.com/Bexolutions-Marketing-Vertrieb-AG/bexolutions/pull/75

| What                                              | Path                                                   |
| ------------------------------------------------- | ------------------------------------------------------ |
| Table SQL                                         | `_scripts/sql/form_submissions.sql`                    |
| Insert, payload, failure email                    | `server/utils/formSubmissionStore.ts`                  |
| Request order (mail, then HubSpot, then Orbitype) | `server/api/forms/kontakt.post.ts`                     |
| Unit tests, including “no public SELECT”          | `tests/unit/form-submission-store.test.ts`             |
| On-demand report skill                            | `.claude/skills/form-submissions-report/SKILL.md`      |
| Privacy copy                                      | `data/legal/datenschutz.ts` (`tracker-orbitype-forms`) |
| Privacy heading checked in e2e                    | `tests/e2e/legal.spec.ts`                              |

`server/api/contacts/index.post.ts` is the old insert into `contacts`. Do not copy it.

## How a row is stored

`POST` `ORBITYPE_API_SQL_URL` (this site uses `https://core.orbitype.com/api/sql/v1`) with header `X-API-KEY: ORBITYPE_API_SQL_KEY` and body `{ "sql", "bindings" }`. Bindings are strings. The payload binding is a JSON string cast to `jsonb`.

Create the tables once, from a trusted shell, with the server key. Do not add a public “install schema” route.

```sql
CREATE TABLE IF NOT EXISTS form_submissions
(
    id         varchar(255) DEFAULT uid() PRIMARY KEY,
    form_name  text         NOT NULL,
    payload    jsonb        NOT NULL,
    created_at timestamptz  DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS form_submission_logs
(
    id         varchar(255) DEFAULT uid() PRIMARY KEY,
    form_name  text,
    message    text         NOT NULL,
    payload    jsonb,
    created_at timestamptz  DEFAULT CURRENT_TIMESTAMP
);
```

`uid()` is the Orbitype id default already used by `contacts` on this site.

Insert (no `RETURNING`):

```sql
INSERT INTO form_submissions (form_name, payload)
VALUES (:form_name, CAST(:payload AS jsonb))
```

Log insert, only after the submission insert throws:

```sql
INSERT INTO form_submission_logs (form_name, message, payload)
VALUES (:form_name, :message, CAST(:payload AS jsonb))
```

`form_name` on this site is `kontakt`. On another site, use one stable name per form (`contact`, `newsletter`, …) so several forms share the tables.

Payload on this site:

```json
{
  "salutation": "",
  "firstName": "",
  "lastName": "",
  "email": "",
  "phone": "",
  "company": "",
  "website": "",
  "topic": "",
  "message": "",
  "attribution": {}
}
```

Another site can use different fields. Keep the values the visitor typed. Do not drop the message. Trim strings. Cap the error text stored in `form_submission_logs.message` at 500 characters.

## Request order

1. Validate the form.
2. Send the enquiry email to the site contact address.
3. Run any CRM sync. A CRM failure must not block the response.
4. Insert `form_submissions`.
5. If step 4 throws, or the SQL URL/key is missing:
   - Log the words `Orbitype form save failed` (no payload).
   - Try the log insert. If it throws, log `Orbitype form log save failed` and continue.
   - Email the site contact address with the error and the form fields. If that email throws, log `Orbitype failure email failed` and continue.
6. Return `{ ok: true }`.

The visitor sees a failure only when the enquiry email itself fails. A missing Orbitype save is not that failure.

## Astro

Use a server endpoint, not a static page. The project needs a server output (`output: 'server'` or `hybrid`) and `export const prerender = false` on the endpoint.

Suggested file: `src/pages/api/forms/contact.ts`.

```ts
export const prerender = false

export async function POST({ request }: { request: Request }) {
  const body = await request.json()
  // 1. validate
  // 2. send the enquiry email
  // 3. storeFormSubmission(...)  — same order as server/utils/formSubmissionStore.ts
  return Response.json({ ok: true })
}
```

Read the key only on the server:

- `process.env.ORBITYPE_API_SQL_URL`
- `process.env.ORBITYPE_API_SQL_KEY`
- or Astro `astro:env` secrets

Never `PUBLIC_ORBITYPE_API_SQL_KEY`. Never `import.meta.env.PUBLIC_*` for this key. The browser calls `/api/forms/contact` with the form fields. It never calls `core.orbitype.com`.

Map the Astro endpoint onto the same four rules as `storeKontaktSubmission`:

- `execute` is `null` when the URL or key is missing, and that counts as a failed save (admin email, no throw).
- SQL strings are constants, with `:name` bindings.
- `console.error` messages are fixed strings, except the admin-email failure, which may include that error’s message.
- The JSON response has no name, email, or message.

Do not add `src/pages/api/forms/contact.ts` with `GET`. Do not `SELECT` `form_submissions` or `form_submission_logs` from any endpoint a visitor can open.

## Report (when someone asks)

Copy `.claude/skills/form-submissions-report/SKILL.md` into the Astro repo. It only reads, with the same private key, for a range the user names. `to` is exclusive (December 2026 is `2026-12-01` through `2027-01-01`).

```sql
SELECT to_char(date_trunc('month', created_at), 'YYYY-MM') AS month,
       count(*) AS enquiries
FROM form_submissions
WHERE created_at >= CAST(:from AS timestamptz)
  AND created_at < CAST(:to AS timestamptz)
GROUP BY 1
ORDER BY 1
```

```sql
SELECT id, form_name, payload, created_at
FROM form_submissions
WHERE created_at >= CAST(:from AS timestamptz)
  AND created_at < CAST(:to AS timestamptz)
ORDER BY created_at ASC
```

Do not commit the CSV. `form_submission_logs` is for failed saves only.

## Privacy page

Say, in that site’s privacy notice, that form answers are stored in the Orbitype database, what fields are stored, that there is no public page or API to read them, and the legal basis that site already uses for the form. This site’s wording is the heading “Orbitype (Formularspeicherung)” in `data/legal/datenschutz.ts`.

## Check, then delete the test rows

Insert two or three rows with a marker only a test would set, for example `payload.attribution.pilot = "orbitype-pilot-…"`. Read them back and confirm `form_name`, name, email, and message. Then delete and confirm zero rows.

```sql
DELETE FROM form_submissions
WHERE payload->'attribution'->>'pilot' = :marker
```

```sql
DELETE FROM form_submission_logs
WHERE payload->'attribution'->>'pilot' = :marker
```

On this site that check wrote 3 rows for December 2026, read them back, then deleted them. Remaining count for the marker was 0. Those rows are not still in the database.
