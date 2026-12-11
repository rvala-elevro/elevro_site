// app/contact-us/page.tsx

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageBlocks";
import ContactForm from "@/components/ContactForm";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Contact Us | Elevro",
  description:
    "Talk to Elevro about end-to-end product engineering, from strategy and design to web, mobile, embedded, cloud, AI, test automation and release.",

  alternates: {
    canonical: "/contact-us",
  },

  openGraph: {
    title: "Contact Us | Elevro",
    description:
      "Talk to Elevro about end-to-end product engineering, from strategy and design to web, mobile, embedded, cloud, AI, test automation and release.",
    url: "https://www.elevro.com/contact-us",
    siteName: "Elevro",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Elevro",
    description:
      "Talk to Elevro about end-to-end product engineering, from strategy and design to web, mobile, embedded, cloud, AI, test automation and release.",
    images: ["/og-image.png"],
  },
};

const locations = [
  {
    title: "Elevro Solutions Pvt. Ltd",
    city: "Ahmedabad, India",
    image: "/ahmedabad.png",
    address: [
      "D-505, Swati Clover,",
      "Nr. Shilaj Circle,",
      "Thaltej Shilaj Rd.",
      "Thaltej, Ahmedabad - 380059",
    ],
    directionUrl: "https://maps.app.goo.gl/tF8VZQy6wxpPEJfj7",
  },
  {
    title: "Elevro Solutions Inc.",
    city: "Austin, Texas, USA",
    image: "/texas.png",
    address: ["5900 Balcones Drive STE 100", "Austin", "TX - 78731"],
  },
];

export default function ContactUsPage() {
  return (
    <main className="min-h-screen overflow-hidden text-body">
      <PageHero
        eyebrow="Contact Us"
        title="Let’s discuss your product."
        text="Tell us what you’re building and where you need engineering support."
      />

      <section className="soft-section relative overflow-hidden px-4 py-10 md:px-8 md:py-16">
        <div className="relative z-10 mx-auto grid max-w-7xl min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start">
          <div>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight text-primary">Send us a message</h2>
            <ContactForm />
          </div>
          <div className="grid gap-6">
            {locations.map((location, index) => (
              <LocationCard
                key={location.city}
                location={location}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function LocationCard({
  location,
  index,
}: {
  location: {
    title: string;
    city: string;
    image: string;
    address: string[];
    directionUrl?: string;
  };
  index: number;
}) {
  return (
    <Card index={index} isNotHover>
      <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-primary/10 bg-white">
        <Image
          src={location.image}
          alt={`${location.city} office illustration`}
          fill
          loading="lazy"
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 45vw"
        />
      </div>

      <div className="relative z-10 pt-2">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-lg border border-primary/10 bg-primary/[0.05] px-3 py-2 text-xs font-medium tracking-wide text-secondary">
            <MapPin className="h-4 w-4" />
            {location.city}
          </span>

          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-secondary/[0.14] text-primary">
            <Building2 className="h-5 w-5" />
          </span>
        </div>

        <h2 className="text-xl font-semibold tracking-[-0.02em] text-primary md:text-2xl">
          {location.title}
        </h2>

        <div className="mt-2 text-sm leading-relaxed text-body">
          {location.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {location.directionUrl ? (
          <Link
            href={location.directionUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-on-brand shadow-soft transition hover:-translate-y-0.5 hover:bg-primary"
          >
            Get Directions
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
