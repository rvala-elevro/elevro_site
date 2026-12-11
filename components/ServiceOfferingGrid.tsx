import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceOfferings } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";

export default function ServiceOfferingGrid() {
  return (
    <ul role="list" className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {serviceOfferings.map(({ slug, label, href }) => {
        const { icon: Icon, short, highlights } = serviceDetails[slug];

        return (
          <li
            key={slug}
            className="relative flex min-w-0 flex-col rounded-2xl border border-primary/12 bg-white p-5 transition-colors focus-within:border-secondary/50 hover:border-secondary/50 hover:bg-surface sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">
                <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
            </div>
            <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-primary">
              <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl">
                {label}
              </Link>
            </h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-body">{short}</p>
            <p className="mt-3 border-t border-primary/10 pt-2.5 text-xs font-medium leading-relaxed text-secondary">
              {highlights.join(" · ")}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
