import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resourceGroups } from "@/lib/elevro-data";
import Card from "@/components/Card";
import Link from "next/link";
import Image from "next/image";
import ContentDetails from "@/components/ContentDetails";
import DescriptionIndex from "@/components/DescriptionIndex";
import { resourceDetails } from "@/lib/resource-details";
import { ArrowRight } from "lucide-react";

const labels = {
  blogs: "Blogs",
  whitepapers: "Whitepapers",
  "case-studies": "Case Studies",
} as const;

const resourceSeo = {
  blogs: {
    title: "Engineering Insights & Blogs | Elevro",
    description:
      "Explore Elevro insights on product engineering, quality engineering, AI, embedded systems, DevOps, cloud engineering and intelligent automation.",
  },

  whitepapers: {
    title: "Engineering Whitepapers | Elevro",
    description:
      "Explore Elevro whitepapers covering product engineering, quality engineering, AI, automation, cloud, DevOps and connected products.",
  },

  "case-studies": {
    title: "Engineering Case Studies | Elevro",
    description:
      "Explore Elevro case studies across product engineering, quality automation, embedded systems, IoT, cloud engineering and DevOps.",
  },
} as const;

type ResourceType = keyof typeof resourceGroups;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(resourceGroups).map((type) => ({
    type,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;

  if (!Object.prototype.hasOwnProperty.call(resourceGroups, type)) {
    notFound();
  }

  const resourceType = type as ResourceType;
  const seo = resourceSeo[resourceType];

  return {
    title: seo.title,
    description: seo.description,

    alternates: {
      canonical: `/resources/${type}`,
    },

    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://www.elevro.com/resources/${type}`,
      siteName: "Elevro",
      type: "website",
      images: ["/og-image.png"],
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ResourceTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!Object.prototype.hasOwnProperty.call(resourceGroups, type)) notFound();
  const resourceType = type as ResourceType;
  const items = resourceGroups[resourceType];

  return (
    <main className="soft-section min-h-screen px-4 pb-12 pt-28 md:px-8 md:pb-20 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Resources</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-primary md:text-5xl">{labels[resourceType]}</h1>
          <ContentDetails label="Overview"><p>{resourceSeo[resourceType].description}</p></ContentDetails>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;
            
            const detail = resourceDetails.find(
              (resource) =>
                resource.type === type && resource.title === item.title,
            );

            const content = (
              <article
                id={type === "case-studies" ? (detail?.slug === "ble-module-sdk-validation" ? "fda-approved-ble-module-sdk-validation" : item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) : undefined}
                className="flex h-full scroll-mt-28 flex-col"
              >
                {detail?.heroImage ? (
                  <div className="relative mb-3 aspect-[16/9] overflow-hidden rounded-xl border border-primary/8 bg-surface">
                    <Image src={detail.heroImage} alt={detail.heroImageAlt ?? item.title} fill sizes="(max-width: 640px) 90vw, (max-width: 1279px) 45vw, 30vw" className="object-cover" />
                  </div>
                ) : (
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary/10 text-secondary">
                    <Icon className="h-6 w-6" />
                  </span>
                )}

                <h2 className="mt-3 text-xl font-semibold leading-snug text-primary">
                  {item.title}
                </h2>

                {(!detail || type === "case-studies" || type === "blogs") && <p className="mt-2 text-sm leading-relaxed text-body">{item.summary}</p>}

                {detail && (
                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition group-hover:text-primary">
                      {type === "blogs"
                        ? "Read Insight"
                        : type === "whitepapers"
                          ? "View Whitepaper"
                          : "View Case Study"}

                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                )}
              </article>
            );

            return (
              <Card index={index} key={`${item.title}-${index}`}>
                {detail ? (
                  <Link
                    href={`/resources/${type}/${detail.slug}`}
                    className="group block h-full"
                    aria-label={`Read ${item.title}`}
                  >
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </Card>
            );
          })}
        </div>
        {type === "whitepapers" && <DescriptionIndex items={items.filter(item => resourceDetails.some(resource => resource.type === type && resource.title === item.title)).map(({title,summary}) => ({title,text:summary}))} label="Resource summaries" />}
      </div>
    </main>
  );
}
