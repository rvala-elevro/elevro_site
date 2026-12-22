"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { budget, capacity, concertTime, dollars } from "@/lib/first-note";
import type { FirstNoteReport } from "@/lib/first-note-report";
import styles from "./FirstNoteQuiz.module.css";

type Outcome = FirstNoteReport["actual"];

function difference(from: Outcome, to: Outcome) {
  const changes = [];
  const saved = from.spent - to.spent;
  const fans = to.inside - from.inside;
  const earlier = from.arrival - to.arrival;
  const delay = to.delay - from.delay;
  if (saved) changes.push(`${dollars(Math.abs(saved))} ${saved > 0 ? "saved" : "extra"}`);
  if (earlier) changes.push(`Maya ${Math.abs(earlier)} min ${earlier > 0 ? "earlier" : "later"}`);
  if (fans) changes.push(`${Math.abs(fans)} ${fans > 0 ? "more" : "fewer"} fans inside`);
  if (delay) changes.push(`show ${Math.abs(delay)} min ${delay > 0 ? "later" : "earlier"}`);
  return changes.join(" · ") || "Same result for this crowd";
}

export default function FirstNoteResults({ report, inDialog }: { report: FirstNoteReport; inDialog: boolean }) {
  const Heading = inDialog ? "h4" : "h3";
  const { actual, reviews, highlight, service } = report;
  const [index, setIndex] = useState(highlight);
  const selected = reviews[index];
  const alternate = selected.alternative!;
  const outside = capacity - actual.inside;
  const reserve = budget - actual.spent;
  return (
    <>
      <p className="mt-2 text-sm leading-relaxed">
        {outside ? `${outside} fans missed the opening.` : "All 10,000 fans were inside for the opening."}{" "}
        {actual.delay ? `The band waited ${actual.delay} minutes.` : "The band started on time."}{" "}
        {reserve === 0 ? "You used the full reserve." : `You finished ${dollars(Math.abs(reserve))} ${reserve > 0 ? "under" : "over"} budget.`}
      </p>
      <div className={styles.replay}>
        <label htmlFor="replay-choice" className="flex items-center gap-2 font-semibold text-primary">
          <SlidersHorizontal size={17} aria-hidden="true" /> {selected.keep ? "Compare a trade-off" : "A change worth trying"}
        </label>
        <p className="mt-1 text-sm text-muted">Replay one decision. Your other five calls stay the same.</p>
        <select id="replay-choice" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {reviews.map((review, i) => review.alternative && (
            <option key={i} value={i}>{review.selected} → {review.alternative.label}</option>
          ))}
        </select>
        <div aria-live="polite" aria-atomic="true">
          <table>
            <caption className="sr-only">Your result compared with {alternate.label}</caption>
            <thead><tr><td /><th scope="col">Your night</th><th scope="col">Replay</th></tr></thead>
            <tbody>
              <tr><th scope="row">Maya inside</th><td>{concertTime(actual.arrival)}</td><td>{concertTime(alternate.arrival)}</td></tr>
              <tr><th scope="row">First note</th><td>{concertTime(actual.opening)}</td><td>{concertTime(alternate.opening)}</td></tr>
              <tr><th scope="row">Fans inside</th><td>{actual.inside.toLocaleString("en-US")}</td><td>{alternate.inside.toLocaleString("en-US")}</td></tr>
              <tr><th scope="row">Spent</th><td>{dollars(actual.spent)}</td><td>{dollars(alternate.spent)}</td></tr>
            </tbody>
          </table>
          <p className="mt-2 font-semibold text-secondary">{difference(actual, alternate)}</p>
        </div>
      </div>
      <Heading className="mt-6 text-lg font-semibold text-primary">Your six calls, reviewed</Heading>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        The priorities are staying within $1,000, getting Maya in on time, then getting more fans inside with less delay. Changing gates changes the ticket problem, so we compare travel time alone for that call.
      </p>
      <ol className={styles.reviews}>
        {reviews.map(({ title, selected, keep, lesson, alternative }, i) => (
          <li key={title}>
            <span aria-hidden="true">{i + 1}</span>
            <div>
              <p className="text-xs text-muted">{title}</p>
              <p className="my-1 flex flex-wrap items-center gap-x-3 font-semibold text-primary">
                {selected}
                {keep ? <span className={styles.keep}><Check size={14} aria-hidden="true" /> Keep</span>
                  : <span className="text-xs text-secondary">Rethink</span>}
              </p>
              <p>{lesson}</p>
              {alternative && (
                <p className="mt-1.5 text-secondary">
                  <strong>{alternative.label}</strong> <ArrowRight size={14} className="inline" aria-hidden="true" /> {difference(actual, alternative)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <Link href={service.href} prefetch={false} className={styles.link}>
        Explore {service.label} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
      </Link>
    </>
  );
}
