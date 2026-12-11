// app/industries/[slug]/page.tsx

import { notFound } from "next/navigation";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { PageCTA, PageHero, SectionTitle } from "@/components/PageBlocks";
import { industries } from "@/lib/elevro-data";
import { serviceLinks } from "@/lib/service-catalog";
import { seoPages } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  const seo = seoPages.industries[slug as keyof typeof seoPages.industries];

  return {
    title: seo?.metaTitle ?? `${industry?.title ?? "Industry"} | Elevro`,
    description: seo?.metaDescription ?? industry?.intro,
    alternates: {
      canonical: `/industries/${slug}`,
    },
    openGraph: {
      title: seo?.metaTitle ?? `${industry?.title ?? "Industry"} | Elevro`,
      description: seo?.metaDescription ?? industry?.intro,
      url: `https://www.elevro.com/industries/${slug}`,
      siteName: "Elevro",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.metaTitle ?? `${industry?.title ?? "Industry"} | Elevro`,
      description: seo?.metaDescription ?? industry?.intro,
      images: ["/og-image.png"],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) notFound();

  const Icon = industry.icon;
  const seo = seoPages.industries[slug as keyof typeof seoPages.industries];
  return (
    <main>
      <PageHero
        eyebrow="Industry"
        title={seo?.h1 ?? industry.title}
        text={industry.value}
      />

      <section className="px-4 py-9 sm:px-6 lg:px-8 lg:py-12" aria-labelledby="industry-capabilities">
        <div className="mx-auto max-w-7xl">
          <h2 id="industry-capabilities" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">What we deliver</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">{industry.intro}</p>

          <div className="mt-5 grid min-w-0 gap-3 lg:grid-cols-3">
            <div className="brand-panel min-w-0 rounded-2xl p-5">
              <Icon className="mb-3 size-5 text-secondary" aria-hidden="true" />
              <h3 className="font-semibold text-primary">Products &amp; systems</h3>
              <ul role="list" className="mt-2 space-y-2 text-sm text-body">
                {industry.whereElevroHelps.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="min-w-0 rounded-2xl border border-primary/10 p-5">
              <h3 className="font-semibold text-primary">Development &amp; integration</h3>
              <ul role="list" className="mt-3 space-y-2 text-sm leading-relaxed text-body">
                {industry.engineering.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-secondary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={industry.serviceHref} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
                Explore the service <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="min-w-0 rounded-2xl border border-primary/10 p-5">
              <h3 className="font-semibold text-primary">Quality engineering &amp; validation</h3>
              <ul role="list" className="mt-3 space-y-2 text-sm leading-relaxed text-body">
                {industry.validation.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link href={serviceLinks.quality.href} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
                Quality Engineering &amp; Test Automation <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="soft-section-alt px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <SectionTitle eyebrow="Portfolio" title="Relevant engineering experience" />
          <div>
            <p className="text-sm leading-relaxed text-body">{industry.relevantExperience}</p>
            <Link href="/services#lifecycle" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              See the product engineering lifecycle <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedCaseStudies industrySlug={slug} />
      <PageCTA />
    </main>
  );
}
