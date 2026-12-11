import { fetchPublicOpenings } from "@/lib/careers";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const openings = await fetchPublicOpenings(AbortSignal.timeout(12_000));
    return Response.json(openings, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=180" },
    });
  } catch {
    return Response.json({ error: "Open positions are temporarily unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
