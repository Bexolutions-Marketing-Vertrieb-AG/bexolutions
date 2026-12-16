---
name: form-submissions-report
description: Build an on-demand report of Kontakt form submissions stored in Orbitype for a date range. Use when the user asks for enquiry counts, a monthly breakdown, historical submissions, or a CSV export of form data. There is no cron and no public page.
---

# Form submissions report

Read `form_submissions` in this site's Orbitype database and report one period. Do not add a website page, a public API route, or a scheduled job. Do not print the SQL API key. Do not commit the CSV or paste a production export into the repo.

## Access

Use `ORBITYPE_API_SQL_URL` and `ORBITYPE_API_SQL_KEY` from the server environment (`.env`, not `NUXT_PUBLIC_`). POST `{ sql, bindings }` with header `X-API-KEY`. The same queries work for an Astro site that stores rows in these tables.

The website must not expose these rows. If a change would add a `GET` or a public export, stop.

## Period

Ask for a range when the user did not give one. Accept a calendar month (`2026-12`) or `from` / `to` dates. `to` is exclusive: December 2026 is `from = 2026-12-01` and `to = 2027-01-01`. Use UTC timestamps.

## Queries

Count and list:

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

Bindings are strings: `:from` and `:to` as ISO timestamps.

## Output

Reply with:

- the period
- the total count
- the monthly breakdown when the range covers more than one month
- one line per submission: time, name, email, company, topic
- a CSV with columns `created_at,form_name,salutation,first_name,last_name,email,phone,company,topic,message`

Keep the CSV in the chat or in a local file the user asked for. Do not commit it.

`form_submission_logs` holds failed saves only. Include those rows only when the user asks about storage errors.
