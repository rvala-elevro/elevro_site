import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { industries } from "@/lib/elevro-data";
import styles from "./Industries.module.css";

type Scenario = {
  location: [left: number, top: number];
  products: string;
  question: string;
  approach: string;
  image?: string;
  alt: string;
};

const scenarios: Partial<Record<string, Scenario>> = {
  "consumer-electronics": {
    location: [44, 50],
    products: "Smart audio · Wearables · Wireless modules",
    question: "Will the soundbar play the right source?",
    approach:
      "We integrate audio hardware, firmware and mobile controls. When a TV turns on mid-song, we check that the soundbar switches from Bluetooth music to TV audio over HDMI eARC.",
    alt: "A phone with music controls beside a wireless soundbar and TV.",
  },
  "healthcare-medtech": {
    location: [19, 23],
    products: "Fitness wearables · Health monitors · Patient apps",
    question: "Can a fitness band track a run without a phone?",
    approach:
      "We integrate optical heart-rate sensors and accelerometers into fitness bands. Firmware records the workout offline and syncs it over Bluetooth Low Energy (BLE) when the phone is back in range.",
    image: "/industries/fitness-wearable.webp",
    alt: "A fitness watch’s optical sensor beside a phone showing heart rate and activity during a workout.",
  },
  "ecommerce-retail": {
    location: [17, 57],
    products: "Storefronts · Seller portals · Order management",
    question: "What if two shoppers want the last item?",
    approach:
      "We connect B2B and B2C storefronts to inventory APIs so only one buyer can reserve the item. We test competing orders, payment retries and cancellations against the same stock record.",
    alt: "A retailer scans a parcel beside the online store’s product catalog.",
  },
  "automotive-infotainment": {
    location: [54, 71],
    products: "Android Auto · Android Automotive OS · Vehicle interfaces",
    question: "When a call ends, does the map come back?",
    approach:
      "We integrate phone projection, in-car apps and vehicle signals. We trace calls, navigation and media across the phone and dashboard, then repeat the handoff over USB and wireless connections.",
    alt: "An incoming call appears next to a navigation map on a car dashboard.",
  },
  "smart-home-iot-matter": {
    location: [84, 39],
    products: "Smart lighting · Matter devices · Voice assistants",
    question: "Does the app know the light is on?",
    approach:
      "We build Matter firmware for Wi-Fi and Thread devices. To test recovery, we interrupt the network, turn on a lamp manually and check that every hub and app shows the change after reconnection.",
    alt: "A smart home hub and phone control the lighting in a living room.",
  },
  "cloud-saas-platforms": {
    location: [58, 12],
    products: "Enterprise SaaS · Industrial IoT · AI applications",
    question: "Can customers keep working during an upgrade?",
    approach:
      "We design web applications and versioned APIs so older clients can keep working during a rollout. Load tests, staged deployments and CloudOps monitoring help us catch slowdowns early.",
    alt: "Two colleagues reviewing a spike in a cloud application’s performance dashboard.",
  },
};

export function IndustryMap() {
  return (
    <nav aria-label="Industry pages" className="relative mx-auto w-full max-w-xl md:max-w-none print:hidden">
      <Image
        src="/industries/connected-city.webp"
        alt="A shop, clinic, cloud platform, connected car and smart home linked by circuit traces."
        width={1440}
        height={960}
        preload
        sizes="(min-width: 1344px) 662px, (min-width: 768px) 51vw, 100vw"
        className="h-auto w-full"
      />
      {industries.map(({ slug, title, href, icon: Icon }) => {
        const scenario = scenarios[slug];
        if (!scenario) return null;
        const [left, top] = scenario.location;
        return (
          <Link
            key={slug}
            href={href}
            prefetch={false}
            style={{ left: `${left}%`, top: `${top}%` }}
            className={styles.pin}
          >
            <span className={styles.marker}>
              <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className={styles.tooltip} data-align={left < 30 ? "left" : left > 70 ? "right" : "center"}>
              {title} <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </Link>
        );
      })}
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
        <legend className="sr-only">Choose an industry to explore a product scenario</legend>
        <div className={styles.explorer} style={{ "--industry-count": industries.length } as CSSProperties}>
          <h2 id="industry-expertise-heading" className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Industries we serve
          </h2>
          {industries.map(({ slug, title, href, icon: Icon, value }, index) => {
            const scenario = scenarios[slug];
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
                  {scenario && (
                    <>
                      <Image
                        src={scenario.image ?? `/industries/${slug}.webp`}
                        alt={scenario.alt}
                        width={1440}
                        height={480}
                        sizes="(min-width: 1344px) 800px, (min-width: 1024px) 59vw, 100vw"
                        className="aspect-[2.35/1] w-full rounded-2xl bg-soft object-cover sm:aspect-[3/1]"
                      />
                      <p className="mt-5 text-xs font-semibold text-balance text-secondary sm:text-base">
                        {scenario.products}
                      </p>
                    </>
                  )}
                  <h3 id={`question-${slug}`} className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-balance text-primary sm:text-3xl">
                    {scenario?.question ?? title}
                  </h3>
                  <p className="mt-2 max-w-[72ch] text-base text-body sm:text-[1.0625rem]">
                    {scenario?.approach ?? value}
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
