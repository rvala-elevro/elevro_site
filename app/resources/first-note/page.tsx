import type { Metadata } from "next";
import { Ticket } from "lucide-react";
import ConcertTicket from "@/components/ConcertTicket";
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
    <main className="hero-soft-bg px-4 pb-12 pt-24 sm:px-6 lg:pb-20 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <header className="mx-auto w-full max-w-xl lg:sticky lg:top-32 lg:pt-6">
          <p className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <Ticket size={18} aria-hidden="true" /> Product leadership quiz · 6 decisions · 90 sec
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Will Maya catch the first note?
          </h1>
          <p className="mt-3 max-w-md text-body">
            You run ticketing for 10,000 fans. Get Maya inside by 8 PM and keep the show within budget.
          </p>
          <div className="mt-10 hidden lg:block"><ConcertTicket /></div>
        </header>
        <div className={styles.panel}>
          <noscript>Enable JavaScript to play First Note.</noscript>
          <div className="[@media(scripting:none)]:hidden">
            <FirstNoteGame canSave={quizStorageConfigured()} />
          </div>
        </div>
      </div>
    </main>
  );
}
