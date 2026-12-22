import { decisionCount, play, type Pick } from "@/lib/first-note";
import { register, recordConsultation } from "@/lib/first-note-db";
import { campaignTags, isQuizAttempt } from "@/lib/quiz-campaign";
import { analyze, type FirstNoteReport } from "@/lib/first-note-report";
import { quizStorageConfigured } from "@/lib/first-note-storage";

export const runtime = "nodejs";

const maxBytes = 4096;
const attempts = new Map<string, { count: number; expires: number }>();

// Best-effort per-instance burst protection. Only Vercel's own address
// header is used, never written to a record or analytics.
function tooFrequent(request: Request) {
  const ip = request.headers.get("x-vercel-forwarded-for");
  if (!ip) return false;
  const now = Date.now();
  const previous = attempts.get(ip);
  if (previous && previous.expires > now) return ++previous.count > 10;
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  if (attempts.size < 2000) attempts.set(ip, { count: 1, expires: now + 60_000 });
  return false;
}

function reply(status: number, report?: FirstNoteReport) {
  return Response.json({ ok: status === 201, report }, { status, headers: { "Cache-Control": "no-store" } });
}

function optionalText(value: unknown, limit: number) {
  if (value == null) return null;
  if (typeof value !== "string" || value.length > limit || /\p{Cc}/u.test(value)) throw new Error();
  return value.trim() || null;
}

function parseSubmission(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const { attemptId, name, email, night, picks, consent, website,
    designation, company, marketingOptIn, campaign } = data as Record<string, unknown>;
  if (!isQuizAttempt(attemptId)) return null;
  if (marketingOptIn !== undefined && typeof marketingOptIn !== "boolean") return null;
  if (website || consent !== true || (night !== "rain" && night !== "train")) return null;
  if (typeof name !== "string" || !name.trim() || name.length > 100 || /\p{Cc}/u.test(name)) return null;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || /\p{Cc}/u.test(email)) return null;
  if (!Array.isArray(picks) || picks.length !== decisionCount ||
    !picks.every((pick): pick is Pick => pick && typeof pick.id === "string" && typeof pick.tech === "boolean")) return null;

  // Whitelist only the two choice fields, then rebuild all metrics on the server.
  const selected = picks.map(({ id, tech }) => ({ id, tech }));
  const run = play(night, selected);
  return {
    attemptId,
    name: name.trim(),
    email: email.trim(),
    designation: optionalText(designation, 100),
    company: optionalText(company, 150),
    marketingOptIn,
    campaign: campaignTags(campaign),
    night: night as "train" | "rain",
    picks: selected,
    report: analyze(night, selected),
    answers: run.answers.map(({ question, title, prompt, choice, tech }) => ({
      question, title, prompt, view: tech ? "technical" : "standard",
      answer: choice.label, detail: tech && choice.tech ? choice.tech : choice.plain,
      costUSD: choice.cost ?? 0, minutes: choice.minutes ?? 0, holdMinutes: choice.hold ?? 0,
    })),
  };
}

async function handleRequest(request: Request) {
  // Next's internal server address can differ from the public request host.
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol.slice(0, -1);
  if (!host || (protocol !== "https" && protocol !== "http") ||
      request.headers.get("origin") !== `${protocol}://${host}` ||
      (request.headers.get("sec-fetch-site") ?? "same-origin") !== "same-origin") return reply(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return reply(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  if (tooFrequent(request)) return reply(429);

  let data;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return reply(413);
      }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply(400);
  }

  if (request.method === "PATCH") {
    if (!isQuizAttempt(data?.attemptId)) return reply(400);
    if (!quizStorageConfigured()) return reply(503);
    try {
      await recordConsultation(data.attemptId, "click");
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    } catch {
      return reply(503);
    }
  }

  let record;
  try {
    record = parseSubmission(data);
    if (!record) return reply(400);
  } catch {
    return reply(400);
  }
  if (!quizStorageConfigured()) return reply(503);
  try {
    if (!await register(record)) return reply(409);
    return reply(201, record.report);
  } catch {
    // A failed write must never unlock the report or expose database details.
    return reply(503);
  }
}

export { handleRequest as POST, handleRequest as PATCH };
