import type { Metadata } from "next";
import { PageHero } from "@/components/PageBlocks";
import KekaJobsEmbed from "@/components/KekaJobsEmbed";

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
        title="Let’s build with us"
        text="Help design, build, validate and release products across web, mobile, embedded and cloud. Work alongside architects, developers, AI specialists, quality engineers and platform teams."
      />

      <section id="open-positions" className="soft-section px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto grid min-w-0 max-w-7xl gap-6">
          <KekaJobsEmbed />
        </div>
      </section>
    </main>
  );
}
