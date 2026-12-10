import Link from "next/link";
import DescriptionIndex from "./DescriptionIndex";
import { ArrowRight } from "lucide-react";
import { caseStudyDetails } from "@/lib/case-studies";

export default function RelatedCaseStudies({ serviceSlug, industrySlug }: { serviceSlug?: string; industrySlug?: string }) {
  const studies = caseStudyDetails.filter((study) =>
    (serviceSlug && study.serviceSlugs.includes(serviceSlug)) ||
    (industrySlug && study.industrySlugs.includes(industrySlug))
  );
  if (!studies.length) return null;
  return (
    <section className="soft-section px-4 py-12 md:px-8 md:py-16" aria-labelledby="related-case-studies">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Engineering Portfolio</p>
        <h2 id="related-case-studies" className="mt-4 text-3xl font-medium text-primary md:text-4xl">Related Engineering Case Studies</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {studies.map((study) => (
            <Link key={study.slug} href={`/resources/case-studies/${study.slug}`} className="clean-card surface-panel flex min-w-0 flex-col rounded-2xl border border-primary/10 p-5 transition hover:border-secondary/40">
              <p className="text-xs uppercase tracking-wide text-secondary">{study.category}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-primary">{study.title}</h3>

              <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-secondary">Read Case Study <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
        <DescriptionIndex items={studies.map(({title,excerpt}) => ({title,text:excerpt}))} label="Case study summaries" />
        <Link href="/resources/case-studies" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary">Explore all engineering case studies <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
