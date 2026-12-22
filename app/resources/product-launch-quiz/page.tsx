import type { Metadata } from "next";
import FirstNoteGame from "@/components/FirstNoteGame";
import styles from "@/components/FirstNoteQuiz.module.css";
import { quizStorageConfigured } from "@/lib/first-note-storage";
import { firstNote } from "@/lib/resource-navigation";

const title = "Product Launch Quiz – Can You Deliver Value on Time and on Budget? | Elevro";
const description = "Test your product leadership skills in a 90-second interactive quiz. Balance time, budget and customer value, then unlock your personalized decision report.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: firstNote.href },
  openGraph: { title, description, url: firstNote.href, siteName: "Elevro", type: "website", images: ["/og-image.png"] },
  twitter: { title, description, card: "summary_large_image", images: ["/og-image.png"] },
};

export default function FirstNotePage() {
  return (
    <main className={`hero-soft-bg ${styles.page}`}>
      <header className="mb-4 text-center sm:mb-6">
        <p className="text-xs font-semibold tracking-wide text-secondary">{firstNote.label}</p>
        <h1 className="mt-1 text-balance text-xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">
          Can You Make the Right Decisions Under Pressure?
        </h1>
      </header>
      <noscript>Enable JavaScript to play First Note.</noscript>
      <div className={`${styles.panel} [@media(scripting:none)]:hidden`}>
        <FirstNoteGame canSave={quizStorageConfigured()} />
      </div>
    </main>
  );
}
