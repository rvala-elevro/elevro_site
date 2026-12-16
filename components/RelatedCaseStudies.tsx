import Link from "next/link";
import DescriptionIndex from "./DescriptionIndex";
import { ArrowRight, FolderOpen } from "lucide-react";
import { caseStudyDetails } from "@/lib/case-studies";
import type { ServiceSlug } from "@/lib/service-catalog";

export default function RelatedCaseStudies({ serviceSlug, industrySlug }: { serviceSlug?: ServiceSlug; industrySlug?: string }) {
  const studies = caseStudyDetails.filter((study) =>
    (serviceSlug && study.serviceSlugs.includes(serviceSlug)) ||
    (industrySlug && study.industrySlugs.includes(industrySlug))
  );
  if (!studies.length) return null;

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
