import type { Metadata } from "next";
import SiteSearch from "@/components/SiteSearch";
import { industries } from "@/lib/elevro-data";
import { leaders } from "@/lib/leadership";
import { resourceDetails } from "@/lib/resource-details";
import { automationSections, serviceLinks, serviceOfferings } from "@/lib/service-catalog";
import { firstNote, reusableAccelerators } from "@/lib/resource-navigation";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { serviceDetails } from "@/lib/service-details";
import { seoPages } from "@/lib/site-config";
import type { SearchEntry } from "@/lib/site-search";

export const metadata: Metadata = {
  title: "Search | Elevro",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

const resourceLabels = { blogs: "Blogs", "case-studies": "Case studies", whitepapers: "Whitepapers" };

const entries: SearchEntry[] = [
  { title: "Home", href: "/", category: "Company", keywords: "AI-powered product engineering company" },
  { title: "Services", href: "/services", category: "Engineering", keywords: "end-to-end product engineering service catalog" },
  { title: "Product engineering lifecycle", href: "/services", sectionId: "lifecycle", category: "Engineering", keywords: "roadmap discovery design development validation launch release scale" },
  { title: "Industries", href: "/industries", category: "Engineering", keywords: "industries we serve" },
  { title: "About Elevro", href: "/about-us", category: "Company", keywords: "team company" },
  ...leaders.map(({ id, name, role, focus }) => ({
    title: `${name} · ${role}`,
    href: `/about-us#${id}`,
    category: "Company",
    keywords: `Elevro leadership ${id} ${focus}`,
  })),
  { title: "Company story and values", href: "/about-us#company-story", category: "Company", keywords: "culture ownership partnership people growth learning teamwork" },
  { title: "Why work with Elevro", href: "/careers#why-work-with-elevro", category: "Careers", keywords: "culture careers work teams values" },
  { title: "Careers", href: "/careers", category: "Company", keywords: "jobs hiring open positions openings roles apply Keka" },
  { title: "Contact Us", href: "/contact-us", category: "Company", keywords: "enquiry message phone email address office Ahmedabad Austin" },
  ...Object.entries(resourceLabels).map(([slug, title]) => ({ title, href: `/resources/${slug}`, category: "Resources" })),
  {
    title: firstNote.label, href: firstNote.href, category: "Resources",
    keywords: "First Note product leadership engineering business technical game play challenge concert stakeholder simulation decisions under pressure time budget customer value",
  },
  ...serviceOfferings.map(({ slug, label, href }) => {
    const { highlights, capabilities, tools } = serviceDetails[slug];
    return {
      title: label,
      href,
      category: "Services",
      keywords: [...highlights, ...capabilities.map(({ title }) => title), ...tools].join(" "),
    };
  }),
  ...serviceOfferings.map(({ slug, label, href }) => {
    const { id, title, stages } = serviceRoadmaps[slug];
    return {
      title: slug === serviceLinks.strategy.slug ? "Product strategy roadmap" : `${label} roadmap`,
      href,
      sectionId: id,
      category: "Services",
      keywords: [label, title, seoPages.services[slug].metaDescription, "technical scope outcomes tools",
        ...stages.flatMap(stage => [stage.label, stage.title, ...stage.tools])].join(" "),
    };
  }),
  {
    title: reusableAccelerators.label,
    href: reusableAccelerators.href,
    category: "Resources",
    keywords: "automation accelerators starter kits boardfarm Matter CI/CD QAOps cloud IoT regression",
  },
  {
    title: "Reusable Test Automation Framework",
    href: serviceLinks.quality.href,
    sectionId: automationSections.framework,
    category: "Quality engineering",
    keywords: "fixtures test data adapters runners test frameworks framework components",
  },
  {
    title: "Automation Across the Product",
    href: serviceLinks.quality.href,
    sectionId: automationSections.coverage,
    category: "Quality engineering",
    keywords: "coverage web mobile API embedded firmware devices wireless IoT cloud industrial automotive performance",
  },
  ...industries.map(({ title, href, whereElevroHelps, engineering }) => ({
    title,
    href,
    category: "Industries",
    keywords: [...whereElevroHelps, ...engineering].join(" "),
  })),
  ...resourceDetails.map(({ title, slug, type, category, keywords, excerpt }) => ({
    title,
    href: `/resources/${type}/${slug}`,
    category: resourceLabels[type],
    keywords: [category, excerpt, ...(keywords ?? [])].join(" "),
  })),
];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (typeof q === "string" ? q : q?.[0] ?? "").trim().slice(0, 120);
  return (
    <main className="px-4 pb-14 pt-28 sm:px-6 lg:pt-32">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-primary sm:text-5xl">Search Elevro</h1>
        <SiteSearch key={query} initialQuery={query} entries={entries} />
      </div>
    </main>
  );
}
