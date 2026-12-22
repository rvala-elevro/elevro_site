"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Play, Ticket } from "lucide-react";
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
    <section id="first-note" aria-labelledby="first-note-title" className="scroll-mt-24 px-4 pt-8 sm:px-6 lg:px-8 [@media(scripting:none)]:hidden">
      <div className={styles.invite}>
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <Ticket size={18} aria-hidden="true" /> Product leadership quiz
          </p>
          <h2 id="first-note-title" className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">
            Will Maya catch the first note?
          </h2>
          <p className="mt-2 max-w-md text-body">
            You run ticketing for 10,000 fans. Spend a $1,000 reserve, handle a gate failure and decide if the band should wait.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <button type="button" aria-haspopup="dialog" className={styles.action} onClick={open}>
              <Play size={15} fill="currentColor" aria-hidden="true" /> {label}
            </button>
            <span className="text-xs text-muted">6 decisions · ~90 sec</span>
          </div>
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
