import { attachDatabasePool } from "@vercel/functions";
import { getIntegrationToken } from "@vercel/integrations";
import { Pool } from "pg";
import { parseIntoClientConfig } from "pg-connection-string";
import { registrationConsent, type Night, type Pick } from "./first-note";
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

// Only bootstrap on a missing table in the dedicated database. Concurrent cold
// starts serialize schema creation. Existing tables and grants stay untouched.
async function initialize(db: Pool) {
  const { rows } = await db.query("SELECT to_regclass('public.first_note_registrations') AS existing");
  if (rows[0].existing) return;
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
  answers: object[]; report: FirstNoteReport;
};

export async function register(data: Registration) {
  const db = getPool();
  const params = [
    data.attemptId, process.env.VERCEL_ENV || "development", data.name, data.email, registrationConsent,
    data.night, JSON.stringify(data.picks), JSON.stringify(data.answers), JSON.stringify(data.report),
  ];
  ready ??= initialize(db).catch(error => {
    ready = undefined;
    throw error;
  });
  await ready;
  const result = await db.query(`
    INSERT INTO public.first_note_registrations
      (attempt_id, environment, name, email, consent, scenario, picks, answers, report, version)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 4)
    ON CONFLICT (attempt_id) DO NOTHING`, params);

  if (result.rowCount === 1) return true;

  // A timeout may occur after the write. Accept an exact retry without ever
  // returning a different person's information or overwriting their record.
  const retry = await db.query(`SELECT 1 FROM public.first_note_registrations
    WHERE attempt_id = $1 AND environment = $2 AND name = $3 AND email = $4
      AND consent = $5 AND scenario = $6 AND picks = $7::jsonb`, params.slice(0, 7));
  return retry.rowCount === 1;
}
