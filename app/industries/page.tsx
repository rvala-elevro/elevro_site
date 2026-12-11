import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowDown, ArrowRight, Car, ChevronDown, CloudCog, FileText, HeartPulse, House, ShoppingCart, Smartphone } from "lucide-react";

import DescriptionIndex from "@/components/DescriptionIndex";
import { PageCTA } from "@/components/PageBlocks";
import ProductLifecycle from "@/components/ProductLifecycle";
import ServiceOfferingGrid from "@/components/ServiceOfferingGrid";
import { caseStudyImage } from "@/lib/case-study-artwork";
import { resourceDetails } from "@/lib/resource-details";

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

const industries = [
  {
    title: "Consumer Electronics",
    href: "/industries/consumer-electronics",
    image: "/industries/consumer-electronics.png",
    icon: Smartphone,
    text: "Design, develop and validate smart devices, wearables, embedded firmware, wireless products and device-to-app connectivity with automated protocol testing.",
    capabilities: [
      "Hardware & Firmware Engineering",
      "Embedded Firmware Testing",
      "BLE & Wi-Fi Validation",
      "Mobile App Automation",
      "Device-to-Cloud Testing",
      "Hardware-in-the-Loop Automation",
    ],
  },

  {
    title: "Healthcare & MedTech",
    href: "/industries/healthcare-medtech",
    image: "/industries/healthcare-medtech.png",
    icon: HeartPulse,
    text: "Engineer and validate connected health devices, healthcare applications, patient-facing platforms, APIs and complex data workflows.",
    capabilities: [
      "Healthcare Portals & Connected Apps",
      "Healthcare Application Testing",
      "Connected Medical Device Validation",
      "API & Database Testing",
      "Test Automation",
      "Regression Testing",
    ],
  },

  {
    title: "eCommerce & Retail",
    href: "/industries/ecommerce-retail",
    image: "/industries/ecommerce-retail.png",
    icon: ShoppingCart,
    text: "Develop and validate commerce platforms across catalogues, pricing, inventory, checkout, order management and backend workflows.",
    capabilities: [
      "Storefront & Backend Development",
      "eCommerce QA",
      "Checkout Testing",
      "Inventory Validation",
      "API Testing",
      "Cross-Platform Testing",
      "Test Automation",
    ],
  },

  {
    title: "Automotive & Infotainment",
    href: "/industries/automotive-infotainment",
    image: "/industries/automotive-infotainment.png",
    icon: Car,
    text: "Engineer and validate infotainment systems, Android Auto, Android Automotive OS and connected vehicle interfaces with automated testing.",
    capabilities: [
      "Infotainment Integration",
      "Android Auto Testing",
      "AAOS Validation",
      "Infotainment Automation",
      "Bluetooth & Wi-Fi Testing",
      "Vehicle Interface Validation",
    ],
  },

  {
    title: "Smart Home, IoT & Matter",
    href: "/industries/smart-home-iot-matter",
    image: "/industries/smart-home-iot-matter.png",
    icon: House,
    text: "Develop and validate Matter-enabled IoT devices, wireless protocols, hubs, mobile applications, firmware and voice assistant integrations for reliable interoperability.",
    capabilities: [
      "Matter Device & Firmware Engineering",
      "Matter Testing",
      "IoT Test Automation",
      "BLE, Wi-Fi & Thread Validation",
      "Device Provisioning",
      "Hub Interoperability Testing",
    ],
  },

  {
    title: "Cloud & SaaS Platforms",
    href: "/industries/cloud-saas-platforms",
    image: "/industries/cloud-saas-platforms.png",
    icon: CloudCog,
    text: "Build and validate cloud-native applications, SaaS workflows, APIs, backend systems and infrastructure with quality engineering and continuous delivery.",
    capabilities: [
      "SaaS Product & API Development",
      "SaaS Application Testing",
      "Cloud QA",
      "API Automation",
      "CI/CD Integration",
      "Performance Validation",
      "Cloud Infrastructure Automation",
    ],
  },
];

const challenges = [
  {
    title: "Complex System Integration",
    text: "Define interfaces and integrate devices, applications, APIs and cloud services. Verify the complete system against real user workflows.",
  },
  {
    title: "Product Quality & Reliability",
    text: "Strengthen software and firmware validation through structured testing, automation and continuous quality assurance.",
  },
  {
    title: "Faster Product Releases",
    text: "Plan delivery around usable milestones. Use CI/CD and repeatable deployments to move validated builds into production.",
  },
  {
    title: "Scalability & Performance",
    text: "Design for current and future workloads, measure application performance and scale the platform as usage changes.",
  },
];

const whyElevro = [
  {
    title: "AI-Driven Engineering Expertise",
    text: "Apply machine learning, generative AI and engineering automation where they improve the product or how it is delivered.",
  },
  {
    title: "Cross-Industry Technical Expertise",
    text: "Address complex requirements across connected devices, healthcare applications, automotive systems, digital commerce and cloud platforms.",
  },
  {
    title: "Quality-Focused Engineering",
    text: "Integrate structured validation, test automation and continuous quality checks throughout product development.",
  },
  {
    title: "Scalable Engineering Solutions",
    text: "Design maintainable product architecture and delivery workflows that support evolving features, integrations and workloads.",
  },
];

const caseStudies = [
  {
    category: "Automotive & Infotainment",
    title: "Android Auto Test Automation",
    href: "/resources/case-studies/android-auto-automation",
    image: caseStudyImage("android-auto-automation"),
    text: "Automated connectivity, user interface, media playback and call workflow validation to support reliable in-vehicle experiences.",
  },
  {
    category: "Smart Home & IoT",
    title: "Matter IoT Test Automation Framework",
    href: "/resources/case-studies/matter-iot-test-automation-framework",
    image: caseStudyImage("matter-iot-test-automation-framework"),
    text: "Automation for device provisioning, mobile interactions, voice commands and interoperability testing across connected ecosystems.",
  },
  {
    category: "Consumer Electronics",
    title: "Smart Audio Device Test Automation",
    href: "/resources/case-studies/smart-audio-device-test-automation",
    image: caseStudyImage("smart-audio-device-test-automation"),
    text: "Automated validation across Bluetooth, Wi-Fi, audio interfaces, voice integrations and firmware workflows.",
  },
];

const benefits = [
  {
    title: "Improved Product Quality",
    text: "Identify potential defects earlier through structured validation, automation and continuous testing.",
  },
  {
    title: "Faster Time to Market",
    text: "Prioritize a feasible first release and align design, development and rollout around it.",
  },
  {
    title: "Enhanced System Reliability",
    text: "Support consistent performance across applications, firmware, connected devices and cloud environments.",
  },
  {
    title: "Reduced Engineering Complexity",
    text: "Simplify interconnected technology workflows through integrated engineering and quality assurance practices.",
  },
  {
    title: "Repeatable Validation",
    text: "Reduce manual testing dependencies and support repeatable validation across product releases.",
  },
  {
    title: "Scalable Product Development",
    text: "Build engineering foundations that adapt to evolving technical, operational and business requirements.",
  },
];

const faqs = [
  {
    question: "Which industries does Elevro serve?",
    answer:
      "Elevro provides engineering and quality assurance solutions for consumer electronics, healthcare and MedTech, eCommerce and retail, automotive and infotainment, smart home and IoT, and cloud and SaaS platforms.",
  },
  {
    question:
      "How does Elevro address industry-specific engineering challenges?",
    answer:
      "Elevro evaluates each industry's technical requirements, product workflows and system dependencies before developing appropriate engineering, testing and automation approaches.",
  },
  {
    question:
      "Does Elevro provide software testing services across different industries?",
    answer:
      "Yes. Elevro offers intelligent quality engineering and automated testing for enterprise applications, mobile platforms, embedded firmware, connected devices, APIs and cloud systems.",
  },
  {
    question: "How does AI-powered engineering benefit different industries?",
    answer:
      "AI can add predictive features and automate product workflows. It also supports engineering work such as defect analysis, regression prioritization and release risk assessment.",
  },
  {
    question: "Can Elevro support IoT and connected device engineering?",
    answer:
      "Yes. Elevro covers device architecture, embedded firmware and SDKs, wireless and Matter integration, mobile and cloud connectivity, and interoperability testing.",
  },
  {
    question:
      "How can businesses get started with Elevro's industry solutions?",
    answer:
      "Share your product goals, existing systems and industry constraints. Elevro can help define the next engineering milestone, from feasibility and design through development, validation or launch.",
  },
];

const industryBlogSlugs = [
  "ai-based-testing-for-modern-product-teams",
  "protocol-automation-for-connected-devices",
  "building-cicd-quality-gates-for-embedded-sdks",
];

const insights = resourceDetails.filter(
  (resource) =>
    resource.type === "blogs" && industryBlogSlugs.includes(resource.slug),
);

export default function IndustriesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero-soft-bg border-b border-primary/10 px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pb-12 lg:pt-32">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="max-w-4xl text-[clamp(2.1rem,5vw,3.65rem)] font-medium leading-[1.12] tracking-[-0.045em] text-primary">
              Industry-Specific <span className="soft-gradient-text">Product Engineering Solutions</span>
            </h1>
            <p className="mt-3 text-base text-body">For connected products, digital applications and cloud platforms.</p>
          </div>
          <Link href="#industry-expertise" className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-on-brand hover:bg-primary">
            Explore Industries <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="industry-expertise" aria-labelledby="industry-expertise-heading" className="scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="industry-expertise-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Industries we serve</h2>
          <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ title, href, image, icon: Icon, capabilities }) => (
              <li key={href} className="relative min-w-0 rounded-2xl border border-primary/10 bg-white transition-colors focus-within:border-secondary/50 hover:border-secondary/40">
                <div className="relative aspect-[16/8] overflow-hidden rounded-t-2xl bg-surface">
                  <Image src={image} alt={title} fill className="object-cover" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />
                  <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-xl border border-primary/10 bg-white text-secondary">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-start gap-2 p-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold leading-tight text-primary">
                      <Link href={href} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl">{title}</Link>
                    </h3>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-muted">{capabilities[0]}</p>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                </div>
              </li>
            ))}
          </ul>
          <DescriptionIndex items={industries} label="Industry capabilities in detail" />
        </div>
      </section>

      <section aria-labelledby="industry-lifecycle-heading" className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="industry-lifecycle-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">From discovery to launch and scale</h2>
          <ProductLifecycle />
          <DescriptionIndex items={[...challenges, ...whyElevro, ...benefits]} label="Engineering priorities and outcomes" />
        </div>
      </section>

      <section aria-labelledby="industry-services-heading" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="industry-services-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Engineering services</h2>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              All engineering services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ServiceOfferingGrid />
        </div>
      </section>

      <section aria-labelledby="industry-work-heading" className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="industry-work-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Engineering case studies</h2>
            <Link href="/resources/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              All case studies <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {caseStudies.map(({ title, image, category, href }) => (
              <article key={href} className="relative min-w-0 rounded-2xl border border-primary/10 bg-white transition-colors focus-within:border-secondary/50 hover:border-secondary/40">
                <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-surface">
                  <Image src={image} alt={title} fill className="object-cover" sizes="(max-width: 639px) 100vw, 33vw" />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-secondary">{category}</p>
                  <h3 className="mt-1 text-base font-semibold leading-tight text-primary">
                    <Link href={href} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl">{title}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
          <DescriptionIndex items={caseStudies} label="Case study summaries" />
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <div>
            <h2 className="mb-3 text-xl font-semibold tracking-tight text-primary sm:text-2xl">Industry FAQs</h2>
            <div className="divide-y divide-primary/10 border-y border-primary/10">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown size={16} className="shrink-0 text-secondary transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <p className="pb-3 text-sm text-body">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold tracking-tight text-primary sm:text-2xl">Engineering insights</h2>
            <ul role="list" className="divide-y divide-primary/10 border-y border-primary/10">
              {insights.map(({ title, slug }) => (
                <li key={slug}>
                  <Link href={`/resources/blogs/${slug}`} prefetch={false} className="flex items-center gap-3 py-3 text-sm font-semibold text-primary hover:text-secondary">
                    <FileText size={19} className="shrink-0 text-secondary" aria-hidden="true" /> {title}
                  </Link>
                </li>
              ))}
            </ul>
            <DescriptionIndex items={insights.map(({ title, excerpt }) => ({ title, text: excerpt }))} label="Article summaries" />
            <Link href="/resources/blogs" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
              All blogs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}
