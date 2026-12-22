import type { Metadata } from "next";
import FirstNoteGame from "@/components/FirstNoteGame";
import styles from "@/components/FirstNoteQuiz.module.css";
import { quizStorageConfigured } from "@/lib/first-note-storage";
import { firstNote } from "@/lib/resource-navigation";

const title = "First Note | Product Leadership Quiz | Elevro";
const description = "Run ticketing for 10,000 fans. Make six decisions about money, reliability and customer experience in Elevro’s interactive product engineering quiz.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: firstNote.href },
  openGraph: { title, description, url: firstNote.href, type: "website", images: ["/og-image.png"] },
  twitter: { title, description, card: "summary_large_image", images: ["/og-image.png"] },
};

export default function FirstNotePage() {
  return (
    <main className={`hero-soft-bg ${styles.page}`}>
      <h1 className="sr-only">First Note · Product leadership quiz</h1>
      <noscript>Enable JavaScript to play First Note.</noscript>
      <div className={`${styles.panel} [@media(scripting:none)]:hidden`}>
        <FirstNoteGame canSave={quizStorageConfigured()} />
      </div>
    </main>
  );
}
