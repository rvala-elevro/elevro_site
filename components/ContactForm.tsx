// components/ContactForm.tsx

"use client";

import { useId, useState } from "react";
import { finishConsultation, pendingConsultation } from "@/lib/quiz-analytics";
import { motion } from "motion/react";
import { ArrowRight, Loader2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  website: string;
  subject: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  website: "",
  subject: "",
};

export default function ContactForm({ presetSubject }: { presetSubject?: string }) {
  const messageId = useId();
  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  type FieldEvent =
    | React.ChangeEvent<HTMLInputElement>
    | React.ChangeEvent<HTMLTextAreaElement>
    | React.ChangeEvent<HTMLSelectElement>
    | { target: { name: keyof FormState; value: string } };

  function updateField(event: FieldEvent) {
    const { name, value } = event.target;
    const fieldName = name as keyof FormState;

    setForm((current) => ({
      ...current,
      [fieldName]: value,
    }));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setStatus(null);

    try {
      const referral = !presetSubject && !form.website ? pendingConsultation() : undefined;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, subject: presetSubject || form.subject, quizAttemptId: referral?.attemptId }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      if (referral) finishConsultation(referral.campaign);
      setStatus({
        type: "success",
        message: "Thank you. Your message has been sent successfully.",
      });

      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.form
      method="post"
      onSubmit={handleSubmit}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="clean-card surface-panel min-w-0 rounded-2xl border flex flex-col gap-4 border-primary/10 p-5 md:p-7"
    >
      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={updateField}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <Field
        label="Name"
        name="name"
        value={form.name}
        onChange={updateField}
        placeholder="Your name"
        required
      />

      <Field
        label="Email"
        name="email"
        value={form.email}
        onChange={updateField}
        placeholder="you@company.com"
        type="email"
        required
      />

      {!presetSubject && (
        <>
          <Field
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={updateField}
            placeholder="+91..."
          />

          <Field
            label="Company"
            name="company"
            value={form.company}
            onChange={updateField}
            placeholder="Company name"
          />
          <Field
            label="Subject"
            name="subject"
            value={form.subject}
            onChange={updateField}
            placeholder="What is your inquiry about?"
          />
        </>
      )}

      <div>
        <label htmlFor={messageId} className="mb-2 block text-sm font-medium text-body">
          Message
        </label>

        <textarea
          id={messageId}
          name="message"
          value={form.message}
          onChange={updateField}
          rows={presetSubject ? 3 : 6}
          minLength={10}
          placeholder={presetSubject
            ? "What are you building, and which decision do you need help with?"
            : "Tell us what you want to build, your current stage and where you need engineering support."}
          required
          className="w-full resize-none rounded-xl border border-primary/15 bg-white px-3 py-3 text-body outline-none transition placeholder:text-muted focus:border-secondary"
        />
      </div>

      {status ? (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-green-400/30 bg-green-400/10 text-green-800"
              : "border-red-400/30 bg-red-400/10 text-red-800"
          }`}
        >
          {status.message}
        </div>
      ) : null}

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={!loading ? { scale: 1.02 } : undefined}
        whileTap={!loading ? { scale: 0.98 } : undefined}
        className={`${presetSubject ? "" : "mt-6"} inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3 text-sm font-semibold text-on-brand shadow-soft`}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </motion.button>
    </motion.form>
  );
}

const autofill: Partial<Record<keyof FormState, string>> = {
  name: "name",
  email: "email",
  company: "organization",
  phone: "tel",
};

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  const inputId = useId();
  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-body">
        {label}
      </label>

      <input
        id={inputId}
        name={name}
        autoComplete={autofill[name]}
        minLength={name === "name" ? 2 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        required={required}
        className="w-full rounded-xl border border-primary/15 bg-white px-3 py-3 text-body outline-none transition placeholder:text-muted focus:border-secondary"
      />
    </div>
  );
}
