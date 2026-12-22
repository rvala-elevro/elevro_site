# First Note registration and reports

The homepage invitation and `/resources/product-launch-quiz` use the same six-decision game. Visitors play first, then register with a name, email and explicit consent. The server validates the answers and saves one PostgreSQL row before returning the report. Registration is for this round. It creates no password, verifies no email ownership and sends no marketing email.

## Connection prompt

> Connect to the Elevro team’s `elevro-site` project in Vercel. Create a dedicated free Neon PostgreSQL database named `elevro-first-note-preview` from the Marketplace. Connect only Preview with the custom prefix `QUIZ` so the deployment receives `QUIZ_DATABASE_URL`. Keep all credentials private. Leave Production, existing connections and paid plans unchanged. Redeploy `feat/launch-day-quiz` and test `/resources/product-launch-quiz` using a fictional name and an example.test email. Verify that registration saves one row in `public.first_note_registrations`, unlocks the six decision reviews and enables the replay comparison. Report the preview URL and test outcome. Stop for approval if there is a charge or production change.

## Connection details

- In Vercel, use the project’s Storage tab to add the [Neon integration](https://vercel.com/marketplace/neon/neon). Choose **Preview** only and use **QUIZ** as the custom prefix. If the dashboard requires Production or payment, pause for approval. The API supports passwordless Marketplace connections through `neon/QUIZ` and standard password-based PostgreSQL connection strings.
- The server sets `sslmode=verify-full` on Vercel before PostgreSQL parses the connection string. The integration can keep its original URL. Certificate and hostname validation stay enabled.
- Set `QUIZ_DATABASE_URL` only on the server. This feature ignores unrelated databases and Blob stores. The two static pages check whether it exists at build time, so redeploy after connecting. Without it the quiz runs in practice mode and collects no contact details. A write failure leaves the report locked and allows a retry.
- The first valid registration creates the table in the dedicated database if it is missing. The role needs schema creation privileges for this step. Further registrations use parameterized inserts. A retry with the same attempt ID and same details will not create a duplicate.
- For an approved launch, use a separate Production database. Keep visitor data isolated from preview branches. Limit database access to authorized staff and review retention and deletion regularly. There is no public report lookup, management page or automatic expiry. The API includes a honeypot and a per-instance burst limit. Consider a Vercel Firewall rule for sustained traffic.

## Review registrations

Open the connected Neon database from **Vercel → Storage**. Choose the branch matching the deployment. Inspect `public.first_note_registrations` in the table editor or run this query in the SQL editor.

```sql
SELECT registered_at, name, email, scenario, answers,
       report -> 'actual' AS result, report -> 'reviews' AS decision_reviews
FROM public.first_note_registrations
WHERE environment = 'preview'
ORDER BY registered_at DESC
LIMIT 50;
```

Version 4 keeps the existing table and adds the comparison values to each decision in the saved report. Earlier rows remain unchanged. The report uses the actual six choices and the fictional event’s costs and timings. It compares one change at a time. Another gate also changes the ticket issue, so the gate review compares walking and waiting alone. The replay ranks alternatives by budget overrun, whether Maya made it, attendance, delay, spend and arrival time. Run `pnpm test:first-note` to check every route and comparison.

**Web Analytics → Events** shows anonymous starts, decisions, completions and registrations when custom events are enabled. Decisions are emitted only after the last choice. Names, emails and attempt IDs stay out of analytics, share links and report responses.
