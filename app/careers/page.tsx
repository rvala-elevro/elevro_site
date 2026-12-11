import type { Metadata } from "next";
import { PageHero } from "@/components/PageBlocks";
import { ArrowUpRight } from "lucide-react";
import { WhyWorkWithElevro } from "@/components/CompanyCulture";
import CareerOpenings from "@/components/CareerOpenings";
import { careersPortalUrl } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Elevro and engineer products across web, mobile, embedded, IoT, cloud and AI, with roles in quality engineering, test automation, DevOps and CloudOps.",

  alternates: {
    canonical: "/careers",
  },

  openGraph: {
    title: "Careers | Elevro",
    description:
      "Join Elevro and engineer products across web, mobile, embedded, IoT, cloud and AI, with roles in quality engineering, test automation, DevOps and CloudOps.",
    url: "https://www.elevro.com/careers",
    siteName: "Elevro",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Careers | Elevro",
    description:
      "Join Elevro and engineer products across web, mobile, embedded, IoT, cloud and AI, with roles in quality engineering, test automation, DevOps and CloudOps.",
    images: ["/og-image.png"],
  },
};

export default function CareersPage() {
  return (
    <main className="min-h-screen overflow-hidden text-body">
      <PageHero
        eyebrow="Careers"
        title="Build products with Elevro"
        text="Work across web, mobile, embedded systems, cloud, AI, and quality engineering."
      />

      <section id="open-positions" aria-labelledby="open-positions-heading" className="scroll-mt-28 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="open-positions-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Open positions</h2>
            <a href={careersPortalUrl} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/15 px-4 text-sm font-semibold text-secondary transition-colors hover:bg-surface">
              View jobs on Keka <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <CareerOpenings />
        </div>
      </section>
      <WhyWorkWithElevro />
    </main>
  );
}
