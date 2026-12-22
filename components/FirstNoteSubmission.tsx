"use client";

import { CheckCircle2, LockKeyhole } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { track } from "@vercel/analytics";
import type { Night, Pick } from "@/lib/first-note";
import styles from "./FirstNoteQuiz.module.css";

type Props = { night: Night; picks: Pick[]; canSave: boolean };

export default function FirstNoteSubmission({ night, picks, canSave }: Props) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const pending = useRef(false);

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave || pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    pending.current = true;
    setStatus("saving");
    try {
      const response = await fetch("/api/first-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"), email: data.get("email"), website: data.get("website"),
          consent: data.has("consent"), night, picks,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      form.reset();
      setStatus("saved");
    } catch {
      setStatus("error");
      pending.current = false;
      return;
    }
    track("First Note submitted");
  }

  if (status === "saved") return (
    <p role="status" className="mt-5 flex items-center gap-2 font-semibold text-secondary">
      <CheckCircle2 size={19} aria-hidden="true" /> Elevro received your six decisions.
    </p>
  );

  return (
    <form method="post" onSubmit={save} className={styles.submit}>
      <fieldset disabled={!canSave || status === "saving"}>
        <legend className="flex items-center gap-2 font-semibold text-primary">
          <LockKeyhole size={16} aria-hidden="true" /> Submit your result
        </legend>
        {!canSave && <p className="mt-1 text-xs text-muted">Submissions are currently off. You can still review your decisions and play again.</p>}
        <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label>Name<input required name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" /></label>
          <label>Email<input required type="email" name="email" autoComplete="email" maxLength={254} pattern=".+@.+\..+" /></label>
        </div>
        <label className="mt-3 flex min-h-11 cursor-pointer items-start gap-2">
          <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-secondary" />
          Save my name, email and quiz answers with Elevro for review.
        </label>
        <button type="submit" className={styles.action}>
          {status === "saving" ? "Submitting…" : status === "error" ? "Try again" : "Submit my answers"}
        </button>
      </fieldset>
      {status === "error" && (
        <p role="alert" className="mt-2 text-xs text-secondary">We couldn’t confirm your submission. Your result is still here. Please try again.</p>
      )}
    </form>
  );
}
