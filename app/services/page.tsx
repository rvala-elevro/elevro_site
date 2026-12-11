import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Braces,
  ChevronDown,
  CircuitBoard,
  Cloud,
  Monitor,
  Smartphone,
} from "lucide-react";
import ProductLifecycle from "@/components/ProductLifecycle";
import ServiceOfferingGrid from "@/components/ServiceOfferingGrid";
import { PageCTA } from "@/components/PageBlocks";
import { industries } from "@/lib/elevro-data";
import { resourceDetails } from "@/lib/resource-details";
import { serviceLinks } from "@/lib/service-catalog";
import { siteConfig } from "@/lib/site-config";

const title = "AI-Powered Product Engineering Services | Elevro";
const description =
  "Take products from concept and architecture to development, validation, launch and scale. Explore Elevro’s web, mobile, embedded, cloud, AI and quality engineering services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

const productAreas = [
  { label: "Enterprise web", icon: Monitor, href: `${serviceLinks.digital.href}#enterprise-web` },
  { label: "Mobile apps", icon: Smartphone, href: `${serviceLinks.digital.href}#mobile-apps` },
  { label: "Backends & APIs", icon: Braces, href: `${serviceLinks.digital.href}#backends-apis` },
  { label: "Embedded & IoT", icon: CircuitBoard, href: serviceLinks.embedded.href },
  { label: "Cloud platforms", icon: Cloud, href: serviceLinks.cloud.href },
  { label: "AI & ML features", icon: BrainCircuit, href: serviceLinks.ai.href },
];

const faqs = [
  {
    question: "What product engineering services does Elevro offer?",
    answer:
      "Elevro covers product strategy and architecture, web and mobile development, backend and API engineering, embedded and IoT engineering, cloud platforms, AI and applied ML, and quality engineering and test automation. We also handle integration, releases, DevOps and CloudOps.",
  },
  {
    question: "Can Elevro own the entire product lifecycle or deliver a specific phase?",
    answer:
      "Yes. Elevro can take a product from discovery, UX and architecture through development, integration, validation, launch and ongoing improvements. You can also engage us for a specific phase or workstream, such as a proof of concept, mobile app, embedded firmware, cloud platform or test automation.",
  },
  {
    question: "How does AI improve product engineering?",
    answer:
      "We build predictive ML features and generative AI workflows, evaluate models for the use case and integrate them with products and APIs. Within engineering, AI can also support test generation, regression prioritization, defect analysis and release risk assessment.",
  },
  {
    question: "Does Elevro provide end-to-end quality engineering services?",
    answer:
      "Yes. Quality Engineering & Test Automation brings together test strategy, manual and automated testing, system validation and QAOps across web, mobile, APIs, cloud, embedded firmware, IoT and wireless protocols, including Matter.",
  },
  {
    question: "What is the role of DevOps in product engineering?",
    answer:
      "Our product enablement and DevOps services connect development to production with CI/CD, build automation, release controls and rollback procedures. CloudOps covers operational monitoring, reliability and capacity planning after launch.",
  },
  {
    question: "Which industries does Elevro support?",
    answer:
      "Elevro supports consumer electronics, healthcare and MedTech, eCommerce and retail, automotive and infotainment, smart home and IoT, and cloud and SaaS platforms.",
  },
  {
    question: "How can businesses get started with Elevro’s engineering services?",
    answer:
      "Share your product goals, current stage and engineering constraints. Elevro can help define the next milestone, the work needed to reach it and how to measure when it is ready.",
  },
];

const latestInsights = resourceDetails
  .filter((resource) => resource.type === "blogs")
  .slice(-3)
  .reverse();

export default function ServicesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />

      <section className="hero-soft-bg border-b border-primary/10 px-4 pb-10 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div>
            <h1 className="max-w-3xl text-[clamp(2.15rem,6vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.045em] text-primary">
              AI-Powered Product <span className="soft-gradient-text">Engineering Services</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body md:text-lg">
              Elevro takes products from concept and architecture through design, development, integration, validation, launch and continuous evolution.
            </p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-body">
              Work with an architect-led team for the full product or a specific engineering workstream.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="#core-services" className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-primary">
                Explore Services <ArrowDown className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface">
                Discuss Your Product
              </Link>
            </div>
          </div>

          <div className="brand-panel rounded-2xl p-4 sm:p-5">
            <p className="text-sm font-semibold text-primary">What we build</p>
            <ul role="list" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {productAreas.map(({ label, icon: Icon, href }) => (
                <li key={label} className="min-w-0">
                  <Link href={href} prefetch={false} className="flex h-full min-w-0 flex-col gap-2 rounded-xl border border-primary/10 bg-white p-3 text-sm font-medium leading-snug text-primary transition-colors hover:border-secondary/50 hover:text-secondary">
                    <Icon className="size-5 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="lifecycle" aria-labelledby="lifecycle-heading" className="scroll-mt-24 px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <h2 id="lifecycle-heading" className="mb-6 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            From discovery to production and scale
          </h2>
          <ProductLifecycle />
        </div>
      </section>

      <section id="core-services" aria-labelledby="core-services-heading" className="soft-section-alt scroll-mt-24 px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <h2 id="core-services-heading" className="mb-5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Engineering service offerings
          </h2>
          <ServiceOfferingGrid />
          <p className="mt-4 text-sm leading-relaxed text-body">
            Planning a production rollout? Explore{" "}
            <Link href={serviceLinks.delivery.href} className="font-semibold text-secondary underline underline-offset-4">
              {serviceLinks.delivery.label}
            </Link>{" "}
            for CI/CD, deployment and production readiness.
          </p>
        </div>
      </section>

      <section aria-labelledby="service-industries-heading" className="px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <h2 id="service-industries-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Engineering by industry
          </h2>
          <ul role="list" className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ href, title, icon: Icon }) => (
              <li key={href} className="border-b border-primary/10">
                <Link href={href} className="flex min-w-0 items-center gap-3 py-3 text-sm font-semibold text-primary hover:text-secondary">
                  <Icon className="size-5 shrink-0 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                  <span className="flex-1">{title}</span>
                  <ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="service-faq-heading" className="soft-section-alt px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <h2 id="service-faq-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Product engineering FAQs
          </h2>
          <div className="divide-y divide-primary/10 border-y border-primary/10">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown className="size-4 shrink-0 text-secondary transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-body">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="service-insights-heading" className="px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="service-insights-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Engineering insights</h2>
            <Link href="/resources/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              All blogs <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {latestInsights.map(({ slug, title, excerpt }) => (
              <article key={slug} className="rounded-xl border border-primary/10 p-4">
                <h3 className="text-sm font-semibold text-primary">
                  <Link href={`/resources/blogs/${slug}`} className="hover:text-secondary hover:underline">{title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}
