"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import type { CaseStudyDetail } from "@/lib/case-studies";

type Card = Pick<CaseStudyDetail, "anchor" | "topic" | "category" | "title" | "summary" | "heroImage" | "photoAlt" | "tools"> & { href: string };

// Treat I²C/I2C, Wi-Fi/WiFi and CI/CD/CICD as equivalent.
function normalized(text: string) {
  return text.normalize("NFKC").toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function StudyExplorer({ cards }: { cards: Card[] }) {
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const topics = [...new Set(cards.map((card) => card.topic))];
  const terms = query.trim().split(/\s+/).map(normalized).filter(Boolean);
  const matches = cards.filter((card) => {
    if (topic && card.topic !== topic) return false;
    const text = normalized([card.title, card.topic, card.category, card.summary, ...card.tools].join(" "));
    return terms.every((term) => text.includes(term));
  });

  return (
    <>
      <div className="mb-5 mt-6 flex flex-wrap items-center justify-between gap-3 sm:mb-7 sm:mt-8 [@media(scripting:none)]:hidden">
        <label className="relative w-[12.5rem] min-w-0 max-[379px]:w-full sm:w-auto sm:max-w-[17rem] sm:flex-1 min-[1150px]:hidden">
          <span className="sr-only">Filter by topic</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)}
            className="min-h-11 w-full cursor-pointer appearance-none truncate rounded-full border border-primary/20 bg-surface pl-4 pr-9 text-base font-medium text-primary">
            <option value="">All studies ({cards.length})</option>
            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-3.5 size-4 text-secondary" aria-hidden="true" />
        </label>
        <div role="group" aria-label="Filter by topic" className="hidden flex-wrap gap-2 min-[1150px]:flex">
          {["", ...topics].map((item) => (
            <button
              key={item} type="button" aria-pressed={topic === item}
              onClick={() => setTopic(item)}
              className="min-h-11 cursor-pointer rounded-full border border-primary/15 px-3.5 text-xs font-medium text-primary transition-colors hover:border-secondary/50 hover:bg-surface aria-pressed:border-secondary aria-pressed:bg-secondary aria-pressed:text-white sm:px-4"
            >
              {item || `All studies (${cards.length})`}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-primary/20 px-3 text-muted focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary sm:max-w-[19rem] sm:px-4 min-[1150px]:max-w-[17rem]">
          <Search size={18} className="shrink-0" aria-hidden="true" />
          <span className="sr-only">Search case studies by tool or topic</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search" className="w-full min-w-0 bg-transparent text-base text-body outline-none placeholder:text-muted focus-visible:outline-none" />
        </label>
      </div>

      <p role="status" className="sr-only">{matches.length} {matches.length === 1 ? "case study" : "case studies"} found</p>
      {matches.length ? (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {matches.map(({ anchor, href, title, topic, category, heroImage, photoAlt, summary, tools }, i) => (
            <article key={href} id={anchor} className="group relative flex min-w-0 scroll-mt-28 flex-col">
              <div className="overflow-hidden rounded-2xl bg-surface">
                <Image src={heroImage} width={960} height={480} alt={photoAlt}
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 1344px) 411px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="aspect-[2/1] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 text-xs font-medium text-secondary">
                {topic} <span className="text-secondary/45" aria-hidden="true">/</span> <span className="text-muted">{category}</span>
              </p>
              <h2 className="mt-2 flex items-start justify-between gap-3 text-[1.4rem] font-semibold leading-[1.23] tracking-[-.03em] text-primary group-hover:text-secondary lg:text-2xl">
                <Link href={href} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-secondary">
                  {title}
                </Link>
                <ArrowUpRight className="mt-0.5 size-6 shrink-0 text-secondary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
              </h2>
              <p className="mb-4 mt-2.5 text-base leading-relaxed text-muted">{summary}</p>
              <p className="mt-auto border-t border-primary/10 pt-3 text-xs font-medium text-primary">{tools.slice(0, 3).join("  ·  ")}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-surface px-6 py-12 text-center">
          <h2 className="text-xl font-semibold text-primary">No studies match those filters</h2>
          <button type="button" onClick={() => { setTopic(""); setQuery(""); }} className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-secondary hover:underline">
            <X size={17} aria-hidden="true" /> Clear filters
          </button>
        </div>
      )}
    </>
  );
}
