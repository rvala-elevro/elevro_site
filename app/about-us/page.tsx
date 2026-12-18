import type { Metadata } from "next";
import AboutOverviewContent from "@/components/AboutOverview";
import { CompanyStory } from "@/components/CompanyCulture";
import Leadership from "@/components/Leadership";
import ProductLifecycle from "@/components/ProductLifecycle";
import ServiceOfferingGrid from "@/components/ServiceOfferingGrid";
import { leaders } from "@/lib/leadership";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Elevro | Architect-Led Product Engineering",
  description:
    "Meet Elevro’s architect-led team for end-to-end product engineering across web, mobile, embedded, cloud and AI, with quality engineering built into delivery.",

  alternates: {
    canonical: "/about-us",
  },

  openGraph: {
    title: "About Elevro | Architect-Led Product Engineering",
    description:
      "Meet Elevro’s architect-led team for end-to-end product engineering across web, mobile, embedded, cloud and AI, with quality engineering built into delivery.",
    url: "https://www.elevro.com/about-us",
    siteName: "Elevro",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Elevro | Architect-Led Product Engineering",
    description:
      "Meet Elevro’s architect-led team for end-to-end product engineering across web, mobile, embedded, cloud and AI, with quality engineering built into delivery.",
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  const leadershipSchema = leaders.map(({ id, name, role, bio, background, linkedin }) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/about-us#${id}`,
    name,
    jobTitle: role,
    description: `${bio} ${background}`,
    url: `${siteConfig.url}/about-us#${id}`,
    sameAs: [linkedin],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(leadershipSchema).replace(/</g, "\\u003c") }}
      />
      <AboutOverviewContent
        leadership={<Leadership />}
        story={<CompanyStory />}
        offerings={<ServiceOfferingGrid />}
        lifecycle={<ProductLifecycle showNumbers={false} />}
      />
    </>
  );
}
