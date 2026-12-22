import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";

import { PageCTA } from "@/components/PageBlocks";
import ProductLifecycle from "@/components/ProductLifecycle";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { industries } from "@/lib/elevro-data";
import { resourceDetails } from "@/lib/resource-details";
import { siteConfig } from "@/lib/site-config";
import IndustryExplorer, { IndustryMap } from "./IndustryExplorer";

export const metadata: Metadata = {
  title: "Industry-Specific Product Engineering Solutions | Elevro",
  description:
    "Explore Elevro's industry-specific product engineering solutions across consumer electronics, healthcare, eCommerce, automotive, IoT, Matter, cloud and SaaS platforms.",
  alternates: {
    canonical: "/industries",
  },

  openGraph: {
    title: "Industry-Specific Product Engineering Solutions | Elevro",
    description:
      "Product architecture, development, integration, testing and release for consumer devices, healthcare, commerce, automotive, IoT and SaaS.",
    url: "https://www.elevro.com/industries",
    siteName: "Elevro",
    type: "website",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Industry-Specific Product Engineering Solutions | Elevro",
    description:
      "Explore Elevro engineering solutions across consumer electronics, healthcare, automotive, IoT, eCommerce and cloud.",
    images: ["/og-image.png"],
  },
};

const faqs = [
  {
    question: "Which industries does Elevro serve?",
    answer:
      "We work with teams in consumer electronics, healthcare, fitness and MedTech, eCommerce and retail, automotive and infotainment, smart home and IoT, and cloud and SaaS platforms.",
  },
  {
    question: "How does Elevro address industry-specific engineering challenges?",
    answer:
      "We start with the workflow a customer depends on and agree on what success looks like. In retail, that could mean reconciling a payment retry with a single order. In connected health, it could mean tracing a reading from a sensor to a patient portal. Those requirements guide the architecture and release tests.",
  },
  {
    question: "Can we engage Elevro for just one part of a product?",
    answer:
      "Yes. We can join your team to review an architecture, build a mobile app, develop firmware or automate releases. We can also take responsibility for the complete product, including integration, launch and ongoing operations.",
  },
  {
    question: "How does AI-powered engineering benefit different industries?",
    answer:
      "We can build features such as anomaly detection for device fleets or generative AI search for enterprise applications. In development, we use change history and test results to prioritize regression tests and help engineers investigate failures.",
  },
  {
    question: "Can Elevro support IoT and connected device engineering?",
    answer:
      "Yes. We cover hardware architecture, embedded firmware and SDKs, wireless connectivity, mobile apps and cloud services. We test provisioning, updates and recovery across BLE, Wi-Fi, Thread, Zigbee and Matter ecosystems.",
  },
  {
    question: "Does Elevro provide software testing services across different industries?",
    answer:
      "Yes. Our quality engineers test web and mobile applications, APIs, databases and cloud infrastructure. For connected products, we combine these checks with protocol testing and hardware-in-the-loop automation on physical devices.",
  },
  {
    question: "How can businesses get started with Elevro’s industry solutions?",
    answer:
      "Share the product you’re building, where development stands and the next decision you need to make. An architect can help identify the highest-risk assumption and define a first milestone with clear acceptance criteria.",
  },
];

const industryBlogSlugs = [
  "ai-based-testing-for-modern-product-teams",
  "protocol-automation-for-connected-devices",
  "building-cicd-quality-gates-for-embedded-sdks",
  "cloudops-vs-devops",
];

const insights = resourceDetails.filter(
  (resource) => resource.type === "blogs" && industryBlogSlugs.includes(resource.slug),
);

const featured = caseStudyDetails.find(({ slug }) => slug === "cloud-iot-development");
const studySlugs = [
  "android-auto-automation",
  "matter-iot-test-automation-framework",
  "smart-audio-device-test-automation",
  "ble-module-sdk-validation",
];
const selectedStudies = caseStudyDetails.filter(({ slug }) => studySlugs.includes(slug));

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const industrySchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries we serve",
  itemListElement: industries.map(({ href, title }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: title,
    url: new URL(href, siteConfig.url).href,
  })),
};

const heading = "text-3xl font-semibold tracking-tight text-primary sm:text-4xl";
const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";
const spacing = "px-5 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16";

function IndustryWork() {
  return (
    <section className={spacing} aria-labelledby="industry-work-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <h2 id="industry-work-heading" className={heading}>Engineering case studies</h2>
          <Link href={studiesPath} className={textLink}>
            All case studies <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          {featured && (
            <article>
              <Image
                src={featured.heroImage}
                alt={featured.heroImageAlt}
                width={960}
                height={480}
                sizes="(min-width: 1344px) 612px, (min-width: 1024px) 46vw, 100vw"
                className="aspect-[2/1] w-full rounded-2xl bg-surface object-cover"
              />
              <p className="mt-5 font-medium text-secondary">{featured.title}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-balance text-primary sm:text-3xl">
                Which devices actually installed the update?
              </h3>
              <p className="mt-3 text-body">{featured.excerpt}</p>
              <Link href={`${studiesPath}/${featured.slug}`} prefetch={false} className={`mt-2 ${textLink}`}>
                Read the case study <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          )}
          <ul role="list" className="grid divide-y divide-primary/10 border-y border-primary/10">
            {selectedStudies.map(({ slug, title, summary, heroImage, heroImageAlt }) => (
              <li key={slug}>
                <Link
                  href={`${studiesPath}/${slug}`}
                  prefetch={false}
                  className="group grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-5 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-5"
                >
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    width={128}
                    height={96}
                    sizes="112px"
                    className="hidden aspect-[4/3] w-full rounded-xl object-cover sm:block"
                  />
                  <div>
                    <h3 className="text-lg font-semibold leading-tight tracking-tight text-primary group-hover:text-secondary">{title}</h3>
                    <p className="mt-1.5 leading-snug text-muted">{summary}</p>
                  </div>
                  <ArrowUpRight size={20} className="text-secondary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function IndustriesPage() {
  return (
    <main>
      {[faqSchema, industrySchema].map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}

      <section className="px-5 pb-8 pt-28 sm:px-6 md:pb-12 lg:px-8 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-7 md:grid-cols-[47fr_53fr] lg:gap-8">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
              <span className="h-px w-9 bg-secondary" aria-hidden="true" />
              Industry expertise
            </p>
            <h1 className="mt-4 text-[clamp(1.875rem,8.8vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-primary md:text-[clamp(2.125rem,4.3vw,3.875rem)]">
              Product engineering <span className="block text-secondary">for your industry</span>
            </h1>
            <p className="mt-5 max-w-[48ch] text-[1.0625rem] leading-relaxed text-body lg:text-lg">
              From mobile checkout to in-car navigation, we design and build the apps, devices, cloud services and AI features your customers use every day.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 lg:gap-x-6">
              <a href="#industry-expertise" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-4 py-3 font-semibold text-on-brand transition-colors hover:bg-primary motion-reduce:transition-none lg:px-5">
                Explore industries <ArrowDown size={17} aria-hidden="true" />
              </a>
              <Link href="/contact-us" className={textLink}>
                <span className="lg:hidden">Talk to us</span>
                <span className="hidden lg:inline">Discuss your product</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <IndustryMap />
        </div>
      </section>

      <IndustryExplorer />
      <IndustryWork />

      <section
        id="industry-lifecycle-heading"
        aria-labelledby="industry-services-heading"
        className={`${spacing} scroll-mt-20 bg-surface`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
            <div className="max-w-3xl">
              <h2 id="industry-services-heading" className={heading}>How we work with your team</h2>
              <p className="mt-3 text-body sm:text-lg">
                Choose a single engineering service or ask our architects to lead your product from concept through launch and ongoing operations. We use AI to flag risky changes and prioritize tests before release.
              </p>
            </div>
            <Link href="/services" className={textLink}>
              All engineering services <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ProductLifecycle showNumbers={false} />
        </div>
      </section>

      <section className="px-5 pb-2 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16" aria-label="Questions and further reading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <h2 className={`mb-5 ${heading}`}>Industry FAQs</h2>
            <div className="divide-y divide-primary/10 border-y border-primary/10">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-semibold text-primary hover:text-secondary [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown size={18} className="shrink-0 text-secondary transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <p className="max-w-[68ch] pb-5 leading-relaxed text-body">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <h2 className={`mb-5 ${heading}`}>Engineering insights</h2>
            <ul role="list" className="divide-y divide-primary/10 border-y border-primary/10">
              {insights.map(({ title, slug, readTime }) => (
                <li key={slug}>
                  <Link href={`/resources/blogs/${slug}`} prefetch={false} className="flex items-center justify-between gap-4 py-4 font-semibold text-primary hover:text-secondary">
                    <span>
                      {title}
                      <span className="mt-1 block text-xs font-normal text-muted">{readTime}</span>
                    </span>
                    <ArrowUpRight size={19} className="shrink-0 text-secondary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/resources/blogs" className={`mt-3 ${textLink}`}>
              All blogs <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}
