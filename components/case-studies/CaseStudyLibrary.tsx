import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { resourceLinks } from "@/lib/resource-navigation";
import { siteConfig } from "@/lib/site-config";
import StudyExplorer from "./StudyExplorer";

export default function CaseStudyLibrary() {
  // Only send the searchable summaries to the interactive grid.
  const cards = caseStudyDetails.map(({ slug, anchor, topic, category, title, summary, heroImage, photoAlt, tools }) => ({
    href: `${studiesPath}/${slug}`, anchor, topic, category, title, summary, heroImage, photoAlt, tools,
  }));
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: siteConfig.url + studiesPath,
    name: "Engineering case studies",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: cards.length,
      itemListElement: cards.map(({ title, href, heroImage }, index) => ({
        "@type": "ListItem", position: index + 1, name: title,
        url: siteConfig.url + href, image: siteConfig.url + heroImage,
      })),
    },
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <header>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-primary sm:text-5xl lg:text-[3.4rem]">
            Engineering case studies
          </h1>
          <nav aria-label="Resource categories" className="hidden items-center gap-5 text-xs font-medium text-muted xl:flex">
            {resourceLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={href === studiesPath ? "page" : undefined}
                className="border-b-2 border-transparent py-2 transition-colors hover:text-secondary aria-[current=page]:border-secondary aria-[current=page]:text-secondary">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          How Elevro builds, releases and tests connected products, from embedded firmware to cloud services.
        </p>
      </header>

      <StudyExplorer cards={cards} />

      <section className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-primary/15 pt-9">
        <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Working on a similar product?</h2>
        <Link href="/contact-us" className="inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3 font-semibold text-white transition hover:bg-primary">
          Talk to Elevro <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
