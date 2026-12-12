"use client";

import { SectionLink } from "./SectionNavigation";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { searchPages, type SearchEntry } from "@/lib/site-search";

const browseLinks = new Set(["/services", "/industries", "/resources/case-studies", "/resources/blogs", "/careers", "/contact-us"]);

export default function SiteSearch({ entries, initialQuery }: { entries: SearchEntry[]; initialQuery: string }) {
  const [input, setInput] = useState(initialQuery);
  const query = input.trim();
  const results = query ? searchPages(entries, query) : entries.filter(({ href, sectionId }) => !sectionId && browseLinks.has(href));

  return (
    <>
      <form action="/search" method="get" role="search" className="flex flex-wrap items-center gap-3">
        <label htmlFor="site-search-query" className="sr-only">Search pages, services and articles</label>
        <div className="flex min-w-48 flex-1 items-center gap-3 rounded-xl border border-primary/20 bg-white px-4 focus-within:border-secondary">
          <Search size={21} className="shrink-0 text-secondary" aria-hidden="true" />
          <input
            id="site-search-query"
            name="q"
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Search services, jobs, or articles"
            maxLength={120}
            className="min-h-13 min-w-0 flex-1 bg-transparent text-base text-primary outline-none focus-visible:outline-none"
          />
        </div>
        <button type="submit" className="min-h-13 rounded-full bg-secondary px-5 text-sm font-semibold text-on-brand hover:bg-primary">Search</button>
      </form>

      <p role="status" className="mt-8 text-sm font-semibold text-secondary">
        {query ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Browse the site"}
      </p>
      {results.length ? (
        <ul role="list" className="mt-3 divide-y divide-primary/10 border-y border-primary/10">
          {results.map(({ title, href, sectionId, category }) => (
            <li key={sectionId ?? href} className="min-w-0">
              <SectionLink href={href} sectionId={sectionId} className="flex items-center gap-4 px-2 py-4 transition-colors hover:bg-surface">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{category}</span>
                  <span className="block text-base font-semibold leading-snug text-primary">{title}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-secondary" aria-hidden="true" />
              </SectionLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-base text-body">Try a service, topic, or page name.</p>
      )}
    </>
  );
}
