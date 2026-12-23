# First Note registration and reports

The homepage invitation and `/resources/product-launch-quiz` use the same six-decision game. Visitors play first, then register with a name, email and explicit consent. The server validates the answers and saves one PostgreSQL row before returning the report. Registration is for this round. It creates no password, verifies no email ownership and sends no marketing email.

## Connection details

- Use the existing [Neon integration](https://vercel.com/marketplace/neon/neon) with separate Preview and Production databases and the custom prefix **QUIZ**. No new service, credentials or manual SQL migration is needed for campaign tracking. The API supports passwordless Marketplace connections through `neon/QUIZ` and standard password-based PostgreSQL connection strings.
- The server sets `sslmode=verify-full` on Vercel before PostgreSQL parses the connection string. The integration can keep its original URL. Certificate and hostname validation stay enabled.
- Set `QUIZ_DATABASE_URL` only on the server. This feature ignores unrelated databases and Blob stores. The two static pages check whether it exists at build time, so redeploy after connecting. Without it the quiz runs in practice mode and collects no contact details. A write failure leaves the report locked and allows a retry.
- The first valid registration creates the table if needed or upgrades an existing table under a transaction lock. The connected role needs permission to create the table or alter its existing table. Later cold starts skip the migration. Retrying a registration with the same attempt ID and identical details does not add a row or change consent.
- Keep production visitor data isolated from preview branches. Limit database access to authorized staff and review retention and deletion regularly. There is no public report lookup, management page or automatic expiry. The API includes a honeypot and a per-instance burst limit. Consider a Vercel Firewall rule for sustained traffic.

## Review registrations

Open the connected Neon database from **Vercel → Storage**. Choose the branch matching the deployment. Inspect `public.first_note_registrations` in the table editor or run this query in the SQL editor.

```sql
SELECT registered_at, name, email, designation, company, marketing_opt_in,
       utm_source, utm_medium, utm_campaign, utm_content, utm_term,
       consultation_clicked_at, consultation_submitted_at, scenario, answers,
       report -> 'actual' AS result, report -> 'reviews' AS decision_reviews
FROM public.first_note_registrations
WHERE environment = 'preview'
ORDER BY registered_at DESC
LIMIT 50;
```

Use `environment = 'production'` in the production database. The preview database remains separate.

Version 5 adds optional job title (`designation`), company, campaign tags, marketing consent and consultation timestamps. Existing answers, reports and registration consent stay intact. Older rows have empty campaign and professional fields and default to no marketing opt-in. An unchecked marketing box leaves `marketing_consent` and `marketing_opt_in_at` empty. An explicit opt-in stores the wording and time for that round. A registration alone gives no permission to add the visitor to a marketing list.

Version 4 added the comparison values to each decision in the saved report. The report uses the actual six choices and the fictional event’s costs and timings. It compares one change at a time. Another gate also changes the ticket issue, so the gate review compares walking and waiting alone. The replay ranks alternatives by budget overrun, whether Maya made it, attendance, delay, spend and arrival time. Run `pnpm test:first-note` to check every route and comparison.

## LinkedIn campaign links

Keep one campaign name and give each post its own `utm_content`. Use the production links after deployment.

- [CEO post](https://www.elevro.com/resources/product-launch-quiz?utm_source=linkedin&utm_medium=organic_social&utm_campaign=product_launch_quiz&utm_content=ceo_post)
- [COO post](https://www.elevro.com/resources/product-launch-quiz?utm_source=linkedin&utm_medium=organic_social&utm_campaign=product_launch_quiz&utm_content=coo_post)
- [Elevro company page](https://www.elevro.com/resources/product-launch-quiz?utm_source=linkedin&utm_medium=organic_social&utm_campaign=product_launch_quiz&utm_content=company_page)

The last tagged visit in the current tab supplies the campaign, including visits that begin on another page. An untagged internal link retains it. A new tagged link replaces all previous campaign fields together. When session storage is blocked, attribution can survive client-side navigation but may be lost on a reload. Use public campaign labels only. Each tag accepts up to 64 characters, starting with a letter or digit. Spaces, dots, underscores, plus signs and hyphens are also allowed after the first character. Invalid values and other parameters are ignored.

## Compare campaign performance

Run this in the production Neon SQL editor. Each row in the underlying table is one registered round. Replays can produce multiple registrations from the same person.

```sql
SELECT coalesce(utm_source, 'untagged') AS source, utm_medium, utm_campaign, utm_content, utm_term,
       count(*) AS registrations,
       count(DISTINCT lower(email)) AS unique_emails,
       count(*) FILTER (WHERE marketing_opt_in) AS opted_in_rounds,
       count(consultation_clicked_at) AS consultation_clicks,
       count(consultation_submitted_at) AS enquiries,
       round(100.0 * count(consultation_submitted_at) / count(*), 1) AS enquiry_percent
FROM public.first_note_registrations
WHERE environment = 'production' AND version >= 5
GROUP BY 1, 2, 3, 4, 5
ORDER BY enquiries DESC, registrations DESC;
```

**Vercel Web Analytics → Events** shows the following events where custom events are enabled. The site also sends the event keys below to the existing Google Tag Manager data layer. Map them to your own reporting or ad tags in that container if needed. No advertising account IDs or new tracking pixels are included.

| Tag Manager event | Web Analytics event | Recorded when |
| --- | --- | --- |
| `quiz_start` | First Note started | First choice in a round |
| `quiz_complete` | First Note completed | Sixth choice, before registration |
| `quiz_registration` | First Note submitted | Database write confirmed and report unlocked |
| `quiz_consultation_click` | First Note consultation clicked | Report CTA selected |
| `quiz_consultation_submitted` | First Note consultation submitted | Contact form succeeds following the CTA |
| `quiz_linkedin_open` | First Note LinkedIn opened | Player selects Share on LinkedIn |
| `quiz_caption_copy` | First Note caption copied | Caption copied to the clipboard |
| `quiz_card_download` | First Note card downloaded | Download selected |

The six existing decision events still fire only at completion. Registration details, private attempt IDs and report data stay out of campaign events. The consultation form uses a 30-minute referral in the same tab. The database stores the latest CTA click up to the first successful enquiry and counts each stage once per round. The contact API records an enquiry after the mail server accepts it. Blocked storage or a missing click can prevent attribution. A successful enquiry does not confirm a calendar booking.

## Result cards

The report previews a downloadable 1200 × 630 PNG. The LinkedIn button opens the composer for the player to review and publish. A copied post includes the score, a question and the challenge link. Opening the composer does not confirm publication.

The public `/resources/product-launch-quiz/results/{inside}-{spent}-{delay}` page and its `/card` image use only achievable scores. The page and image never query registrations. They carry no name, contact details, answers or attempt ID. The score page is excluded from indexing and the sitemap. Its quiz button starts a new visit tagged `linkedin / organic_social / product_launch_quiz / result_card`.

On **www.elevro.com**, Share on LinkedIn and Copy post use the public result URL. The canonical URL and social image metadata always use the Elevro domain. In **Preview and local development**, both actions link to the live quiz to avoid sharing a private Vercel deployment or a result page that has yet to launch. To share the exact card from Preview, download the PNG, start a LinkedIn image post and paste the copied caption. Keep Vercel Deployment Protection enabled.

Run `pnpm test:first-note` to verify attribution parsing, score privacy and all 1,458 quiz paths. For a manual check, open a tagged preview link, finish the game, register with a fictional address, then compare the stored columns with the selected options. Verify the card download and inspect the LinkedIn destination without publishing.
