import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";
import { budget, capacity, concertTime, decisionCount, play, showtime, type Pick } from "@/lib/first-note";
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

function reply(status: number) {
  return Response.json({ ok: status === 201 }, { status, headers: { "Cache-Control": "no-store" } });
}

function parseSubmission(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const { name, email, night, picks, consent, website } = data as Record<string, unknown>;
  if (website || consent !== true || (night !== "rain" && night !== "train")) return null;
  if (typeof name !== "string" || !name.trim() || name.length > 100 || /\p{Cc}/u.test(name)) return null;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || /\p{Cc}/u.test(email)) return null;
  if (!Array.isArray(picks) || picks.length !== decisionCount ||
    !picks.every((pick): pick is Pick => pick && typeof pick.id === "string" && typeof pick.tech === "boolean")) return null;

  const run = play(night, picks);
  return {
    version: 2,
    submittedAt: new Date().toISOString(),
    name: name.trim(),
    email: email.trim(),
    consent: "Save my name, email and quiz answers with Elevro for review.",
    night,
    answers: run.answers.map(({ question, title, prompt, choice, tech }) => ({
      question, title, prompt, view: tech ? "technical" : "standard",
      answer: choice.label, detail: tech && choice.tech ? choice.tech : choice.plain,
      costUSD: choice.cost ?? 0, minutes: choice.minutes ?? 0, holdMinutes: choice.hold ?? 0,
    })),
    result: {
      arrival: concertTime(run.arrival), opening: concertTime(showtime + run.hold),
      madeFirstNote: run.margin >= 0, inside: capacity - run.outside, outside: run.outside,
      budgetUSD: budget, spentUSD: run.spent, recommendedService: run.service.label,
    },
  };
}

export async function POST(request: Request) {
  // Next's internal server address can differ from the public request host.
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol.slice(0, -1);
  if (!host || (protocol !== "https" && protocol !== "http") ||
      request.headers.get("origin") !== `${protocol}://${host}` ||
      (request.headers.get("sec-fetch-site") ?? "same-origin") !== "same-origin") return reply(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return reply(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  if (tooFrequent(request)) return reply(429);

  let record;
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
    record = parseSubmission(JSON.parse(Buffer.concat(chunks).toString("utf8")));
    if (!record) return reply(400);
  } catch {
    return reply(400);
  }

  if (!quizStorageConfigured()) return reply(503);
  const environment = process.env.VERCEL_ENV || "development";
  const day = record.submittedAt.slice(0, 10);
  try {
    await put(`first-note/${environment}/${day}/${randomUUID()}.json`, JSON.stringify(record, null, 2), {
      access: "private",
      allowOverwrite: false,
      contentType: "application/json",
      abortSignal: AbortSignal.timeout(10_000),
    });
    return reply(201);
  } catch {
    // Never include an exception, a blob address or the request in the response or logs.
    return reply(503);
  }
}
