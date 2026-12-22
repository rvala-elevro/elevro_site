"use client";

import { ArrowRight, LockKeyhole } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { track } from "@vercel/analytics";
import { registrationConsent, type Night, type Pick } from "@/lib/first-note";
import type { FirstNoteReport } from "@/lib/first-note-report";
import styles from "./FirstNoteQuiz.module.css";

type Props = {
  night: Night;
  picks: Pick[];
  canSave: boolean;
  unlock: (report: FirstNoteReport) => void;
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
    pending.current = true;
    setStatus("saving");
    try {
      attempt.current ??= crypto.randomUUID();
      const response = await fetch("/api/first-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId: attempt.current, name: data.get("name"), email: data.get("email"),
          website: data.get("website"), consent: data.has("consent"), night, picks,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (response.status === 409) attempt.current = null;
      if (!response.ok) throw new Error();
      const { ok, report } = await response.json();
      if (!ok || !report) throw new Error();
      form.reset();
      unlock(report);
    } catch {
      setStatus("error");
      pending.current = false;
      return;
    }
    track("First Note submitted");
  }

  return (
    <>
      <p className="mt-2 text-sm leading-relaxed">
        See who got in, where your budget went and how one different call could change the night.
      </p>
      <div className={styles.locked}>
        <LockKeyhole size={20} aria-hidden="true" />
        <span>6 decision reviews <span aria-hidden="true">·</span> Interactive replay</span>
      </div>
      {canSave ? (
        <form method="post" onSubmit={save} className={styles.submit}>
          <fieldset disabled={status === "saving"}>
            <legend className="font-semibold text-primary">Register for free to view your report</legend>
            <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label>Name<input required name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" /></label>
              <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254} pattern=".+@.+\..+" /></label>
            </div>
            <label className="mt-3 flex min-h-11 cursor-pointer items-start gap-2">
              <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-secondary" />
              {registrationConsent}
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
