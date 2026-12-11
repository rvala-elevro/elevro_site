"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { fetchPublicOpenings, type CareerOpening } from "@/lib/careers";

export default function CareerOpenings() {
  const [openings, setOpenings] = useState<CareerOpening[] | "unavailable" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadOpenings() {
      try {
        const response = await fetch("/api/careers", { signal: controller.signal });
        if (!response.ok) throw new Error("Cannot load openings");
        const jobs = await response.json() as CareerOpening[];
        if (!controller.signal.aborted) setOpenings(jobs);
      } catch {
        if (controller.signal.aborted) return;
        try {
          const jobs = await fetchPublicOpenings(AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)]));
          if (!controller.signal.aborted) setOpenings(jobs);
        } catch {
          if (!controller.signal.aborted) setOpenings("unavailable");
        }
      }
    }
    void loadOpenings();
    return () => controller.abort();
  }, []);

  if (!openings || openings === "unavailable" || openings.length === 0) {
    return (
      <p role="status" className="rounded-xl bg-surface px-4 py-4 text-sm leading-relaxed text-body">
        {!openings
          ? "Loading open positions…"
          : openings === "unavailable"
            ? "Live listings are temporarily unavailable here. Check the Keka careers portal for current openings."
            : "There are no open positions at the moment."}
      </p>
    );
  }

  return (
    <ul role="list" className="divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-white">
      {openings.map(({ title, href, locations, experience, employment }) => (
        <li key={href} className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-5 sm:items-center sm:p-6">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-snug text-primary">
              <a href={href} className="underline-offset-4 after:absolute after:inset-0 hover:underline">{title}</a>
            </h3>
            <ul role="list" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              {locations.length > 0 && (
                <li className="inline-flex items-center gap-2"><MapPin size={16} className="shrink-0" aria-hidden="true" />{locations.join(" · ")}</li>
              )}
              {employment && <li className="inline-flex items-center gap-2"><BriefcaseBusiness size={16} className="shrink-0" aria-hidden="true" />{employment}</li>}
              {experience && <li>{experience}</li>}
            </ul>
          </div>
          <ArrowUpRight size={21} className="mt-0.5 text-secondary sm:mt-0" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
