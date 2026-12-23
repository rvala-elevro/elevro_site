/* eslint-disable @next/next/no-img-element -- ImageResponse embeds the local SVG directly. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ConcertArtwork } from "@/components/ConcertTicket";
import { scoreCard } from "@/lib/first-note-card";
import { publicScore } from "@/lib/first-note-scores";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ score: string }> }) {
  const score = publicScore((await params).score);
  if (!score) return new Response(null, { status: 404 });
  const card = scoreCard(score);
  const logo = await readFile(join(process.cwd(), "public/elevro-logo.svg"), "base64");
  const metrics = [
    ["Fans in · 10,000 seats", card.fans],
    ["Start · 8 PM target", card.start],
    ["Spend · $1,000 limit", card.cost],
  ];

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#251331", color: "#fff9f4" }}>
      <div style={{ display: "flex", position: "absolute", top: -32, right: -153 }}>
        <ConcertArtwork stage card />
      </div>
      <div style={{ display: "flex", position: "absolute", inset: 0, width: "100%", height: 530,
        backgroundImage: "linear-gradient(90deg, #251331 32%, rgba(37,19,49,0.68) 51%, rgba(37,19,49,0) 74%)" }} />
      <div style={{ display: "flex", position: "absolute", top: 278, left: 0, width: "100%", height: 251,
        backgroundImage: "linear-gradient(180deg, rgba(37,19,49,0), #251331 49%)" }} />
      <div style={{ display: "flex", alignItems: "center", margin: "50px 60px 35px", color: "#ffccaa", fontSize: 27, letterSpacing: 3, fontWeight: 700 }}>
        {[14, 27, 40, 22, 34, 14].map((height, i) => (
          <div key={i} style={{ width: 5, height, background: "#ffccaa", borderRadius: 4, marginRight: 5 }} />
        ))}
        <span style={{ marginLeft: 16 }}>FIRST NOTE</span>
        <span style={{ marginLeft: 26, letterSpacing: 0, fontWeight: 400, borderLeft: "2px solid #bc91a8", paddingLeft: 26 }}>Product Launch Quiz</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginLeft: 60, fontSize: 78, lineHeight: 1.1, letterSpacing: -3, fontWeight: 700 }}>
        <span style={{ WebkitTextStroke: "2px #fff9f4" }}>{card.lineOne}</span>
        <span style={{ color: "#ffcfad", WebkitTextStroke: "2px #ffcfad" }}>{card.lineTwo}</span>
      </div>
      <div style={{ display: "flex", position: "absolute", top: 386, left: 60, width: 1080 }}>
        {metrics.map(([label, value], i) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", width: 360,
            paddingLeft: i ? 56 : 0, borderLeft: i ? "2px solid #705274" : "none" }}>
            <span style={{ fontSize: 25, color: "#ebd6ec" }}>{label}</span>
            <span style={{ fontSize: 52, fontWeight: 700, marginTop: 2 }}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", position: "absolute", bottom: 0, height: 100, width: "100%", padding: "0 60px",
        alignItems: "center", justifyContent: "space-between", background: "#fff3e6", color: "#2b1438" }}>
        <img src={"data:image/svg+xml;base64," + logo} alt="" width={200} height={44} />
        <span style={{ fontSize: 31, fontWeight: 700 }}>Your turn. Six decisions in 90 seconds.</span>
      </div>
    </div>,
    {
      width: 1200, height: 630,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
        "Content-Disposition": 'inline; filename="Elevro-First-Note.png"',
        "X-Robots-Tag": "noindex",
      },
    },
  );
}
