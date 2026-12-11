import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { PageCTA, PageHero } from "@/components/PageBlocks";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { seoPages, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(serviceLinks).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = Object.values(serviceLinks).find((item) => item.slug === slug);
  if (!service) notFound();

  const { metaTitle: title, metaDescription: description } = seoPages.services[service.slug];

  return {
    title,
    description,
    alternates: { canonical: service.href },
    openGraph: {
      title,
      description,
      type: "website",
      url: new URL(service.href, siteConfig.url).href,
      siteName: siteConfig.name,
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

function CapabilityText({ text }: { text: string | { text: string; href?: string }[] }) {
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

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = Object.values(serviceLinks).find((item) => item.slug === slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  const seo = seoPages.services[service.slug];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label,
    serviceType: service.label,
    description: detail.hero,
    url: new URL(service.href, siteConfig.url).href,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <PageHero eyebrow="Product Engineering Services" title={seo.h1} text={detail.hero} />

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12" aria-labelledby="capabilities-heading">
        <div className="mx-auto max-w-7xl">
          <Link href="/services#core-services" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> All engineering services
          </Link>
          <h2 id="capabilities-heading" className="mt-5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">What we deliver</h2>

          <div className="mt-4 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
            <ul role="list" className="grid min-w-0 gap-3 sm:grid-cols-2">
              {detail.capabilities.map(({ id, title, text }) => (
                <li id={id} key={title} className="scroll-mt-24 rounded-xl border border-primary/10 bg-white p-4 sm:p-5">
                  <h3 className="font-semibold leading-snug text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body"><CapabilityText text={text} /></p>
                </li>
              ))}
            </ul>

            <div className="brand-panel rounded-2xl p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-primary">Typical deliverables</h3>
              <ul role="list" className="mt-3 divide-y divide-primary/10">
                {detail.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-2.5 text-sm leading-snug text-body">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact-us" className="mt-3 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-primary">
                Discuss Your Project <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-primary">Engineering outcomes</h2>
            <ul role="list" className="mt-3 grid gap-2 sm:grid-cols-2">
              {detail.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-body">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-secondary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-primary">Tools &amp; practices</h2>
            <ul role="list" className="mt-3 flex flex-wrap gap-2">
              {detail.tools.map((tool) => (
                <li key={tool} className="rounded-lg border border-primary/10 bg-white px-3 py-1.5 text-sm text-body">{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <RelatedCaseStudies serviceSlug={service.slug} />
      <PageCTA />
    </main>
  );
}
