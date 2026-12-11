import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  BrainCircuit,
  Braces,
  CircuitBoard,
  CloudCog,
  Factory,
  FlaskConical,
  Gauge,
  Layers3,
  Monitor,
  Radio,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { automationSections } from "@/lib/service-catalog";

const frameworkLayers = [
  {
    title: "Scenarios & test data",
    icon: FlaskConical,
    components: ["Reusable scenarios", "Fixtures & synthetic data", "Assertions & utilities"],
  },
  {
    title: "Product adapters",
    icon: Layers3,
    components: ["Page & screen objects", "API & data clients", "Device & protocol drivers", "Mocks & simulators"],
  },
  {
    title: "Execution & lab control",
    icon: Workflow,
    components: ["Parallel runners", "Environment setup", "Device reservation", "Flashing, reset & GPIO"],
  },
  {
    title: "Evidence & quality gates",
    icon: ShieldCheck,
    components: ["Logs, traces & artifacts", "Reporting & traceability", "CI/CD gates & QAOps"],
  },
];

const coverage = [
  { title: "Web & enterprise apps", icon: Monitor, scope: "Browser flows · Accessibility" },
  { title: "Mobile", icon: Smartphone, scope: "iOS · Android · Device pairing" },
  { title: "APIs & data", icon: Braces, scope: "Contracts · Databases · Integrations" },
  { title: "Firmware & hardware", icon: CircuitBoard, scope: "SDKs · HIL · Peripheral interfaces" },
  { title: "Wireless & protocols", icon: Radio, scope: "BLE · Wi-Fi · Matter · Serial buses" },
  { title: "Cloud, SaaS & IoT", icon: CloudCog, scope: "IaC · Telemetry · Fleet updates" },
  { title: "Audio & automotive", icon: AudioLines, scope: "Media · Infotainment · AAOS" },
  { title: "Industrial & manufacturing", icon: Factory, scope: "Line tests · Provisioning · Flashing" },
  { title: "Performance & resilience", icon: Gauge, scope: "Load · Recovery · Security checks" },
  { title: "Delivery automation", icon: Activity, scope: "CI/CD · Regression · Release evidence" },
];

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

export default function ProductAutomation() {
  return (
    <>
      <section id={automationSections.framework} aria-labelledby="framework-heading" className="scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="framework-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Reusable Test Automation Framework
          </h2>
          <ol role="list" className="mt-4 grid gap-2 rounded-3xl border border-primary/10 bg-surface p-3 sm:p-5">
            {frameworkLayers.map(({ title, icon: Icon, components }, index) => (
              <li key={title} className="relative grid gap-3 rounded-2xl border border-primary/10 bg-white p-4 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold leading-tight text-primary">{title}</h3>
                </div>
                <ul role="list" className="flex flex-wrap gap-1.5 text-xs font-medium text-body">
                  {components.map((item) => (
                    <li key={item} className="rounded-lg bg-[#f3eef3] px-2.5 py-1.5">{item}</li>
                  ))}
                </ul>
                {index < frameworkLayers.length - 1 && (
                  <span className="absolute -bottom-3.5 left-8 z-10 grid size-5 place-items-center rounded-full border border-primary/15 bg-white text-secondary" aria-hidden="true">
                    <ArrowDown size={12} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id={automationSections.coverage} aria-labelledby="automation-coverage-heading" className="scroll-mt-24 bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="automation-coverage-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Automation Across the Product
          </h2>
          <ul role="list" className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {coverage.map(({ title, icon: Icon, scope }) => (
              <li key={title} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 rounded-xl border border-primary/10 bg-white p-3.5 lg:flex lg:flex-col lg:p-4">
                <span className="row-span-2 grid size-9 place-items-center rounded-lg bg-[#e8f3f0] text-[#236050]">
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold leading-snug text-primary lg:mt-1">{title}</h3>
                <p className="text-xs leading-relaxed text-muted">{scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={automationSections.accelerators} aria-labelledby="accelerators-heading" className="scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="accelerators-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Automation Accelerators
          </h2>
          <p className="mt-1.5 text-sm text-body">Starter kits with engineering examples.</p>
          <ul role="list" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {accelerators.map(({ title, icon: Icon, components, href }) => (
              <li key={title} className="relative flex min-w-0 items-start gap-3 rounded-xl border border-primary/10 bg-white p-4 transition-colors focus-within:border-secondary/50 hover:border-secondary/40 hover:bg-surface">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f3e7ef] text-secondary">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold leading-tight text-primary">
                    <Link href={href} prefetch={false} className="after:absolute after:inset-0 after:rounded-xl">{title}</Link>
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{components}</p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
