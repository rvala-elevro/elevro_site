// app/industries/[slug]/page.tsx

import { notFound } from "next/navigation";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import ContentDetails from "@/components/ContentDetails";
import { CheckCircle2, Layers3 } from "lucide-react";
import { PageCTA, PageHero, SectionTitle } from "@/components/PageBlocks";
import Card from "@/components/Card";
import { industries } from "@/lib/elevro-data";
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

      <section className="soft-section px-4 py-12 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Industry Context"
            title="Where Elevro helps."
            text={industry.intro}
          />

          <div className="mt-10 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:items-start">
            <div className="clean-card min-w-0 rounded-2xl border border-primary/10 bg-white p-5 lg:sticky lg:top-28">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/10 text-secondary">
                <Icon className="h-7 w-7" />
              </span>

              <h2 className="mt-4 text-xl font-semibold">Where Elevro Helps</h2>

              <div className="mt-6 grid gap-3">
                {industry.whereElevroHelps.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-primary/8 bg-surface px-3 py-2.5 text-sm text-body"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid min-w-0 content-start gap-3 sm:grid-cols-2">
              {industry.capabilities.map((item, index) => (
                <Card index={index} key={item}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary" aria-hidden="true">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <h3 className="min-w-0 text-base font-semibold leading-snug text-primary">{item}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="soft-section-alt px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="Relevant Experience"
              title="Portfolio reflection."
              text="A compact view of Elevro’s related experience in this industry."
            />
          </div>

          <div className="clean-card surface-panel rounded-2xl border border-primary/10 p-5 md:p-7">
            <Layers3 className="h-9 w-9 text-secondary" />

            <h3 className="mt-8 text-3xl font-medium tracking-[-0.03em] text-primary">
              Experience Summary
            </h3>

            <ContentDetails label="Read the experience summary"><p>{industry.relevantExperience}</p></ContentDetails>
          </div>
        </div>
      </section>

      <section className="soft-section px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Recommended Structure"
            title="How Elevro approaches this industry."
            text="Each engagement is structured around the industry risk, workflow complexity, automation needs, and product release goals."
          />

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              "Understand product risk",
              "Map critical workflows",
              "Build automation coverage",
              "Report release confidence",
            ].map((item) => (
              <div
                key={item}
                className="clean-card rounded-xl border border-primary/10 bg-white p-4"
              >
                <CheckCircle2 className="mb-3 h-6 w-6 text-secondary" />
                <p className="text-lg font-medium text-primary">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedCaseStudies industrySlug={slug} />
      <PageCTA />
    </main>
  );
}
