import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ClipboardList, FileCheck2, Layers3, Network, PackageCheck } from "lucide-react";
import ContentDetails from "@/components/ContentDetails";
import EngineeringFlow from "@/components/EngineeringFlow";
import StrategyRoadmap from "@/components/StrategyRoadmap";
import ProductAutomation from "@/components/ProductAutomation";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { PageCTA } from "@/components/PageBlocks";
import { automationSections, serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceWorkflows } from "@/lib/service-workflows";
import { seoPages, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

const deliverableIcons = [ClipboardList, Layers3, PackageCheck, FileCheck2];
const automationTopics = [
  { id: automationSections.framework, label: "Reusable framework", icon: Layers3 },
  { id: automationSections.coverage, label: "Automation coverage", icon: Network },
];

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
  const showStrategy = service.slug === serviceLinks.strategy.slug;
  const workflow = serviceWorkflows[service.slug];
  const pairedService = service.slug === serviceLinks.embedded.slug ? serviceLinks.hardware
    : service.slug === serviceLinks.hardware.slug ? serviceLinks.embedded : undefined;
  const showAutomation = service.slug === serviceLinks.quality.slug;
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
      <section className="hero-soft-bg border-b border-primary/10 px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pb-12 lg:pt-32">
        <div className={showStrategy ? "mx-auto max-w-7xl" : "mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10"}>
          <div>
            <Link href="/services#core-services" className="inline-flex items-center gap-2 py-1 text-sm font-semibold text-secondary hover:underline">
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" /> All engineering services
            </Link>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.55rem)] font-medium leading-[1.12] tracking-[-0.045em] text-primary">
              {service.label}
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-body">{detail.short}</p>
            {pairedService && (
              <Link href={pairedService.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
                Explore {pairedService.label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>

          {showStrategy ? (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="#strategy-roadmap" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 py-2 font-semibold text-on-brand hover:bg-primary">
                Explore the roadmap <ArrowDown size={16} aria-hidden="true" />
              </Link>
              <Link href="/contact-us" className="inline-flex min-h-11 items-center gap-2 font-semibold text-secondary hover:underline">
                Discuss your product <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : showAutomation ? (
            <nav aria-label="Automation topics" className="brand-panel grid gap-2 rounded-2xl p-3 sm:grid-cols-2 sm:p-4">
              {automationTopics.map(({ id, label, icon: Icon }) => (
                <Link key={id} href={`#${id}`} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-primary/10 bg-white p-3 text-sm font-semibold leading-snug text-primary hover:border-secondary/50 sm:flex-col sm:items-start">
                  <Icon size={23} strokeWidth={1.75} className="shrink-0 text-secondary" aria-hidden="true" />
                  <span className="flex-1">{label}</span>
                  <ArrowUpRight size={15} className="shrink-0 text-secondary sm:ml-auto" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          ) : (
            <div className="brand-panel rounded-2xl p-4 sm:p-5">
              <h2 className="text-sm font-semibold text-primary">Typical deliverables</h2>
              <ul role="list" className="mt-3 grid grid-cols-2 gap-2">
                {detail.deliverables.map((item, index) => {
                  const Icon = deliverableIcons[index % deliverableIcons.length];
                  return (
                    <li key={item} className="min-w-0 rounded-xl border border-primary/10 bg-white p-3 text-sm font-medium leading-snug text-primary">
                      <Icon size={22} strokeWidth={1.7} className="mb-2 text-secondary" aria-hidden="true" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </section>

      {workflow && (
        <section aria-labelledby="delivery-flow-heading" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <h2 id="delivery-flow-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{workflow.title}</h2>
            <EngineeringFlow steps={workflow.steps} />
          </div>
        </section>
      )}

      {showAutomation && <ProductAutomation />}

      {showStrategy ? <StrategyRoadmap /> : (
        <section aria-labelledby="capabilities-heading" className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="capabilities-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Service capabilities</h2>
              <Link href="/contact-us" className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
                Discuss Your Project <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
            {!showAutomation && (
              <ul role="list" className="my-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {detail.capabilities.map(({ icon: Icon, id, title }) => (
                  <li id={id} key={title} className="flex min-w-0 scroll-mt-24 items-center gap-3 rounded-xl border border-primary/10 bg-white p-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary">
                      <Icon size={21} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold leading-snug text-primary">{title}</h3>
                  </li>
                ))}
              </ul>
            )}
            <ContentDetails label="Technical scope, outcomes and tools">
              <p className="mt-3 max-w-3xl">{detail.hero}</p>
              <dl className="description-index">
                {detail.capabilities.map(({ title, text }) => (
                  <div key={title}><dt>{title}</dt><dd><CapabilityText text={text} /></dd></div>
                ))}
                {showAutomation && <div><dt>Typical deliverables</dt><dd>{detail.deliverables.join(" · ")}</dd></div>}
                <div><dt>Engineering outcomes</dt><dd>{detail.outcomes.join(" · ")}</dd></div>
                <div><dt>Tools &amp; practices</dt><dd>{detail.tools.join(" · ")}</dd></div>
              </dl>
            </ContentDetails>
          </div>
        </section>
      )}

      <RelatedCaseStudies serviceSlug={service.slug} />
      <PageCTA />
    </main>
  );
}
