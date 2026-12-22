// app/industries/[slug]/page.tsx

import { notFound } from "next/navigation";
import ContentDetails from "@/components/ContentDetails";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { ArrowRight, Blocks, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/SectionNavigation";
import { PageCTA, PageHero } from "@/components/PageBlocks";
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

  const scope = [
    { title: "Products & systems", icon: industry.icon, items: industry.whereElevroHelps.slice(0, 3) },
    { title: "Development & integration", icon: Blocks, items: industry.engineering, href: industry.serviceHref, link: "Explore engineering services" },
    { title: "Quality engineering & validation", icon: ShieldCheck, items: industry.validation.slice(0, 3), href: serviceLinks.quality.href, link: "Explore quality engineering" },
  ];
  const seo = seoPages.industries[slug as keyof typeof seoPages.industries];
  return (
    <main>
      <PageHero
        eyebrow="Industry"
        title={seo?.h1 ?? industry.title}
        text={industry.value}
      />

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="industry-capabilities">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="industry-capabilities" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">What we deliver</h2>
            <SectionLink href="/services" sectionId="lifecycle" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              See the product lifecycle <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </SectionLink>
          </div>
          <ul role="list" className="grid min-w-0 gap-3 lg:grid-cols-3">
            {scope.map(({ title, icon: Icon, items, href, link }) => (
              <li key={title} className="min-w-0 rounded-2xl border border-primary/10 bg-surface p-4 sm:p-5">
                <span className="grid size-11 place-items-center rounded-xl border border-primary/10 bg-white text-secondary">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-semibold text-primary">{title}</h3>
                <ul role="list" className="mt-2 space-y-1.5 text-sm leading-snug text-body">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {href && (
                  <Link href={href} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
                    {link} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <ContentDetails label="Industry scope and relevant experience">
            <p className="max-w-3xl">{industry.intro}</p>
            <dl className="description-index">
              <div><dt>Additional products &amp; systems</dt><dd>{industry.whereElevroHelps.slice(3).join(" · ")}</dd></div>
              <div><dt>Additional testing &amp; validation</dt><dd>{industry.validation.slice(3).join(" · ")}</dd></div>
              <div><dt>Relevant engineering experience</dt><dd>{industry.relevantExperience}</dd></div>
            </dl>
          </ContentDetails>
        </div>
      </section>

      {industry.productExamples && (
        <section aria-label="Product engineering examples" className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:gap-12">
            {industry.productExamples.map(({ title, image, alt, text }) => (
              <article key={title}>
                <Image
                  src={image}
                  alt={alt}
                  width={1440}
                  height={480}
                  sizes="(min-width: 1344px) 616px, (min-width: 768px) 46vw, 100vw"
                  className="aspect-[2.35/1] w-full rounded-2xl object-cover lg:aspect-[3/1]"
                />
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-primary sm:text-2xl">{title}</h2>
                <p className="mt-2 max-w-[62ch] text-body">{text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <RelatedCaseStudies industrySlug={slug} />
      <PageCTA />
    </main>
  );
}
