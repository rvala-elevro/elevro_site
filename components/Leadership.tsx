import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { leaders } from "@/lib/leadership";

export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-28 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Our leadership</p>
            <h2 id="leadership-heading" className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Accountability for quality and delivery
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed">
            With <strong className="font-semibold text-primary">35+ years of combined engineering experience</strong>,
            Rahul and Santosh help you assess how design choices affect reliability, cost and time to market.
          </p>
        </header>

        <div className="mt-7 grid divide-y divide-primary/15 rounded-3xl bg-surface px-4 min-[375px]:px-6 sm:px-8 md:grid-cols-2 md:divide-x md:divide-y-0 md:px-0 md:py-8">
          {leaders.map(({ id, name, role, experience, linkedin, focus, bio, background }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="@container min-w-0 scroll-mt-28 py-6 md:px-6 md:py-0 lg:px-8 xl:px-10"
            >
              <div className="flex flex-col gap-1 @min-[25rem]:flex-row @min-[25rem]:items-center @min-[25rem]:justify-between">
                <p className="text-sm font-semibold text-secondary">{role}</p>
                <p className="text-sm text-muted"><strong className="font-semibold text-primary">{experience}</strong> in engineering</p>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <h3
                  id={`${id}-heading`}
                  className="text-2xl font-semibold tracking-tight text-primary @min-[18.5rem]:text-3xl @min-[24rem]:text-4xl"
                >
                  {name}
                </h3>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} on LinkedIn`}
                  className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white"
                >
                  <Image src="/brands/linkedin.svg" alt="" width={22} height={22} unoptimized />
                </a>
              </div>
              <p className="mt-3 text-lg font-semibold leading-snug text-primary">{focus}</p>
              <p className="mt-2 text-base leading-relaxed">{bio}</p>
              <p className="mt-3 text-base leading-relaxed text-muted">{background}</p>
            </article>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-7">
          <Link href="/resources/case-studies" className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
            Explore case studies <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact-us" className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
            Discuss your product roadmap <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
