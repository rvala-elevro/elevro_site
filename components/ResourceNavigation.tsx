import Link from "next/link";
import { resourceLinks } from "@/lib/resource-navigation";

export default function ResourceNavigation({ current }: { current: string }) {
  return (
    <nav aria-label="Resource categories" className="mt-5 flex flex-wrap gap-2">
      {resourceLinks.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={current === href ? "page" : undefined}
          className="inline-flex min-h-11 items-center rounded-full border border-primary/15 px-4 text-sm font-semibold text-primary hover:bg-surface aria-[current=page]:border-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-on-brand">
          {label}
        </Link>
      ))}
    </nav>
  );
}
