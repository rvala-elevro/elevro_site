import Image from "next/image";
import Link from "next/link";
import DescriptionIndex from "./DescriptionIndex";
import { ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import { caseStudyDetails, studiesPath, type CaseStudyDetail } from "@/lib/case-studies";
import type { ServiceSlug } from "@/lib/service-catalog";

type StudySummaries = Readonly<Record<string, string>>;

function IndustryStudies({ studies, summaries }: { studies: CaseStudyDetail[]; summaries?: StudySummaries }) {
  const single = studies.length === 1;
  return (
    <section className="bg-surface px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14" aria-labelledby="related-case-studies">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <h2 id="related-case-studies" className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {single ? "Related case study" : "Related case studies"}
          </h2>
          <Link href={studiesPath} prefetch={false} className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
            All case studies <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul role="list" className={`grid gap-x-12 ${single ? "" : "lg:grid-cols-2"}`}>
          {studies.map(({ slug, title, heroImage, heroImageAlt, excerpt, summary }) => (
            <li key={slug} className={single ? "" : "border-t border-primary/10"}>
              <Link href={`${studiesPath}/${slug}`} prefetch={false}
                className={`group grid h-full items-center gap-4 sm:gap-6 ${single
                  ? "sm:grid-cols-[36%_1fr] lg:gap-12"
                  : "grid-cols-[4.5rem_1fr] py-5 sm:grid-cols-[8rem_1fr]"}`}>
                <Image src={heroImage} alt={heroImageAlt} width={960} height={480}
                  sizes={single ? "(min-width: 1344px) 461px, (min-width: 640px) 36vw, 100vw" : "(min-width: 640px) 128px, 72px"}
                  className={`w-full rounded-xl object-cover ${single ? "aspect-[2/1]" : "aspect-square sm:aspect-[4/3]"}`} />
                <div>
                  <h3 className={`flex items-baseline gap-2 text-balance font-semibold leading-snug tracking-tight text-primary group-hover:text-secondary ${single ? "text-2xl sm:text-3xl" : "text-lg"}`}>
                    {title} <ArrowUpRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 leading-snug text-body">{summaries?.[slug] ?? (single ? excerpt : summary)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function RelatedCaseStudies({ serviceSlug, industrySlug, summaries }: {
  serviceSlug?: ServiceSlug;
  industrySlug?: string;
  summaries?: StudySummaries;
}) {
  const studies = caseStudyDetails.filter((study) =>
    (serviceSlug && study.serviceSlugs.includes(serviceSlug)) ||
    (industrySlug && study.industrySlugs.includes(industrySlug))
  );
  if (!studies.length) return null;
  if (industrySlug) return <IndustryStudies studies={studies} summaries={summaries} />;

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="related-case-studies">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="related-case-studies" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Related case studies
          </h2>
          <Link href="/resources/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
            All case studies <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <ul role="list" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {studies.map(({ slug, title, category }) => (
            <li key={slug} className="min-w-0">
              <Link href={`/resources/case-studies/${slug}`} prefetch={false} className="flex h-full min-w-0 items-center gap-3 rounded-xl border border-primary/10 p-3.5 hover:border-secondary/40 hover:bg-surface">
                <FolderOpen className="size-5 shrink-0 text-secondary" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-secondary">{category}</span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-primary">{title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <DescriptionIndex items={studies.map(({ title, excerpt }) => ({ title, text: excerpt }))} label="Case study summaries" />
      </div>
    </section>
  );
}
