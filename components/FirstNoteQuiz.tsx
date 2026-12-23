"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Play, Ticket } from "lucide-react";
import { firstNote } from "@/lib/resource-navigation";
import ConcertTicket from "./ConcertTicket";
import styles from "./FirstNoteQuiz.module.css";

// Load the game and its submission form only when a visitor chooses to play.
const Game = dynamic(() => import("./FirstNoteGame"), {
  loading: () => <p role="status" className="p-8">Opening First Note…</p>,
});

export default function FirstNoteQuiz({ canSave }: { canSave: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const [label, setLabel] = useState("Play the quiz");

  function open() {
    setStarted(true);
    dialog.current?.showModal();
    dialog.current?.querySelector("h3")?.focus({ preventScroll: true });
  }

  return (
    <section id="first-note" aria-labelledby="first-note-title" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 [@media(scripting:none)]:hidden">
      <div className={styles.invite}>
        <div className="max-w-xl">
          <Link href={firstNote.href} prefetch={false}
            className="relative z-2 flex min-h-6 w-fit items-center gap-2 text-xs font-semibold text-[#ffcfb4] hover:underline focus-visible:outline-white">
            <Ticket size={18} aria-hidden="true" /> First Note · {firstNote.label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <h2 id="first-note-title" className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            <span className="inline-block">10,000 fans.</span>{" "}<span className="inline-block">10 minutes.</span>{" "}<em>Your call.</em>
          </h2>
          <p className="mt-3 max-w-md text-lg text-pretty text-[#f6e5f3]">
            A ticket scanner fails just before the concert. Do you delay the show or leave fans outside?
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <button type="button" aria-haspopup="dialog" className={styles.action} onClick={open}>
              <Play size={15} fill="currentColor" aria-hidden="true" /> {label}
            </button>
            <span className="text-sm text-[#ffdfd6]">6 decisions · 90 seconds</span>
          </div>
          <p className="mt-4 max-w-md text-pretty text-[#f3deef]">
            {canSave ? "Enter your name and email after you play. Your report shows where you could save time or money." : "Practice round · Reports are temporarily offline."}
          </p>
        </div>
        <ConcertTicket />
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-label="First Note concert quiz"
        onClose={(event) => event.currentTarget.querySelector("form")?.reset()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {started && <Game canSave={canSave} close={() => dialog.current?.close()} onProgress={setLabel} />}
      </dialog>
    </section>
  );
}
