# First Note on Vercel

Visitors can play on the homepage or at `/resources/first-note`. The outcome, replay and share link are available without signing in. The link contains only the quiz URL.

## Turn on submissions

1. Open the **elevro-site** project on Vercel. Under **Storage**, choose **Create Storage**, **Blob**, then **Private**. Use a dedicated private store for quiz submissions.
2. Connect the store to the project for **Preview** first. Use Vercel's default variable names. The server uses the SDK's project identity with `BLOB_STORE_ID`, or a server-only `BLOB_READ_WRITE_TOKEN` for a token-based connection. Never expose credentials with a `NEXT_PUBLIC_` prefix.
3. Redeploy the preview. Both pages are built statically, so they check for storage configuration at build time. Without it the quiz still runs and the submission form stays disabled.
4. Finish the quiz and submit a test with a fictional name and an `example.test` address. Check the private record against the result and remove the test record when finished.
5. For an approved production rollout, use a separate private store scoped to **Production** and deploy with the connection in place. Restrict store and project access to authorized staff.

## Read results

- **Storage → your private store → Browser**. Open `first-note/<environment>/<UTC date>/<random ID>.json`. Each successful submission includes a timestamp, name, email, consent text, scenario, all six prompts and selected answers, view used per question, money, timing, attendance and outcome. Review or remove records according to Elevro's retention policy. There is no public retrieval endpoint or automatic email.
- **Analytics → Web Analytics → Events**. With custom events enabled, look for `First Note started`, `First Note decision`, `First Note completed` and `First Note submitted`. Filter decisions by question and answer. Completed rounds send six final decisions, even if the player used Back. Replaying starts a new round. Contact fields and submission IDs stay out of events. Analytics can be blocked by a browser, so use the private store for confirmed submissions.

The submission endpoint requires consent and recalculates the result from the answers. A failed write shows a retry and leaves the result visible. The endpoint has a small per-instance burst limit. For sustained abuse, use Vercel Firewall rules for `POST /api/first-note`.

[Vercel private storage](https://vercel.com/docs/vercel-blob/private-storage) · [Vercel custom events](https://vercel.com/docs/analytics/custom-events)
