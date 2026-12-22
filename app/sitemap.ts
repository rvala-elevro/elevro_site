import type { MetadataRoute } from "next";
import { industries, resourceGroups } from "@/lib/elevro-data";
import { resourceDetails } from "@/lib/resource-details";
import { siteConfig } from "@/lib/site-config";
import { firstNote, reusableAccelerators } from "@/lib/resource-navigation";
import { serviceLinks } from "@/lib/service-catalog";

// Generate canonical URLs from page data; omit unknown modification dates.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    ...["/", "/about-us", "/careers", "/contact-us", "/services", "/industries"].map((path) => ({ url: new URL(path, siteConfig.url).href })),
    ...Object.values(serviceLinks).map(({ href }) => ({ url: new URL(href, siteConfig.url).href })),
    ...industries.map(({ slug }) => ({ url: new URL(`/industries/${slug}`, siteConfig.url).href })),
    { url: new URL(reusableAccelerators.href, siteConfig.url).href },
    { url: new URL(firstNote.href, siteConfig.url).href },
    ...Object.keys(resourceGroups).map((type) => ({ url: new URL(`/resources/${type}`, siteConfig.url).href })),
    ...resourceDetails.map(({ type, slug, dateModified, datePublished }) => {
      const lastModified = dateModified ?? datePublished;
      return {
        url: new URL(`/resources/${type}/${slug}`, siteConfig.url).href,
        ...(lastModified && Number.isFinite(Date.parse(lastModified)) ? { lastModified } : {}),
      };
    }),
  ];
  return [...new Map(pages.map((page) => [page.url, page])).values()];
}
