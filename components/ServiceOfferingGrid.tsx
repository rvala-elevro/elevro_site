import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceLinks, serviceOfferings, type ServiceSlug } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";

const iconColors: Record<ServiceSlug, string> = {
  [serviceLinks.strategy.slug]: "bg-[#f3e7ef] text-[#743454]",
  [serviceLinks.digital.slug]: "bg-[#eaf0fa] text-[#35527e]",
  [serviceLinks.hardware.slug]: "bg-[#f6eedc] text-[#77511d]",
  [serviceLinks.embedded.slug]: "bg-[#e9f4ef] text-[#28604e]",
  [serviceLinks.ai.slug]: "bg-[#efe8fa] text-[#62428b]",
  [serviceLinks.quality.slug]: "bg-[#e8f3f1] text-[#206455]",
  [serviceLinks.delivery.slug]: "bg-[#f8ece3] text-[#844722]",
  [serviceLinks.cloud.slug]: "bg-[#e6f1fa] text-[#2c5a7f]",
};

const tiles = serviceOfferings.map(({ slug, label, href }) => ({
  slug,
  label,
  href,
  icon: serviceDetails[slug].icon,
  caption: serviceDetails[slug].highlights.slice(0, 2).join(" · "),
  iconColor: iconColors[slug],
}));

export default function ServiceOfferingGrid({ descriptions }: { descriptions?: Record<ServiceSlug, string> }) {
  return (
    <ul role="list" className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map(({ slug, label, href, icon: Icon, caption, iconColor }) => (
        <li
          key={href}
          className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-2xl border border-primary/12 bg-white p-4 transition-colors hover:bg-surface focus-within:border-secondary/50 hover:border-secondary/50 sm:flex sm:flex-col sm:p-5"
        >
          <div className="row-span-2 flex items-start justify-between gap-3">
            <span className={`grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14 ${iconColor}`}>
              <Icon className="size-6 sm:size-7" strokeWidth={1.65} aria-hidden="true" />
            </span>
            <ArrowUpRight className="hidden size-4 shrink-0 text-secondary sm:block" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-primary sm:mt-3">
            <Link href={href} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl">
              {label}
            </Link>
          </h3>
          <p className="mt-1.5 text-xs font-medium leading-relaxed text-muted sm:mt-2">{descriptions?.[slug] ?? caption}</p>
        </li>
      ))}
    </ul>
  );
}
