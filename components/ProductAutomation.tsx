import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  AudioLines,
  Braces,
  BrainCircuit,
  CircuitBoard,
  CloudCog,
  Factory,
  FlaskConical,
  Gauge,
  Layers3,
  Monitor,
  Radio,
  Router,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { reusableAccelerators } from "@/lib/resource-navigation";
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
    components: ["Page & screen objects", "API & data clients", "Device & gateway drivers", "Protocol simulators"],
  },
  {
    title: "Execution & lab control",
    icon: Workflow,
    components: ["Parallel runners", "Environment setup", "Device reservation", "Flashing, reset & GPIO"],
  },
  {
    title: "Evidence & quality gates",
    icon: ShieldCheck,
    components: ["Device logs & protocol traces", "Build reports & artifacts", "CI/CD gates & QAOps"],
  },
];

const coverage = [
  { title: "Edge hardware & firmware", icon: CircuitBoard, scope: "SDKs · Peripheral interfaces · HIL" },
  { title: "Wireless & protocols", icon: Radio, scope: "BLE · Wi-Fi · Matter · Serial buses" },
  { title: "Gateways & networks", icon: Router, scope: "Routing · Offline queues · Reconnection" },
  { title: "Cloud, SaaS & IoT", icon: CloudCog, scope: "IaC · Telemetry · Fleet updates" },
  { title: "APIs & data", icon: Braces, scope: "Contracts · Databases · Integrations" },
  { title: "Mobile", icon: Smartphone, scope: "iOS · Android · Device pairing" },
  { title: "Web & enterprise apps", icon: Monitor, scope: "Browser flows · Roles · Accessibility" },
  { title: "AI & ML features", icon: BrainCircuit, scope: "Model evaluation · Drift · Fallbacks" },
  { title: "Audio & automotive", icon: AudioLines, scope: "Media · Infotainment · AAOS" },
  { title: "Industrial & manufacturing", icon: Factory, scope: "Line tests · Provisioning · Flashing" },
  { title: "Performance & resilience", icon: Gauge, scope: "Load · Recovery · Security checks" },
  { title: "Delivery automation", icon: Activity, scope: "CI/CD · Regression · Release evidence" },
];

export default function ProductAutomation() {
  return (
    <>
      <section id={automationSections.framework} tabIndex={-1} aria-labelledby="framework-heading" className="scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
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

      <section id={automationSections.coverage} tabIndex={-1} aria-labelledby="automation-coverage-heading" className="scroll-mt-24 bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl">
          <h2 id="automation-coverage-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Automation Across the Product
          </h2>
          <ul role="list" className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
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

      <div id={automationSections.accelerators} className="mx-auto max-w-7xl scroll-mt-28 px-4 py-5 sm:px-6 lg:px-8">
        <Link href={reusableAccelerators.href} className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">
          Explore Reusable Accelerators in Resources <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
