"use client";

import Link from "next/link";
import { useState } from "react";
import { startConsultation } from "@/lib/quiz-analytics";
import FirstNoteShare from "./FirstNoteShare";
import { ArrowRight, Check, ChevronDown, CircleCheck, Clock3, Lightbulb, Users, Wallet } from "lucide-react";
import { budget, capacity, concertTime, dollars } from "@/lib/first-note";
import type { FirstNoteReport } from "@/lib/first-note-report";
import styles from "./FirstNoteQuiz.module.css";
import reportStyles from "./FirstNoteResults.module.css";

type Outcome = FirstNoteReport["actual"];
type Review = FirstNoteReport["reviews"][number];
const decisions = ["Backup plan", "Gate choice", "Ticket access", "Reader failure", "Entry check", "Showtime"];
const measures = {
  spent: "Total spend",
  margin: "Time missed after opening",
  inside: "Fans still outside",
  delay: "Show delay",
  arrival: "Time to enter",
  route: "Walk and wait",
};

function takeaway({ keep, comparison: { metric, yours, replay } }: Review) {
  const diff = Math.abs(yours - replay);
  const time = `${diff} min`;
  switch (metric) {
    case "spent": return keep ? `You saved ${dollars(diff)}` : `Save ${dollars(diff)}`;
    case "inside": return keep ? `You got ${diff} more fans in` : `Get ${diff} more fans inside`;
    case "margin": return keep ? "Maya caught the opening" : "Get Maya in for the first song";
    case "delay": return keep ? `The show started ${time} earlier` : `Start the show ${time} earlier`;
    case "arrival": return keep ? `Maya got in ${time} earlier` : `Get Maya in ${time} earlier`;
    case "route": return keep ? `You saved Maya ${time}` : `Cut ${time} off Maya’s trip`;
  }
}

function Summary({ actual }: { actual: Outcome }) {
  const outside = capacity - actual.inside;
  const reserve = budget - actual.spent;
  return (
    <dl className={reportStyles.stats}>
      <div>
        <dt><Users aria-hidden="true" />Fans inside</dt>
        <dd>{actual.inside.toLocaleString("en-US")}</dd>
        <dd>{outside ? `${outside} outside` : "Full house"}</dd>
      </div>
      <div>
        <dt><Clock3 aria-hidden="true" />Showtime</dt>
        <dd>{concertTime(actual.opening)}</dd>
        <dd>{actual.delay ? `${actual.delay} min late` : "On time"}</dd>
      </div>
      <div>
        <dt><Wallet aria-hidden="true" />Spent</dt>
        <dd>{dollars(actual.spent)}</dd>
        <dd data-over={reserve < 0}>{reserve === 0 ? "On budget" : `${dollars(Math.abs(reserve))} ${reserve > 0 ? "left" : "over"}`}</dd>
      </div>
    </dl>
  );
}

function Comparison({ review }: { review: Review }) {
  const { metric, yours, replay } = review.comparison;
  const format = (n: number) => metric === "spent" ? dollars(n) : metric === "inside" ? String(n) : `${n} min`;
  return (
    <figure className={reportStyles.chart}>
      <figcaption>{measures[metric]}</figcaption>
      {[yours, replay].map((amount, i) => (
        <div key={i} data-best={i === 0 ? review.keep : !review.keep}>
          <span>{i === 0 ? review.selected : review.other}{i === 0 && <small> (you)</small>}</span>
          <span aria-hidden="true" className={reportStyles.track}>
            <i style={{ width: `${amount / Math.max(1, yours, replay) * 100}%` }} />
          </span>
          <strong>{format(amount)}</strong>
        </div>
      ))}
    </figure>
  );
}

function Replay({ actual, review }: { actual: Outcome; review: Review }) {
  const next = review.alternative;
  if (!next) return null;
  const extra = next.spent - actual.spent;
  const fans = actual.inside - next.inside;
  const changes = [];
  if (!review.keep && extra > 0) changes.push(`${dollars(extra)} more`);
  if (!review.keep && fans > 0) changes.push(`${fans} fewer fans inside`);
  if (!review.keep && next.delay > actual.delay) changes.push(`${next.delay - actual.delay} min longer to wait`);
  if (!review.keep && actual.margin >= 0 && next.margin < 0) changes.push("Maya misses the opening");
  return (
    <>
      {changes.length > 0 && <p className={reportStyles.tradeoff}>Trade-off · {changes.join(" · ")}</p>}
      <details className={reportStyles.replay} onToggle={event => {
        if (event.currentTarget.open) event.currentTarget.scrollIntoView({ block: "nearest", behavior: "instant" });
      }}>
        <summary>Compare the full replay <ChevronDown size={16} aria-hidden="true" /></summary>
        <table>
          <caption>We changed only your choice of “{review.selected}” to “{review.other}”.</caption>
          <thead><tr><td /><th scope="col">Your night</th><th scope="col">Replay</th></tr></thead>
          <tbody>
            <tr><th scope="row">Maya inside</th><td>{concertTime(actual.arrival)}</td><td>{concertTime(next.arrival)}</td></tr>
            <tr><th scope="row">First note</th><td>{concertTime(actual.opening)}</td><td>{concertTime(next.opening)}</td></tr>
            <tr><th scope="row">Fans inside</th><td>{actual.inside.toLocaleString("en-US")}</td><td>{next.inside.toLocaleString("en-US")}</td></tr>
            <tr><th scope="row">Spent</th><td>{dollars(actual.spent)}</td><td>{dollars(next.spent)}</td></tr>
          </tbody>
        </table>
        <p className="mt-2 text-muted">
          We check the $1,000 limit first, then Maya’s entry, attendance and how long the band waits.
        </p>
      </details>
    </>
  );
}

function consultationCopy({ spent, delay }: Outcome) {
  if (spent > budget) return {
    title: "Is rework driving up your product costs?",
    detail: "Review your roadmap with Elevro’s architects and spot costly design decisions before the next build.",
  };
  if (delay > 0) return {
    title: "What’s holding up your next release?",
    detail: "Elevro’s engineers can pinpoint integration delays and help you automate the tests that slow down each release.",
  };
  return {
    title: "Will your product hold up on launch day?",
    detail: "Explore how Elevro tests your apps, devices and cloud services together under peak demand.",
  };
}

type ResultsProps = { report: FirstNoteReport; attemptId: string; inDialog: boolean };

export default function FirstNoteResults({ report, attemptId, inDialog }: ResultsProps) {
  const Heading = inDialog ? "h4" : "h3";
  const { actual, reviews, highlight } = report;
  const [index, setIndex] = useState(highlight);
  const selected = reviews[index];
  const consultation = consultationCopy(actual);
  return (
    <div className={reportStyles.report}>
      <Summary actual={actual} />
      <div className={reportStyles.review}>
        <div>
          <Heading className={reportStyles.heading}>Your decisions</Heading>
          <ol className={reportStyles.choices}>
            {reviews.map(({ keep, selected }, i) => (
              <li key={decisions[i]}>
                <button type="button" onClick={() => setIndex(i)} aria-pressed={index === i} data-keep={keep}>
                  <span>{i + 1}</span>{" "}
                  <span className={reportStyles.topic}>{decisions[i]}</span>
                  <span className="sr-only">, {selected}. {keep ? "Keep" : "Review"}</span>
                  {keep ? <Check aria-hidden="true" /> : <Lightbulb aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={`${reportStyles.detail} ${styles.question}`} key={index}>
            <p className={reportStyles.focus} data-keep={selected.keep}>
              {selected.keep ? <CircleCheck aria-hidden="true" /> : <Lightbulb aria-hidden="true" />}
              <span>{decisions[index]} · </span>
              {selected.keep ? "What worked" : index === highlight ? "Top improvement" : "Try this"}
            </p>
            <Heading className={reportStyles.takeaway}>{takeaway(selected)}</Heading>
            <p className={reportStyles.lesson}>{selected.lesson}</p>
            <Comparison review={selected} />
            <Replay actual={actual} review={selected} />
          </div>
        </div>
      </div>
      <div className={reportStyles.consultation}>
        <div>
          <Heading>{consultation.title}</Heading>
          <p>{consultation.detail}</p>
        </div>
        <Link href="/contact-us" prefetch={false} className={styles.action}
          onClick={() => startConsultation(attemptId)}>
          Book a free consultation <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <FirstNoteShare actual={actual} inDialog={inDialog} />
    </div>
  );
}
