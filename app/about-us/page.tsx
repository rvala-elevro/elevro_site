import type { Metadata } from "next";
import AboutOverviewContent from "@/components/AboutOverview";
import { founderProfile } from "@/lib/founder-profile";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Elevro | Product Engineering & Quality Engineering",
  description:
    "Learn about Elevro, a product engineering company delivering AI, quality engineering, digital engineering, CloudOps, DevOps, IoT and product enablement solutions.",

  alternates: {
    canonical: "/about-us",
  },

  openGraph: {
    title: "About Elevro | Product Engineering & Quality Engineering",
    description:
      "Learn about Elevro, a product engineering company delivering AI, quality engineering, digital engineering, CloudOps, DevOps, IoT and product enablement solutions.",
    url: "https://www.elevro.com/about-us",
    siteName: "Elevro",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Elevro | Product Engineering & Quality Engineering",
    description:
      "Learn about Elevro, a product engineering company delivering AI, quality engineering, digital engineering, CloudOps, DevOps, IoT and product enablement solutions.",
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
      <AboutOverviewContent />
    </>
  );
}
