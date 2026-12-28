import Link from "next/link";
import { ChevronDown } from "lucide-react";

// Shared with industry pages so they can render FAQs without loading the enquiry form.
export const section = "px-4 py-9 sm:px-6 lg:px-8 lg:py-12";
export const container = "mx-auto max-w-7xl";
export const split = "grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14";
export const heading = "text-2xl font-semibold tracking-tight text-primary sm:text-3xl";
export const subheading = "text-lg font-semibold leading-snug tracking-tight text-primary";
export const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";

export type InlineText = string | readonly { text: string; href?: string }[];

export function ServiceFaq({ id, title, items }: {
  id: string;
  title: string;
  items: readonly { question: string; answer: InlineText }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: typeof answer === "string" ? answer : answer.map(part => part.text).join(""),
      },
    })),
  };
  return (
    <section className={section} aria-labelledby={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={`${container} ${split}`}>
        <h2 className={`${heading} scroll-mt-28`} tabIndex={-1} id={id}>{title}</h2>
        <div className="divide-y divide-primary/10 border-y border-primary/10">
          {items.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-semibold text-primary [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={18} className="shrink-0 text-secondary group-open:rotate-180 motion-safe:transition-transform" aria-hidden="true" />
              </summary>
              <p className="pb-4 leading-relaxed"><CapabilityText text={answer} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilityText({ text }: { text: InlineText }) {
  if (typeof text === "string") return text;

  return text.map((part, index) =>
    part.href ? (
      <Link key={index} href={part.href} className="font-medium text-secondary underline underline-offset-4 hover:text-primary">
        {part.text}
      </Link>
    ) : (
      <span key={index}>{part.text}</span>
    ),
  );
}
