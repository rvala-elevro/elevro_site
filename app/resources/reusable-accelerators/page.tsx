import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, CircuitBoard, CloudCog, Monitor, Radio, ShieldCheck } from "lucide-react";
import ResourceNavigation from "@/components/ResourceNavigation";
import { reusableAccelerators } from "@/lib/resource-navigation";
import { siteConfig } from "@/lib/site-config";

const title = "Reusable Automation Accelerators | Elevro";
const description = "Explore reusable test automation components for web, mobile, APIs, embedded hardware, wireless, cloud, AI and CI/CD, with engineering examples.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: reusableAccelerators.href },
  openGraph: { title, description, url: new URL(reusableAccelerators.href, siteConfig.url).href, type: "website", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

const accelerators = [
  {
    title: "Web, Mobile & API Starter",
    icon: Monitor,
    components: "Page objects · API clients · Test data",
    href: "/resources/blogs/ai-based-testing-for-modern-product-teams",
  },
  {
    title: "Embedded Boardfarm",
    icon: CircuitBoard,
    components: "Device reservation · Flashing · GPIO & HIL",
    href: "/resources/case-studies/boardfarm-hardware-automation",
  },
  {
    title: "Wireless & Matter Automation",
    icon: Radio,
    components: "Commissioning · Interoperability · Recovery",
    href: "/resources/case-studies/matter-iot-test-automation-framework",
  },
  {
    title: "Cloud & IoT Automation",
    icon: CloudCog,
    components: "Infrastructure as code · Telemetry · FOTA",
    href: "/resources/case-studies/cloud-iot-development",
  },
  {
    title: "CI/CD Quality Gates",
    icon: ShieldCheck,
    components: "Build checks · QAOps · Release evidence",
    href: "/resources/case-studies/embedded-sdk-ci-cd-wifi-ble",
  },
  {
    title: "AI-Assisted Test Automation",
    icon: BrainCircuit,
    components: "Test generation · Regression selection · Triage",
    href: "/resources/blogs/how-generative-ai-is-transforming-software-quality-assurance",
  },
];

export default function ReusableAcceleratorsPage() {
  return (
    <main className="min-h-screen px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">{reusableAccelerators.label}</h1>
          <p className="mt-3 max-w-2xl text-base text-body">Explore the building blocks we reuse across products. Each example shows how the components fit together.</p>
          <ResourceNavigation current={reusableAccelerators.href} />
        </header>
        <ul role="list" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {accelerators.map(({ title, icon: Icon, components, href }) => (
            <li key={title} className="flex min-w-0 flex-col items-start border-t border-primary/15 py-6">
              <span className="grid size-12 place-items-center rounded-xl bg-surface text-secondary"><Icon size={26} strokeWidth={1.65} aria-hidden="true" /></span>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-primary">{title}</h2>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{components}</p>
              <Link href={href} prefetch={false} className="mt-3 inline-flex items-center gap-2 py-1 font-semibold text-secondary hover:underline">
                {href.startsWith("/resources/blogs/") ? "Read the article" : "View case study"}<span className="sr-only"> for {title}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
