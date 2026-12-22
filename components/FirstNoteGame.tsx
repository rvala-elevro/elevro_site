"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { quizEvent } from "@/lib/quiz-analytics";
import { ArrowLeft, ArrowUpRight, AudioLines, Check, ChevronRight, Copy, LockKeyhole, RotateCcw, Wallet, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { budget, decisionCount, dollars, play, type Night, type Pick } from "@/lib/first-note";
import { firstNote } from "@/lib/resource-navigation";
import type { FirstNoteReport } from "@/lib/first-note-report";
import ConcertTicket from "./ConcertTicket";
import FirstNoteResults from "./FirstNoteResults";
import FirstNoteSubmission from "./FirstNoteSubmission";
import styles from "./FirstNoteQuiz.module.css";

function resultTitle({ margin }: FirstNoteReport["actual"]) {
  const minutes = Math.abs(margin);
  if (!minutes) return "Maya made it on the first note!";
  return <>Maya {margin > 0 ? "beat" : "missed"} the first note by <em>{minutes} {minutes === 1 ? "minute" : "minutes"}.</em></>;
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
  const [result, setResult] = useState<{ report: FirstNoteReport; attemptId: string } | null>(null);
  const report = result?.report;
  const [tech, setTech] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const reportedStart = useRef(false);
  const inDialog = Boolean(close);
  const step = picks.length;
  const { current, spent } = play(night, picks);
  const Heading = close ? "h3" : "h2";

  useLayoutEffect(() => {
    const node = heading.current;
    if (!node || (!inDialog && !started.current)) return;
    const modal = node.closest("dialog");
    if (modal) modal.scrollTop = 0;
    else {
      const game = node.closest("section");
      if (game && game.getBoundingClientRect().top < 88) {
        game.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    node.focus({ preventScroll: true });
  }, [step, inDialog, report]);

  function choose(id: string) {
    const next = [...picks, { id, tech }];
    started.current = true;
    setPicks(next);
    const done = next.length === decisionCount;
    onProgress?.(done && canSave ? "Finish registration" : "Resume quiz");

    // Report only final choices, so changing an answer doesn't double count it.
    // No contact fields, free text, visitor identifiers or private submission IDs.
    if (!reportedStart.current) {
      reportedStart.current = true;
      quizEvent("quiz_start", { entry: close ? "homepage" : "quiz page", night });
    }
    if (done) {
      const final = play(night, next);
      for (const answer of final.answers) {
        track("First Note decision", { question: answer.question, answer: answer.choice.label });
      }
      quizEvent("quiz_complete", { night, tech: next.some(pick => pick.tech) });
    }
  }

  function replay() {
    setResult(null);
    reportedStart.current = false;
    setPicks([]);
    setNight(night === "train" ? "rain" : "train");
    setTech(false);
    onProgress?.("Play the quiz");
  }

  return (
    <section aria-label="First Note decisions" className={styles.game}>
      {close && (
        <div className={styles.dismiss}>
          <button type="button" aria-label="Close quiz" className={styles.close} onClick={close}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className={styles.layout} data-report={Boolean(report)}>
        <header className={styles.scene}>
          <ConcertTicket stage />
          <div className={styles.sceneText}>
            <p className={styles.brand}>
              <AudioLines size={22} aria-hidden="true" /> First Note
              <span>{report ? "Your report" : "90 sec quiz"}</span>
            </p>
            {report ? (
              <Heading ref={heading} tabIndex={-1} className={styles.verdict}>
                {resultTitle(report.actual)}
              </Heading>
            ) : (
              <>
                <p className={styles.bill}>10,000 fans. <em>10 minutes.</em></p>
                <p className={styles.mission}>Get Maya in for the 8 PM show. Stay within $1,000.</p>
              </>
            )}
          </div>
        </header>
        {result ? (
          <FirstNoteResults report={result.report} attemptId={result.attemptId} inDialog={inDialog} />
        ) : (
          <div className={styles.body}>
            {current ? (
              <div className={styles.controls}>
                <div className={styles.progress}>
                  <span>{step + 1} of {decisionCount}</span>
                  <div aria-hidden="true">
                    {Array.from({ length: decisionCount }, (_, i) => <i key={i} data-active={i <= step} />)}
                  </div>
                </div>
                <button type="button" role="switch" aria-checked={tech} className={styles.switch} onClick={() => setTech(!tech)}>
                  Tech view <span aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className={styles.completed}><Check size={18} aria-hidden="true" /> All {decisionCount} decisions made</p>
            )}
            <div key={step} className={styles.question}>
              <Heading
                ref={heading}
                tabIndex={-1}
                aria-describedby={current ? "first-note-question" : undefined}
                className={styles.title}
              >
                <span className="sr-only">{current ? `Decision ${step + 1} of ${decisionCount}. ` : "Registration. "}</span>
                {current ? current.title : "Did Maya make it?"}
              </Heading>
              {current ? (
                <>
                  <p id="first-note-question" className={styles.prompt} aria-live="polite">{tech ? current.tech : current.prompt}</p>
                  <div className={styles.choices}>
                    {current.options.map((choice, index) => (
                      <button key={choice.id} type="button" className={styles.choice} onClick={() => choose(choice.id)}>
                        <span className={styles.letter}>{"ABC"[index]}</span>
                        <span>{tech && choice.tech ? choice.tech : choice.plain}</span>
                        {choice.cost !== undefined
                          ? <span className={styles.cost}>{dollars(choice.cost)}</span>
                          : <ChevronRight size={17} aria-hidden="true" />}
                      </button>
                    ))}
                  </div>
                  <div className={styles.footer}>
                    {step > 0 ? (
                      <button type="button" className={styles.link} onClick={() => {
                        setPicks(picks.slice(0, -1));
                        if (step === 1) onProgress?.("Play the quiz");
                      }}>
                        <ArrowLeft size={16} aria-hidden="true" /> Back
                      </button>
                    ) : (
                      <span className={styles.notice}>
                        <LockKeyhole size={15} aria-hidden="true" />
                        {canSave ? "Name and email for results" : "Practice round · Reports offline"}
                      </span>
                    )}
                    <span className={styles.funds}><Wallet size={17} aria-hidden="true" /> {dollars(budget - spent)} left</span>
                  </div>
                </>
              ) : (
                <FirstNoteSubmission canSave={canSave} night={night} picks={picks} unlock={(report, attemptId) => {
                  setResult({ report, attemptId });
                  onProgress?.("View report");
                }} />
              )}
            </div>
          </div>
        )}
        {!current && (
          <div className={styles.actions}>
            <button type="button" className={styles.link} onClick={replay}>
              <RotateCcw size={16} aria-hidden="true" /> Play another night
            </button>
            {report && (
              <Link href={report.service.href} prefetch={false} className={styles.link}>
                {report.service.label} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
            <ShareChallenge />
          </div>
        )}
      </div>
    </section>
  );
}
