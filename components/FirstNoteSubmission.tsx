"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { quizCampaign, quizEvent } from "@/lib/quiz-analytics";
import { marketingConsent, registrationConsent, type Night, type Pick } from "@/lib/first-note";
import type { FirstNoteReport } from "@/lib/first-note-report";
import styles from "./FirstNoteQuiz.module.css";

type Props = {
  night: Night;
  picks: Pick[];
  canSave: boolean;
  unlock: (report: FirstNoteReport, attemptId: string) => void;
};

export default function FirstNoteSubmission({ night, picks, canSave, unlock }: Props) {
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const pending = useRef(false);
  const attempt = useRef<string | null>(null);

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const campaign = quizCampaign();
    pending.current = true;
    setStatus("saving");
    try {
      const attemptId = attempt.current ??= crypto.randomUUID();
      const response = await fetch("/api/first-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId, name: data.get("name"), email: data.get("email"),
          designation: data.get("designation"), company: data.get("company"),
          marketingOptIn: data.has("marketingOptIn"), campaign,
          website: data.get("website"), consent: data.has("consent"), night, picks,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (response.status === 409) attempt.current = null;
      if (!response.ok) throw new Error();
      const { ok, report } = await response.json();
      if (!ok || !report) throw new Error();
      form.reset();
      unlock(report, attemptId);
    } catch {
      setStatus("error");
      pending.current = false;
      return;
    }
    quizEvent("quiz_registration", {}, campaign);
  }

  return (
    <>
      {canSave ? (
        <form method="post" onSubmit={save} className={styles.submit}>
          <fieldset disabled={status === "saving"}>
            <legend className={styles.prompt}>Register free to see your results and try a different decision.</legend>
            <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label>Name<input required name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" /></label>
              <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254} pattern=".+@.+\..+" /></label>
            </div>
            <details className={styles.professional}>
              <summary>Add job title and company (optional)</summary>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label>Job title<input name="designation" autoComplete="organization-title" maxLength={100} /></label>
                <label>Company<input name="company" autoComplete="organization" maxLength={150} /></label>
              </div>
            </details>
            <label className={styles.consent}>
              <input type="checkbox" name="consent" required className="mt-0.5 size-[18px] shrink-0 accent-secondary" />
              {registrationConsent}
            </label>
            <label className={styles.consent}>
              <input type="checkbox" name="marketingOptIn" className="mt-0.5 size-[18px] shrink-0 accent-secondary" />
              {marketingConsent} (Optional)
            </label>
            <button type="submit" className={styles.action}>
              {status === "saving" ? "Registering…" : status === "error" ? "Try again" : "Unlock my report"}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </fieldset>
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm text-secondary">
              We couldn’t confirm your registration. Your decisions are still here. Please try again.
            </p>
          )}
        </form>
      ) : (
        <p role="status" className="mt-4 text-sm text-secondary">
          Registration is temporarily unavailable. You can play another night while reports are offline.
        </p>
      )}
    </>
  );
}
