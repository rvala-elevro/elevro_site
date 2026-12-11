import Link from "next/link";
import {
  ArrowUpRight,
  Blocks,
  CloudCog,
  DraftingCompass,
  Lightbulb,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { serviceLinks } from "@/lib/service-catalog";

const phases = [
  {
    title: "Discover & Define",
    icon: Lightbulb,
    text: "Define the users, product goals, MVP scope and roadmap.",
    links: [{ label: "Product strategy", href: serviceLinks.strategy.href }],
  },
  {
    title: "Design & Architect",
    icon: DraftingCompass,
    text: "Design the UX, choose the stack and validate feasibility with prototypes.",
    links: [{ label: "System architecture", href: serviceLinks.strategy.href }],
  },
  {
    title: "Build & Integrate",
    icon: Blocks,
    text: "Develop hardware, firmware, apps, APIs and cloud services.",
    links: [
      { label: "Web, mobile & APIs", href: serviceLinks.digital.href },
      { label: "Embedded & IoT", href: serviceLinks.embedded.href },
      { label: "AI & ML", href: serviceLinks.ai.href },
    ],
  },
  {
    title: "Validate & Verify",
    icon: ShieldCheck,
    text: "Verify the integrated product with QA, test automation and release evidence.",
    links: [{ label: "Quality engineering", href: serviceLinks.quality.href }],
  },
  {
    title: "Release & Launch",
    icon: Rocket,
    text: "Prepare builds, production deployments and device provisioning.",
    links: [{ label: "Release engineering", href: serviceLinks.delivery.href }],
  },
  {
    title: "Operate & Evolve",
    icon: CloudCog,
    text: "Monitor reliability, improve features and scale as usage grows.",
    links: [{ label: "Cloud & platform", href: serviceLinks.cloud.href }],
  },
];

export default function ProductLifecycle() {
  return (
    <ol role="list" className="relative grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {phases.map(({ title, icon: Icon, text, links }, index) => (
        <li key={title} className="relative min-w-0 border-b border-primary/10 pb-4 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0">
          <div className="relative flex items-center gap-2.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f3e9f0] text-secondary">
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
            </span>
            <span className="text-xs font-semibold tabular-nums text-secondary" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="hidden h-px flex-1 bg-primary/15 xl:block" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-sm font-semibold leading-snug text-primary">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {links.map(({ label, href }) => (
              <Link key={href} href={href} className="inline-flex items-center gap-1 rounded-sm py-1 text-xs font-semibold text-secondary underline-offset-4 hover:underline">
                {label} <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
