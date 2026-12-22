import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { scoreCard, resultCampaign } from "@/lib/first-note-card";
import { publicScore } from "@/lib/first-note-scores";
import { firstNote } from "@/lib/resource-navigation";
import { siteConfig } from "@/lib/site-config";
import styles from "@/components/FirstNoteQuiz.module.css";

type Props = { params: Promise<{ score: string }> };
export const revalidate = 86400;

async function result({ params }: Props) {
  const score = publicScore((await params).score);
  if (!score) notFound();
  return scoreCard(score);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const card = await result(props);
  const origin = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? "https://" + process.env.VERCEL_URL : siteConfig.url;
  const url = origin + card.path;
  const image = { url: url + "/card", width: 1200, height: 630, type: "image/png", alt: card.summary };
  const title = card.title;
  const description = card.summary + " " + card.challenge;
  return {
    title, description, robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Elevro", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ChallengePage(props: Props) {
  const card = await result(props);
  return (
    <main className={`hero-soft-bg ${styles.page} text-center`}>
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <p className="text-sm font-semibold text-secondary">{firstNote.label}</p>
        <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          {card.challenge}
        </h1>
        <Image src={card.path + "/card"} alt={card.summary} width={1200} height={630}
          unoptimized loading="eager" className="my-6 h-auto w-full rounded-2xl shadow-lg" />
        <Link href={firstNote.href + resultCampaign} className={styles.action}>
          Play the 90-second quiz <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <p className="mt-3 text-sm text-muted">Six decisions. Name and email to unlock your report.</p>
      </div>
    </main>
  );
}
