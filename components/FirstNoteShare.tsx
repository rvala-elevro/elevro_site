"use client";

import Image from "next/image";
import { Copy, Download } from "lucide-react";
import { useState } from "react";
import { resultCampaign, scoreCard, type PublicScore } from "@/lib/first-note-card";
import { quizEvent } from "@/lib/quiz-analytics";
import styles from "./FirstNoteResults.module.css";
import game from "./FirstNoteQuiz.module.css";

export default function FirstNoteShare({ actual, inDialog }: { actual: PublicScore; inDialog: boolean }) {
  const [copy, setCopy] = useState<"ready" | "copied" | "manual">("ready");
  const Heading = inDialog ? "h4" : "h3";
  const card = scoreCard(actual);
  // Results only mount after a successful browser submission.
  const shareURL = window.location.origin + card.path + resultCampaign;
  const caption = card.caption + "\n" + shareURL;
  const image = card.path + "/card";

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(caption);
      setCopy("copied");
      quizEvent("quiz_caption_copy");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <div className={styles.share}>
      <Image src={image} alt={card.summary} width={1200} height={630} unoptimized className={styles.card} />
      <div>
        <Heading className={styles.heading}>Challenge your network</Heading>
        <p>Share your score. Your name, contact details and decisions stay private.</p>
        <div className={styles.shareActions}>
          <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(shareURL)}
            className={styles.linkedin} target="_blank" rel="noopener noreferrer"
            onClick={() => quizEvent("quiz_linkedin_open")}>
            <Image src="/brands/linkedin.svg" width={20} height={20} alt="" />
            Share on LinkedIn
          </a>
          <button type="button" className={game.link} onClick={copyCaption} aria-live="polite">
            <Copy size={16} aria-hidden="true" />{copy === "copied" ? "Post copied" : "Copy post"}
          </button>
          <a href={image} className={game.link} download="Elevro-First-Note.png" onClick={() => quizEvent("quiz_card_download")}>
            <Download size={16} aria-hidden="true" />Download card
          </a>
        </div>
        {copy === "manual" && (
          <textarea aria-label="Copy your post" className="mt-2 w-full rounded-lg border p-3 text-sm" rows={5}
            readOnly value={caption} onFocus={event => event.currentTarget.select()} />
        )}
      </div>
    </div>
  );
}
