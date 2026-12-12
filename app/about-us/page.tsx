import type { Metadata } from "next";
import AboutOverviewContent from "@/components/AboutOverview";
import { CompanyStory } from "@/components/CompanyCulture";
import ProductLifecycle from "@/components/ProductLifecycle";
import ServiceOfferingGrid from "@/components/ServiceOfferingGrid";
import { founderProfile } from "@/lib/founder-profile";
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

export default async function AboutPage() {
  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/about-us#founder`,
    name: founderProfile.name,
    jobTitle: founderProfile.role,
    description: founderProfile.bio,
    url: `${siteConfig.url}/about-us#founder`,
    sameAs: [founderProfile.linkedin],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema).replace(/</g, "\\u003c") }}
      />
      <AboutOverviewContent
        story={<CompanyStory />}
        offerings={<ServiceOfferingGrid />}
        lifecycle={<ProductLifecycle showNumbers={false} />}
      />
    </>
  );
}
