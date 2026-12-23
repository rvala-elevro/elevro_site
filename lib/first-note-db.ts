import { attachDatabasePool } from "@vercel/functions";
import { getIntegrationToken } from "@vercel/integrations";
import { Pool } from "pg";
import { parseIntoClientConfig } from "pg-connection-string";
import { legacyRegistrationConsent, marketingConsent, registrationConsent, type Night, type Pick } from "./first-note";
import type { Campaign } from "./quiz-campaign";
import type { FirstNoteReport } from "./first-note-report";
import { quizConnectionString } from "./first-note-storage";

let pool: Pool | undefined;
let ready: Promise<void> | undefined;

function getPool() {
  if (pool) return pool;
  const url = quizConnectionString(process.env.QUIZ_DATABASE_URL!, Boolean(process.env.VERCEL));
  const config = parseIntoClientConfig(url);
  pool = new Pool({
    ...config,
    // Marketplace connections may use short-lived tokens instead of passwords.
    password: config.password || (process.env.VERCEL ? () => getIntegrationToken("neon/QUIZ") : undefined),
    max: 3, connectionTimeoutMillis: 6000, idleTimeoutMillis: 5000, statement_timeout: 5000,
  });
  pool.on("error", () => console.error("Quiz database connection closed"));
  if (process.env.VERCEL) attachDatabasePool(pool);
  return pool;
}

// Fresh databases and pre-campaign installations take the same additive path.
// Skip DDL entirely on subsequent cold starts once the last column exists.
async function initialize(db: Pool) {
  const { rowCount } = await db.query(`SELECT 1 FROM pg_attribute
    WHERE attrelid = to_regclass('public.first_note_registrations')
      AND attname = 'consultation_submitted_at' AND NOT attisdropped`);
  if (rowCount) return;
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(11302026, 1)");
    await client.query(`CREATE TABLE IF NOT EXISTS public.first_note_registrations (
      attempt_id uuid PRIMARY KEY,
      registered_at timestamptz NOT NULL DEFAULT now(),
      environment text NOT NULL,
      name varchar(100) NOT NULL,
      email varchar(254) NOT NULL,
      consent text NOT NULL,
      scenario text NOT NULL CHECK (scenario IN ('train', 'rain')),
      picks jsonb NOT NULL CHECK (jsonb_array_length(picks) = 6),
      answers jsonb NOT NULL CHECK (jsonb_array_length(answers) = 6),
      report jsonb NOT NULL,
      version smallint NOT NULL
    )`);
    await client.query(`ALTER TABLE public.first_note_registrations
      ADD COLUMN IF NOT EXISTS designation varchar(100),
      ADD COLUMN IF NOT EXISTS company varchar(150),
      ADD COLUMN IF NOT EXISTS utm_source varchar(64),
      ADD COLUMN IF NOT EXISTS utm_medium varchar(64),
      ADD COLUMN IF NOT EXISTS utm_campaign varchar(64),
      ADD COLUMN IF NOT EXISTS utm_content varchar(64),
      ADD COLUMN IF NOT EXISTS utm_term varchar(64),
      ADD COLUMN IF NOT EXISTS marketing_opt_in boolean NOT NULL DEFAULT false,
      ADD COLUMN IF NOT EXISTS marketing_consent text,
      ADD COLUMN IF NOT EXISTS marketing_opt_in_at timestamptz,
      ADD COLUMN IF NOT EXISTS consultation_clicked_at timestamptz,
      ADD COLUMN IF NOT EXISTS consultation_submitted_at timestamptz`);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

type Registration = {
  attemptId: string; name: string; email: string; night: Night; picks: Pick[];
  answers: object[]; report: FirstNoteReport; designation: string | null; company: string | null;
  marketingOptIn: boolean | undefined; campaign: Campaign;
};

async function database() {
  const db = getPool();
  ready ??= initialize(db).catch(error => {
    ready = undefined;
    throw error;
  });
  await ready;
  return db;
}

export async function register(data: Registration) {
  const db = await database();
  const { utm_source, utm_medium, utm_campaign, utm_content, utm_term } = data.campaign;
  const params = [
    data.attemptId, process.env.VERCEL_ENV || "development", data.name, data.email,
    data.marketingOptIn === undefined ? legacyRegistrationConsent : registrationConsent,
    data.night, JSON.stringify(data.picks), data.designation, data.company,
    utm_source, utm_medium, utm_campaign, utm_content, utm_term,
    data.marketingOptIn ?? false, data.marketingOptIn ? marketingConsent : null,
  ];
  const result = await db.query(`
    INSERT INTO public.first_note_registrations
      (attempt_id, environment, name, email, consent, scenario, picks, designation, company,
       utm_source, utm_medium, utm_campaign, utm_content, utm_term,
       marketing_opt_in, marketing_consent, marketing_opt_in_at, answers, report, version)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16,
            CASE WHEN $15 THEN now() END, $17, $18, 5)
    ON CONFLICT (attempt_id) DO NOTHING`, [...params, JSON.stringify(data.answers), JSON.stringify(data.report)]);

  if (result.rowCount === 1) return true;
  // A timed-out write can be retried. Never overwrite identity or consent.
  const retry = await db.query(`SELECT 1 FROM public.first_note_registrations
    WHERE attempt_id = $1 AND environment = $2 AND name = $3 AND email = $4
      AND consent = $5 AND scenario = $6 AND picks = $7::jsonb
      AND (designation, company, utm_source, utm_medium, utm_campaign, utm_content, utm_term,
           marketing_opt_in, marketing_consent)
      IS NOT DISTINCT FROM ($8, $9, $10, $11, $12, $13, $14, $15, $16)`, params);
  return retry.rowCount === 1;
}

// Keep the latest click until the first delivered enquiry. Count rows, not
// repeat clicks. Only the contact API can confirm an enquiry after delivery.
export async function recordConsultation(attemptId: string, action: "click" | "submitted") {
  const db = await database();
  const params = [attemptId, process.env.VERCEL_ENV || "development"];
  if (action === "click") {
    await db.query(`UPDATE public.first_note_registrations SET consultation_clicked_at = now()
      WHERE attempt_id = $1 AND environment = $2 AND consultation_submitted_at IS NULL`, params);
  } else {
    await db.query(`UPDATE public.first_note_registrations SET consultation_submitted_at = now()
      WHERE attempt_id = $1 AND environment = $2 AND consultation_submitted_at IS NULL
        AND consultation_clicked_at >= now() - interval '30 minutes'`, params);
  }
}
