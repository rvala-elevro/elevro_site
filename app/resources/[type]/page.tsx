import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resourceGroups } from "@/lib/elevro-data";
import Link from "next/link";
import Image from "next/image";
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
  const items = resourceGroups[resourceType].map((item) => ({
    ...item,
    detail: resourceDetails.find((resource) => resource.type === resourceType && resource.title === item.title),
  }));

  return (
    <main className="min-h-screen px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">{labels[resourceType]}</h1>
          <nav aria-label="Resource categories" className="mt-5 flex flex-wrap gap-2">
            {Object.entries(labels).map(([slug, label]) => (
              <Link
                key={slug}
                href={`/resources/${slug}`}
                aria-current={resourceType === slug ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-full border border-primary/15 px-4 text-sm font-semibold text-primary hover:bg-surface aria-[current=page]:border-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-on-brand"
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(({ title, summary, icon: Icon, detail }) => (
            <article
              key={title}
              id={resourceType === "case-studies" ? (detail?.slug === "ble-module-sdk-validation" ? "fda-approved-ble-module-sdk-validation" : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")) : undefined}
              className="relative flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-primary/10 bg-white"
            >
              {detail?.heroImage ? (
                <div className="relative aspect-[16/8] overflow-hidden rounded-t-2xl bg-surface">
                  <Image src={detail.heroImage} alt={detail.heroImageAlt ?? title} fill sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw" className="object-cover" />
                </div>
              ) : (
                <span className="m-4 mb-0 grid size-12 place-items-center rounded-xl bg-secondary/10 text-secondary">
                  <Icon size={24} aria-hidden="true" />
                </span>
              )}
              <div className="flex items-start gap-3 p-4 sm:p-5">
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold leading-snug text-primary">
                    {detail ? (
                      <Link href={`/resources/${resourceType}/${detail.slug}`} prefetch={false} className="underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:underline">
                        {title}
                      </Link>
                    ) : title}
                  </h2>
                  {!detail && <p className="mt-2 text-sm text-body">{summary}</p>}
                </div>
                {detail && <ArrowRight size={19} className="mt-1 shrink-0 text-secondary" aria-hidden="true" />}
              </div>
            </article>
          ))}
        </div>
        <DescriptionIndex items={items.filter(({ detail }) => detail).map(({ title, summary }) => ({ title, text: summary }))} label="Resource summaries" />
      </div>
    </main>
  );
}
