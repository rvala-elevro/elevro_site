import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { industries } from "@/lib/elevro-data";
import styles from "./Industries.module.css";

type IndustryOverview = {
  products: string;
  heading: string;
  description: string;
  image?: string;
  alt: string;
};

const overviews: Partial<Record<string, IndustryOverview>> = {
  "consumer-electronics": {
    products: "Wireless audio · Wearables · Connected accessories",
    heading: "How connected products evolve",
    description:
      "A connected device can stay in use for years as phones, apps and cloud services change around it. Early choices about processing power, memory and wireless connectivity shape everyday performance and what future firmware updates can add.",
    alt: "A phone with music controls beside a wireless soundbar and TV.",
  },
  "healthcare-medtech": {
    products: "Fitness wearables · Health monitors · Patient apps",
    heading: "Health and fitness data over time",
    description:
      "Integrated sensors in a fitness watch can track motion and heart rate throughout a workout. A home monitor may take just a few readings a day. How often devices sample and sync over Bluetooth Low Energy (BLE) affects both battery life and the detail an app can show.",
    image: "/industries/fitness-wearable.webp",
    alt: "A fitness watch’s optical sensor beside a phone showing heart rate and activity during a workout.",
  },
  "ecommerce-retail": {
    products: "Storefronts · Seller portals · Order management",
    heading: "How orders move across channels",
    description:
      "An order can start on a phone, ship from two warehouses and end with an in-store return. Storefronts, payment services and inventory systems each hold part of that history, often updating it at different times.",
    alt: "A retailer scans a parcel beside the online store’s product catalog.",
  },
  "automotive-infotainment": {
    products: "Android Auto · Android Automotive OS · Vehicle interfaces",
    heading: "Where the phone and the vehicle meet",
    description:
      "Navigation, music and calls can run on a connected phone or the car’s own software. Where each feature runs affects what works offline, how drivers use the vehicle’s controls and how updates reach the dashboard.",
    alt: "An incoming call appears next to a navigation map on a car dashboard.",
  },
  "smart-home-iot-matter": {
    products: "Lighting · Smart locks · Sensors · Voice assistants",
    heading: "How devices share a home",
    description:
      "A household may add devices from different manufacturers over several years. Matter helps compatible devices communicate across brands. Local controls can keep working during an internet outage, while cloud features may pause.",
    alt: "A smart home hub and phone control the lighting in a living room.",
  },
  "cloud-saas-platforms": {
    products: "Enterprise SaaS · Industrial IoT · AI applications",
    heading: "Shared infrastructure, different workloads",
    description:
      "A dashboard needs quick responses, while a data import or an AI job may run for hours. How a cloud platform allocates computing capacity across customers and workloads affects response times, operating costs and reliability.",
    alt: "Two colleagues reviewing a spike in a cloud application’s performance dashboard.",
  },
};

// Follow the artwork from left to right so keyboard focus moves in visual order.
const scenes = [
  "consumer-electronics", "cloud-saas-platforms", "healthcare-medtech",
  "ecommerce-retail", "automotive-infotainment", "smart-home-iot-matter",
];

export function IndustryShowcase() {
  return (
    <nav aria-label="Industry pages" className="relative mx-auto w-full max-w-xl md:max-w-none print:hidden">
      <Image
        src="/industries/industry-experiences.webp"
        alt="A listener wearing headphones, a cloud dashboard, a fitness watch, mobile shopping, in-car navigation and smart home controls."
        width={1536}
        height={1024}
        preload
        sizes="(min-width: 1344px) 662px, (min-width: 768px) 51vw, (min-width: 616px) 576px, calc(100vw - 40px)"
        className="h-auto w-full"
      />
      <div className="absolute inset-0 grid grid-cols-[30fr_38fr_32fr] grid-rows-2">
        {scenes.map((slug) => {
          const industry = industries.find((item) => item.slug === slug);
          if (!industry) return null;
          return (
            <Link key={slug} href={industry.href} prefetch={false} className={styles.scene}>
              <span className={styles.marker}>
                <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden="true" />
              </span>
              <span className={styles.tooltip}>{industry.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function IndustryExplorer() {
  return (
    <section
      id="industry-expertise"
      aria-labelledby="industry-expertise-heading"
      tabIndex={-1}
      className="scroll-mt-20 bg-surface px-5 py-10 outline-none sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <fieldset className="mx-auto min-w-0 max-w-7xl">
        <legend className="sr-only">Choose an industry to explore its products and engineering considerations</legend>
        <div className={styles.explorer} style={{ "--industry-count": industries.length } as CSSProperties}>
          <h2 id="industry-expertise-heading" className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Industries we serve
          </h2>
          {industries.map(({ slug, title, href, icon: Icon, value }, index) => {
            const overview = overviews[slug];
            return (
              <Fragment key={slug}>
                <input
                  type="radio"
                  name="industry"
                  id={slug}
                  aria-controls={`scenario-${slug}`}
                  defaultChecked={index === 0}
                  className="sr-only"
                />
                <label htmlFor={slug} className={styles.option}>
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                  {title}
                  <ChevronRight size={18} aria-hidden="true" />
                </label>
                <article
                  id={`scenario-${slug}`}
                  aria-labelledby={`question-${slug}`}
                  className={styles.panel}
                >
                  {overview && (
                    <>
                      <Image
                        src={overview.image ?? `/industries/${slug}.webp`}
                        alt={overview.alt}
                        width={1440}
                        height={480}
                        sizes="(min-width: 1344px) 800px, (min-width: 1024px) 59vw, 100vw"
                        className="aspect-[2.35/1] w-full rounded-2xl bg-soft object-cover sm:aspect-[3/1]"
                      />
                      <p className="mt-5 text-xs font-semibold text-balance text-secondary sm:text-base">
                        {overview.products}
                      </p>
                    </>
                  )}
                  <h3 id={`question-${slug}`} className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-balance text-primary sm:text-3xl">
                    {overview?.heading ?? title}
                  </h3>
                  <p className="mt-2 max-w-[72ch] text-base text-body sm:text-[1.0625rem]">
                    {overview?.description ?? value}
                  </p>
                  <Link href={href} prefetch={false} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline">
                    Explore {title} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </article>
              </Fragment>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
