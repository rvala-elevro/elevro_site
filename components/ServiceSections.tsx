import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { SectionLink } from "./SectionNavigation";

export const section = "px-4 py-9 sm:px-6 lg:px-8 lg:py-12";
export const container = "mx-auto max-w-7xl";
export const split = "grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14";
export const heading = "text-2xl font-semibold tracking-tight text-primary sm:text-3xl";
export const subheading = "text-lg font-semibold leading-snug tracking-tight text-primary";
export const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";
export const locations = "Austin, TX · Ahmedabad, India";

export function ConnectedServiceHero({ title, description, contactLabel, processLabel, roadmapId, image, alt }: {
  title: string;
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
            {title} <span className="soft-gradient-text">for Connected Products</span>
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
