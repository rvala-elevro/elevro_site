"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, AudioLines, ChevronRight, Clock3,
  CodeXml, Play, RotateCcw, Sparkle, Ticket, X,
} from "lucide-react";
import { concertTime, decisions, relatedService, showtime, startTime, type Choice } from "@/lib/first-note";
import styles from "./FirstNoteQuiz.module.css";

const action = "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-on-brand hover:bg-primary motion-safe:transition-colors";

function ConcertTicket() {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.record} />
      <div className={styles.ticket}>
        <div className={styles.face}>
          <div className={styles.admit}><AudioLines /> Live in concert</div>
          <div className={styles.name}>First Note<Sparkle fill="currentColor" /></div>
          <div className={styles.seat}><span>Floor A</span><span>Seat 12</span><span>{concertTime(showtime)}</span></div>
        </div>
        <div className={styles.stub}><span>Admit one</span></div>
      </div>
    </div>
  );
}

function arrivalHeadline(time: number) {
  const delta = showtime - time;
  if (delta > 0) return `Maya’s in with ${delta} ${delta === 1 ? "minute" : "minutes"} to spare!`;
  if (delta === 0) return "Maya’s in on the first note!";
  return `Maya’s in ${-delta} ${delta === -1 ? "minute" : "minutes"} late.`;
}

function Recap({ answers, technical, replay }: { answers: Choice[]; technical: boolean; replay: () => void }) {
  const service = relatedService(answers);
  return (
    <>
      <ol role="list" className="mt-3 divide-y divide-primary/10">
        {answers.map(({ label, minutes, outcome, insight }) => (
          <li key={label} className="py-3">
            <div className="flex items-center justify-between gap-3 font-semibold text-primary">
              {label}<span className="text-xs text-secondary">{minutes === 0 ? "Instant" : `+${minutes} min`}</span>
            </div>
            <p className="mt-1 text-xs text-muted">{technical ? insight : outcome}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" className={action} onClick={replay}>
          <RotateCcw size={16} aria-hidden="true" /> Play again
        </button>
        <Link href={service.href} prefetch={false} className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-secondary hover:underline">
          Explore {service.label} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export default function FirstNoteQuiz() {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [playing, setPlaying] = useState(false);
  const [answers, setAnswers] = useState<Choice[]>([]);
  const [technical, setTechnical] = useState(false);
  const step = answers.length;
  const decision = decisions[step];
  const previous = answers[step - 1];
  const time = startTime + answers.reduce((total, answer) => total + answer.minutes, 0);

  useLayoutEffect(() => {
    if (!playing) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [playing, answers]);

  return (
    <section id="first-note" aria-labelledby="first-note-title" className="scroll-mt-24 px-4 pt-8 sm:px-6 lg:px-8 [@media(scripting:none)]:hidden">
      <div className={styles.invite}>
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <Ticket size={18} aria-hidden="true" /> Product quiz
          </p>
          <h2 id="first-note-title" className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">
            Will Maya catch the first note?
          </h2>
          <p className="mt-2 max-w-md text-body">
            Maya has eight minutes to get into a sold-out concert. You’re in charge of the ticketing app.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <button type="button" aria-haspopup="dialog" className={action} onClick={() => setPlaying(true)}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              {!decision ? "View result" : step ? "Resume quiz" : "Play the quiz"}
            </button>
            <span className="text-xs text-muted">{decisions.length} decisions · ~45 sec</span>
          </div>
        </div>
        <ConcertTicket />
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="First Note concert quiz"
        onClose={() => setPlaying(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {playing && (
          <div>
            <div className={styles.header}>
              <div>
                <span className="flex items-center gap-2 font-semibold italic">
                  <AudioLines size={21} color="#ffc6c7" aria-hidden="true" /> First Note
                </span>
                <span className="block text-xs text-[#ffe1dd]">Show at {concertTime(showtime)}</span>
              </div>
              <span className="ml-auto flex items-center gap-2 font-semibold tabular-nums">
                <Clock3 size={16} aria-hidden="true" /> {concertTime(time)}
              </span>
              <button type="button" aria-label="Close quiz" className={styles.close} onClick={() => dialog.current?.close()}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div key={step} className={styles.body}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-secondary">
                <span>{decision ? `Decision ${step + 1} of ${decisions.length}` : "Your result"}</span>
                <button type="button" role="switch" aria-checked={technical} className={styles.switch} onClick={() => setTechnical(!technical)}>
                  <CodeXml size={17} aria-hidden="true" /> Tech view
                  <span aria-hidden="true" />
                </button>
              </div>
              <h3
                ref={heading}
                tabIndex={-1}
                aria-describedby={decision ? "first-note-question" : undefined}
                className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-primary outline-none sm:text-3xl"
              >
                <span className="sr-only">{concertTime(time)}. {decision ? `Decision ${step + 1} of ${decisions.length}. ` : "Quiz result. "}</span>
                {decision ? decision.title(answers[0]?.label) : arrivalHeadline(time)}
              </h3>
              {decision ? (
                <>
                  <p id="first-note-question" className="mt-2 leading-normal" aria-live="polite">{technical ? decision.technical : decision.plain}</p>
                  <div className="mt-5 grid gap-2.5">
                    {decision.choices.map((choice, index) => (
                      <button
                        key={choice.label}
                        type="button"
                        className={styles.choice}
                        onClick={() => setAnswers([...answers, choice])}
                      >
                        <span className={styles.letter}>{String.fromCharCode(65 + index)}</span>
                        {technical ? choice.technical : choice.plain}
                        <ChevronRight size={17} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                  <div className={styles.footer}>
                    {previous ? (
                      <>
                        <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-semibold text-secondary hover:underline" onClick={() => setAnswers(answers.slice(0, -1))}>
                          <ArrowLeft size={15} aria-hidden="true" /> Back
                        </button>
                        <span>{previous.label} · {previous.minutes ? `+${previous.minutes} min` : "Instant"}</span>
                      </>
                    ) : <span>Take your time. Only choices move the clock.</span>}
                  </div>
                </>
              ) : (
                <Recap answers={answers} technical={technical} replay={() => setAnswers([])} />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
