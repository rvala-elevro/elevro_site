import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { studiesPath, type caseStudyDetails } from "@/lib/case-studies";
import ContactForm from "./ContactForm";
import { SectionLink } from "./SectionNavigation";

export const section = "px-4 py-9 sm:px-6 lg:px-8 lg:py-12";
export const container = "mx-auto max-w-7xl";
export const split = "grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14";
export const heading = "text-2xl font-semibold tracking-tight text-primary sm:text-3xl";
export const subheading = "text-lg font-semibold leading-snug tracking-tight text-primary";
export const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";
export const label = "text-xs font-semibold text-secondary";
export const locations = "Austin, TX · Ahmedabad, India";

export function ConnectedServiceHero({ title, accent = "for Connected Products", description, contactLabel, processLabel, roadmapId, image, alt, children }: {
  children?: ReactNode;
  title: string;
  accent?: string;
  description: string;
  contactLabel: string;
  processLabel: string;
  roadmapId: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="hero-soft-bg border-b border-primary/10 px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-32">
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10`}>
        <div>
          <SectionLink href="/services" sectionId="core-services" className={`${textLink} text-xs`}>
            <ArrowLeft size={16} aria-hidden="true" /> All engineering services
          </SectionLink>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.045em] text-primary">
            {title} <span className="soft-gradient-text">{accent}</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-body sm:text-lg">{description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/contact-us" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-on-brand hover:bg-primary max-[360px]:px-4 max-[360px]:text-xs">
              {contactLabel} <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Link>
            <SectionLink sectionId={roadmapId} className={textLink}>
              {processLabel} <ArrowDown size={17} aria-hidden="true" />
            </SectionLink>
          </div>
          {children}
          <p className="mt-5 flex items-center gap-2 text-xs text-muted">
            <MapPin size={16} className="shrink-0 text-secondary" aria-hidden="true" /> {locations}
          </p>
        </div>
        <Image src={image} alt={alt}
          width={600} height={416} unoptimized loading="eager" className="mx-auto h-auto w-full max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}

export function ServiceFaq({ id, title, items }: {
  id: string;
  title: string;
  items: readonly { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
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
              <p className="pb-4 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilityText({ text }: { text: string | { text: string; href?: string }[] }) {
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

export function ServiceTable({ id, title, headers, rows, note }: {
  id: string;
  title: string;
  headers: [string, string, string];
  rows: readonly (readonly [string, string, string])[];
  note?: string;
}) {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={`${heading} scroll-mt-28`} tabIndex={-1} id={id}>{title}</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-primary/15">
          <table aria-labelledby={id} className="w-full table-fixed text-left max-md:block">
            <thead className="bg-surface text-primary max-md:sr-only">
              <tr>
                {headers.map(header => (
                  <th key={header} scope="col" className="px-5 py-3 font-semibold first:w-1/4">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {rows.map(([name, ...cells]) => (
                <tr key={name} className="border-primary/10 align-top max-md:block max-md:p-4 max-md:even:bg-surface md:border-t">
                  <th scope="row" className="font-semibold text-primary max-md:block md:px-5 md:py-3">{name}</th>
                  {cells.map((cell, i) => (
                    <td key={headers[i + 1]} className="max-md:mt-2 max-md:block md:px-5 md:py-3">
                      <span aria-hidden="true" className={`${label} mr-2 md:hidden`}>{headers[i + 1]}</span>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="mt-4 max-w-4xl text-muted">{note}</p>}
      </div>
    </section>
  );
}

export function ServiceCaseStudies({ title, studies }: {
  title: string;
  studies: typeof caseStudyDetails;
}) {
  const compact = studies.length === 4;
  const single = studies.length === 1;
  return (
    <section className={section} aria-labelledby="related-case-studies">
      <div className={container}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
          <h2 className={`${heading} scroll-mt-28`} tabIndex={-1} id="related-case-studies">{title}</h2>
          <Link href={studiesPath} className={textLink}>All case studies <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className={`grid gap-7 ${single ? "" : "md:grid-cols-2"} ${compact ? "xl:grid-cols-4" : ""}`}>
          {studies.map(({ slug, heroImage, photoAlt, title, excerpt, tools }) => (
            <article key={slug} className={`group relative flex flex-col ${single ? "md:grid md:grid-cols-2 md:items-center md:gap-x-8" : ""}`}>
              <Image src={heroImage} width={960} height={480} alt={photoAlt} loading="lazy"
                sizes={compact
                  ? "(min-width: 1280px) 300px, (min-width: 768px) 48vw, 100vw"
                  : "(min-width: 1344px) 626px, (min-width: 768px) 48vw, 100vw"}
                className="aspect-[2/1] w-full rounded-2xl object-cover" />
              <div className={single ? "mt-4 md:mt-0" : "mt-4 flex flex-1 flex-col"}>
                <h3 className={`${subheading} flex justify-between gap-3 group-hover:text-secondary`}>
                  <Link href={`${studiesPath}/${slug}`} prefetch={false}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-0 focus-visible:after:outline-2 focus-visible:after:outline-secondary">
                    {title}
                  </Link>
                  <ArrowUpRight size={21} className="mt-1 shrink-0" aria-hidden="true" />
                </h3>
                <p className="mb-4 mt-2">{excerpt}</p>
                <p className={`${label} mt-auto`}>{tools.slice(0, 3).join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceContact({ id, title, description, subject }: {
  id: string;
  title: string;
  description: string;
  subject: string;
}) {
  return (
    <section className={section} aria-labelledby={id}>
      <div className={`${container} grid items-center gap-6 rounded-2xl bg-primary p-4 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10`}>
        <div className="px-1 py-3 text-on-brand">
          <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-lg text-soft">{description}</p>
          <p className="mt-5 flex items-center gap-2 text-xs"><MapPin size={16} aria-hidden="true" /> {locations}</p>
          <Link href="/contact-us" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline focus-visible:outline-white">
            Contact us <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="min-w-0 [@media(scripting:none)]:hidden">
          <ContactForm presetSubject={subject} />
        </div>
      </div>
    </section>
  );
}
