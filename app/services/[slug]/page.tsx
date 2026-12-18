import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import ProductStrategy from "@/components/ProductStrategy";
import HardwareEngineering from "@/components/HardwareEngineering";
import ContentDetails from "@/components/ContentDetails";
import { SectionLink } from "@/components/SectionNavigation";
import ServiceRoadmap from "@/components/ServiceRoadmap";
import ProductAutomation from "@/components/ProductAutomation";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { PageCTA } from "@/components/PageBlocks";
import { automationSections, serviceLinks, type ServiceSlug } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { seoPages, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

const servicePages: Partial<Record<ServiceSlug, ComponentType>> = {
  [serviceLinks.strategy.slug]: ProductStrategy,
  [serviceLinks.hardware.slug]: HardwareEngineering,
};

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

function TechnicalReference({ detail }: { detail: (typeof serviceDetails)[keyof typeof serviceDetails] }) {
  const linkedAreas = detail.capabilities.filter(({ id }) => id);
  const otherCapabilities = detail.capabilities.filter(({ id }) => !id);

  return (
    <section aria-label="Technical reference" className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {linkedAreas.length > 0 && (
          <>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-primary">Application capabilities</h2>
            <ul role="list" className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
              {linkedAreas.map(({ id, icon: Icon, title, text }) => (
                <li key={id} id={id} tabIndex={-1} className="scroll-mt-28 border-t border-primary/15 py-3">
                  <Icon size={23} className="text-secondary" aria-hidden="true" />
                  <h3 className="mt-2 font-semibold text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body"><CapabilityText text={text} /></p>
                </li>
              ))}
            </ul>
          </>
        )}
        <ContentDetails label="Detailed capabilities and deliverables">
          <p className="max-w-3xl">{detail.hero}</p>
          <dl className="description-index">
            {otherCapabilities.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd><CapabilityText text={text} /></dd></div>
            ))}
            <div><dt>Typical deliverables</dt><dd>{detail.deliverables.join(" · ")}</dd></div>
            <div><dt>Engineering outcomes</dt><dd>{detail.outcomes.join(" · ")}</dd></div>
            <div><dt>Tools &amp; practices</dt><dd>{detail.tools.join(" · ")}</dd></div>
          </dl>
        </ContentDetails>
      </div>
    </section>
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
  const ServicePage = servicePages[service.slug];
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
      {ServicePage ? <ServicePage /> : <ServiceOverview service={service} />}
    </main>
  );
}

function ServiceOverview({ service }: { service: (typeof serviceLinks)[keyof typeof serviceLinks] }) {
  const detail = serviceDetails[service.slug];
  const roadmap = serviceRoadmaps[service.slug];
  const hasPipelineHeading = service.slug === serviceLinks.cloud.slug || service.slug === serviceLinks.delivery.slug;
  const pairedService = service.slug === serviceLinks.embedded.slug ? serviceLinks.hardware : undefined;
  const showAutomation = service.slug === serviceLinks.quality.slug;

  return (
    <>
      <section className="hero-soft-bg border-b border-primary/10 px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pb-12 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <SectionLink href="/services" sectionId="core-services" className="inline-flex items-center gap-2 py-1 text-sm font-semibold text-secondary hover:underline">
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" /> All engineering services
          </SectionLink>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.55rem)] font-medium leading-[1.12] tracking-[-0.045em] text-primary">
            {service.label}
          </h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-body">{detail.short}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <SectionLink sectionId={roadmap.id} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 py-2 font-semibold text-on-brand hover:bg-primary">
              Explore the roadmap <ArrowDown size={16} aria-hidden="true" />
            </SectionLink>
            <Link href="/contact-us" className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
              Discuss your product <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {pairedService && (
              <Link href={pairedService.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
                Explore {pairedService.label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          {showAutomation && (
            <nav aria-label="Automation topics" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-secondary">
              <SectionLink sectionId={automationSections.framework} className="py-1 hover:underline">Reusable framework</SectionLink>
              <SectionLink sectionId={automationSections.coverage} className="py-1 hover:underline">Automation coverage</SectionLink>
            </nav>
          )}
        </div>
      </section>

      <ServiceRoadmap key={service.slug} roadmap={roadmap}
        headingId={hasPipelineHeading ? "delivery-flow-heading" : "capabilities-heading"}
        legacyAnchor={hasPipelineHeading ? "capabilities-heading" : undefined}
      />
      {showAutomation && <ProductAutomation />}
      <TechnicalReference detail={detail} />
      <RelatedCaseStudies serviceSlug={service.slug} />
      <PageCTA />
    </>
  );
}
