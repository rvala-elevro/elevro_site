import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudyDetails } from "@/lib/case-studies";

export default function RelatedCaseStudies({ serviceSlug, industrySlug }: { serviceSlug?: string; industrySlug?: string }) {
  const studies = caseStudyDetails.filter((study) =>
    (serviceSlug && study.serviceSlugs.includes(serviceSlug)) ||
    (industrySlug && study.industrySlugs.includes(industrySlug))
  );
  if (!studies.length) return null;
  return (
    <section className="soft-section px-4 py-16 md:px-8 md:py-24" aria-labelledby="related-case-studies">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Engineering Portfolio</p>
        <h2 id="related-case-studies" className="mt-4 text-3xl font-medium text-primary md:text-4xl">Related Engineering Case Studies</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {studies.map((study) => (
            <Link key={study.slug} href={`/resources/case-studies/${study.slug}`} className="surface-panel rounded-3xl border border-primary/10 p-6 transition hover:border-secondary/40">
              <p className="text-xs uppercase tracking-wide text-secondary">{study.category}</p>
              <h3 className="mt-4 text-xl font-medium text-primary">{study.title}</h3>
              <p className="mt-3 text-sm leading-7 text-body">{study.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-secondary">Read Case Study <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
        <Link href="/resources/case-studies" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary">Explore all engineering case studies <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
