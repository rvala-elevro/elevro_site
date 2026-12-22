"use client";

import { track } from "@vercel/analytics";
import { ArrowLeft, AudioLines, ChevronRight, CodeXml, Copy, RotateCcw, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { budget, decisionCount, dollars, play, type Night, type Pick } from "@/lib/first-note";
import { firstNote } from "@/lib/resource-navigation";
import type { FirstNoteReport } from "@/lib/first-note-report";
import FirstNoteResults from "./FirstNoteResults";
import FirstNoteSubmission from "./FirstNoteSubmission";
import styles from "./FirstNoteQuiz.module.css";

function resultTitle({ margin }: FirstNoteReport["actual"]) {
  const minutes = Math.abs(margin);
  if (!minutes) return "Maya made it on the first note!";
  return `Maya ${margin > 0 ? "beat" : "missed"} the first note by ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
}

function ShareChallenge() {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin + firstNote.href);
      setState("copied");
    } catch {
      setState("manual");
    }
  }
  if (state === "manual") return (
    <input aria-label="Quiz link" readOnly value={window.location.origin + firstNote.href}
      onFocus={(event) => event.currentTarget.select()} className="max-w-full rounded-md border p-2" />
  );
  return (
    <button type="button" onClick={copy} className={styles.link} aria-live="polite">
      <Copy size={16} aria-hidden="true" /> {state === "copied" ? "Link copied" : "Copy quiz link"}
    </button>
  );
}

type GameProps = {
  canSave: boolean;
  close?: () => void;
  onProgress?: (label: string) => void;
};

export default function FirstNoteGame({ canSave, close, onProgress }: GameProps) {
  const [night, setNight] = useState<Night>("train");
  const [picks, setPicks] = useState<Pick[]>([]);
  const [report, setReport] = useState<FirstNoteReport | null>(null);
  const [tech, setTech] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const reportedStart = useRef(false);
  const inDialog = Boolean(close);
  const step = picks.length;
  const { current, answers, spent } = play(night, picks);
  const phase = ["Plan", "Route", "Ticket", "Recovery", "Entry", "Showtime"][step];
  const previous = answers.at(-1)?.choice;
  const Heading = close ? "h3" : "h2";

  useLayoutEffect(() => {
    const node = heading.current;
    if (!node || (!inDialog && !started.current)) return;
    const modal = node.closest("dialog");
    if (modal) modal.scrollTop = 0;
    else node.closest("section")?.scrollIntoView({ block: "start", behavior: "instant" });
    node.focus({ preventScroll: true });
  }, [step, inDialog, report]);

  function choose(id: string) {
    const next = [...picks, { id, tech }];
    started.current = true;
    setPicks(next);
    const done = next.length === decisionCount;
    onProgress?.(done ? "Finish registration" : "Resume quiz");

    // Report only final choices, so changing an answer doesn't double count it.
    // No contact fields, free text, visitor identifiers or private submission IDs.
    if (!reportedStart.current) {
      reportedStart.current = true;
      track("First Note started", { entry: close ? "homepage" : "quiz page", night });
    }
    if (done) {
      const final = play(night, next);
      for (const answer of final.answers) {
        track("First Note decision", { question: answer.question, answer: answer.choice.label });
      }
      track("First Note completed", { night, tech: next.some(pick => pick.tech) });
    }
  }

  function replay() {
    setReport(null);
    reportedStart.current = false;
    setPicks([]);
    setNight(night === "train" ? "rain" : "train");
    setTech(false);
    onProgress?.("Play the quiz");
  }

  return (
    <section aria-label="First Note decisions" className={styles.game}>
      <div className={styles.header}>
        <div>
          <span className="flex items-center gap-2 font-semibold italic">
            <AudioLines size={21} color="#ffc6c7" aria-hidden="true" /> First Note
          </span>
          <span className="block text-xs text-[#ffe1dd]">Showtime · 8 PM</span>
        </div>
        <div className="ml-auto text-right tabular-nums">
          <span className="block font-semibold">{current ? dollars(budget - spent) : report ? "Backstage" : "6 of 6"}</span>
          <span className="block text-xs text-[#ffe1dd]">{current ? "Budget left" : report ? "Your report" : "Decisions made"}</span>
        </div>
        {close && <button type="button" aria-label="Close quiz" className={styles.close} onClick={close}>
          <X size={20} aria-hidden="true" />
        </button>}
      </div>
      <div className={styles.progress} aria-hidden="true">
        {Array.from({ length: decisionCount }, (_, index) => <span key={index} data-done={index < step} />)}
      </div>
      <div key={step} className={styles.body}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-secondary">
          <span>{current ? `Decision ${step + 1} of ${decisionCount} · ${phase}` : report ? "Opening night" : "Backstage pass"}</span>
          {current ? (
            <button type="button" role="switch" aria-checked={tech} className={styles.switch} onClick={() => setTech(!tech)}>
              <CodeXml size={17} aria-hidden="true" /> Tech view <span aria-hidden="true" />
            </button>
          ) : <ShareChallenge />}
        </div>
        <Heading
          ref={heading}
          tabIndex={-1}
          aria-describedby={current ? "first-note-question" : undefined}
          className="mt-2 text-balance text-2xl font-semibold leading-tight tracking-tight text-primary outline-none sm:text-3xl"
        >
          <span className="sr-only">{current ? `Decision ${step + 1} of ${decisionCount}. ` : report ? "Quiz result. " : "Registration. "}</span>
          {current ? current.title : report ? resultTitle(report.actual) : "The lights go down. Did Maya get in?"}
        </Heading>
        {current ? (
          <>
            <p id="first-note-question" className="mt-2 leading-normal" aria-live="polite">{tech ? current.tech : current.prompt}</p>
            <div className="mt-5 grid gap-2.5">
              {current.options.map((choice, index) => (
                <button key={choice.id} type="button" className={styles.choice} onClick={() => choose(choice.id)}>
                  <span className={styles.letter}>{"ABC"[index]}</span>
                  <span>{tech && choice.tech ? choice.tech : choice.plain}</span>
                  {choice.cost !== undefined
                    ? <span className="text-xs font-semibold text-secondary">{dollars(choice.cost)}</span>
                    : <ChevronRight size={17} aria-hidden="true" />}
                </button>
              ))}
            </div>
            <div className={styles.footer}>
              {previous ? (
                <>
                  <button type="button" className={styles.link} onClick={() => {
                    setPicks(picks.slice(0, -1));
                    if (step === 1) onProgress?.("Play the quiz");
                  }}>
                    <ArrowLeft size={15} aria-hidden="true" /> Back
                  </button>
                  <span>{previous.label} · {previous.minutes === undefined ? dollars(previous.cost ?? 0) : `+${previous.minutes} min`}</span>
                </>
              ) : <span>{canSave ? "Play at your pace. Name and email unlock your report." : "Practice round · Registration is currently offline."}</span>}
            </div>
          </>
        ) : (
          <>
            {report ? (
              <FirstNoteResults report={report} inDialog={inDialog} />
            ) : (
              <FirstNoteSubmission canSave={canSave} night={night} picks={picks} unlock={value => {
                setReport(value);
                onProgress?.("View report");
              }} />
            )}
            <div className={styles.footer}>
              <button type="button" className={styles.link} onClick={replay}>
                <RotateCcw size={16} aria-hidden="true" /> Play another night
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
