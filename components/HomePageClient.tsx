"use client";

import { useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
// 1. Add these icons in your lucide-react import

import {
  ArrowDown,
  ArrowRight,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  CircuitBoard,
  Globe,
  Layers3,
  CloudCog,
  Cpu,
  FileText,
  HeartPulse,
  House,
  Rocket,
  ShoppingCart,
  Car,
  Smartphone,
} from "lucide-react";
import ProductEngineeringHero from "@/components/ProductEngineeringHero";
import ContentDetails from "@/components/ContentDetails";
import { fadeUp } from "@/lib/animation-variants";

const services = [
  {
    title: "Product Architecture & Prototyping",
    href: "/services/product-enablement",
    linkLabel: "Product Enablement",
    icon: Layers3,
    text: "Conceptualization, technology selection, solution architecture, PoC and prototype development.",
  },
  {
    title: "Embedded, IoT & Wireless",
    href: "/services/digital-engineering",
    linkLabel: "Digital Engineering",
    icon: CircuitBoard,
    text: "Hardware, firmware, connected devices, industrial IoT, audio systems, BLE, Wi-Fi, Matter and LoRaWAN.",
  },
  {
    title: "Enterprise Web & Platforms",
    href: "/services/digital-engineering",
    linkLabel: "Digital Engineering",
    icon: Globe,
    text: "Scalable web applications, enterprise platforms, backend systems, data and APIs.",
  },
  {
    title: "Mobile Application Engineering",
    href: "/services/digital-engineering",
    linkLabel: "Digital Engineering",
    icon: Smartphone,
    text: "End-to-end iOS, Android and connected mobile application development and integration.",
  },
  {
    title: "Cloud Engineering & CloudOps",
    href: "/services/cloud-engineering",
    linkLabel: "Cloud Engineering",
    icon: CloudCog,
    text: "Secure cloud architecture, infrastructure automation, observability and scalable platform operations.",
  },
  {
    title: "Artificial Intelligence",
    href: "/services/artificial-intelligence",
    linkLabel: "AI Engineering",
    icon: BrainCircuit,
    text: "Intelligent products, AI/ML integration, generative AI, predictive insights and engineering automation.",
  },
  {
    title: "Intelligent Quality Engineering",
    href: "/services/intelligent-quality-engineering",
    linkLabel: "Quality Engineering",
    icon: ShieldCheck,
    text: "AI-powered testing, automation frameworks, hardware and software validation, and release confidence.",
  },
  {
    title: "DevOps & Product Enablement",
    href: "/services/product-enablement",
    linkLabel: "Product Enablement",
    icon: Rocket,
    text: "CI/CD, QAOps, DevSecOps, AIOps and release engineering for production-ready products.",
  },
];

const industries = [
  {
    title: "Consumer Electronics",
    icon: Smartphone,
    text: "Design, develop and validate smart devices, embedded firmware, wireless connectivity, mobile apps and cloud integrations.",
  },
  {
    title: "Healthcare & MedTech",
    icon: HeartPulse,
    text: "Engineer connected health devices, healthcare platforms, APIs and secure data workflows with quality built in.",
  },
  {
    title: "eCommerce & Retail",
    icon: ShoppingCart,
    text: "Build and validate commerce platforms across catalog, pricing, inventory, checkout, orders and backend systems.",
  },
  {
    title: "Automotive & Infotainment",
    icon: Car,
    text: "Engineer and validate infotainment, Android Auto, AAOS, vehicle interfaces, connectivity and in-car experiences.",
  },
  {
    title: "Smart Home, IoT & Matter",
    icon: House,
    text: "Develop and validate connected devices, Matter ecosystems, BLE/Wi-Fi firmware, hubs, mobile apps and interoperability.",
  },
  {
    title: "Cloud & SaaS Platforms",
    icon: CloudCog,
    text: "Build scalable SaaS platforms, frontends, backends and APIs with security, performance, CI/CD and release readiness.",
  },
];
export type HomeBlogPreview = {
  title: string;
  href: string;
  publishedAt: string;
  excerpt: string;
};

const stats = [
  ["5+", "Core service pillars"],
  ["2x", "Faster quality cycles"],
  ["40%", "Lower manual effort target"],
  ["24/7", "Cloud-native reliability mindset"],
];

const clients = [
  "AI Labs",
  "FinEdge",
  "CloudWorks",
  "Medix",
  "RetailOps",
  "DataGrid",
  "Nexora",
  "QualifyX",
];

export default function HomePageClient({ latestBlogs }: { latestBlogs: HomeBlogPreview[] }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      {
        const entrance = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.65 } });
        entrance.from(".nav-animate", { y: -12, opacity: 0 }, 0);
        entrance.from(".hero-copy > *", {
          y: 18,
          opacity: 0,
          stagger: 0.055,
          clearProps: "transform,opacity",
        }, 0.06);
        entrance.from(".hero-visual", {
          y: 12,
          opacity: 0,
          clearProps: "transform,opacity",
        }, 0.12);
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".stack-card").forEach((card) => {
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.42,
          y: -64,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 28%",
            end: "bottom 20%",
            scrub: true,
          },
        });

        gsap.fromTo(
          card,
          {
            rotateX: 6,
            transformPerspective: 1200,
          },
          {
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 28%",
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.2);

        gsap.to(el, {
          y: () => window.innerHeight * speed,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });


    });

    return () => media.revert();
  }, []);

  return (
    <main className="home-page min-h-screen min-w-0 w-full flex flex-col text-body">
      <Hero />
      <Services />
      <Evolution />
      <Industries />
      <Resources blogs={latestBlogs} />
      <About />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="hero-parallax hero-soft-bg relative min-w-0 w-full overflow-hidden px-4 flex flex-col items-center justify-center pt-28 pb-10 sm:pb-14 lg:pt-32 lg:pb-16 lg:px-8"
    >
      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-center gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        {/* Hero Text Content Container */}
        <div
          className="hero-copy mx-auto w-full min-w-0 max-w-3xl text-center lg:mx-0 lg:text-left flex flex-col items-center lg:items-start"
        >
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/12 bg-primary/[0.07] px-3 py-2 text-xs font-normal text-body sm:px-4 sm:text-sm backdrop-blur">
            <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" />
            AI-led engineering for modern enterprises
          </div>

          <h1 className="max-w-full text-[clamp(1.85rem,8.3vw,2.35rem)] font-medium leading-tight tracking-[-0.04em] text-primary sm:text-[2.65rem] md:text-5xl xl:text-6xl">
            AI-Powered Product{" "}
            <span className="soft-gradient-text font-medium block sm:inline">
              Engineering Company
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-body md:text-lg">From concept to production — embedded, IoT, mobile, web and cloud.</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-body sm:text-base">We take end-to-end ownership of product engineering—from conceptualization, architecture, and development to AI-powered Quality Engineering, test automation, DevOps, CloudOps, and release enablement—delivering intelligent, scalable, and reliable products across the entire product lifecycle.</p>

          <div className="mt-8 flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <Link
              href="/contact-us"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand shadow-soft transition hover:-translate-y-0.5 hover:bg-primary"
            >
              Discuss Your Roadmap
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-primary/[0.14] bg-primary/[0.04] px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-primary/[0.1]"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Product engineering ecosystem: crisp SVG and CSS motion, no WebGL canvas. */}
        <div className="hero-visual relative mx-auto w-full max-w-[660px] min-w-0 [container-type:inline-size]">
          <ProductEngineeringHero />
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  return (
    <section className="relative border-y border-primary/10 bg-surface py-6">
      <div className="mx-auto mb-4 max-w-7xl px-4 text-sm uppercase tracking-[0.32em] text-body md:px-8">
        Trusted Delivery Mindset through IOT, Embedded, Cloud and End to End AI
        Teams.
      </div>
      <div className="overflow-hidden whitespace-nowrap">
        <div className="marquee inline-flex gap-4 pr-4">
          {[...clients, ...clients].map((client, index) => (
            <span
              key={`${client}-${index}`}
              className="rounded-full border border-primary/10 bg-primary/[0.05] px-8 py-3 text-sm font-bold text-body"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" aria-labelledby="engineering-capabilities-heading" className="soft-section px-4 py-12 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="reveal max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
            Our Engineering Capabilities
          </p>
          <h2 id="engineering-capabilities-heading" className="text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl md:text-4xl">
            End-to-end product engineering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
            From concept and architecture to development, validation and production, we bring together the expertise required to deliver complete products.
          </p>
        </header>
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, href, linkLabel, icon: Icon, text }, index) => (
            <motion.article
              data-home-reveal
              key={title}
              variants={fadeUp}
              initial={false}
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.055, duration: 0.45 }}
              whileHover={{ y: -3 }}
              className="clean-card group relative flex h-full min-w-0 flex-col rounded-2xl border border-primary/10 bg-white p-5"
            >
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-secondary/10 bg-secondary/[0.12] text-primary" aria-hidden="true">
                <Icon className="h-7 w-7" strokeWidth={1.65} />
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-tight tracking-tight text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
              <Link
                href={href}
                aria-label={`Explore ${title} — ${linkLabel} services`}
                className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm font-semibold text-primary transition-colors hover:text-secondary"
              >
                {linkLabel} <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const lifecycleStages = [
  {
    title: "Conceptualize & Architect",
    text: "Define product requirements, architecture, technology choices and proof of concept.",
    icon: Lightbulb,
    capabilities: ["Product Architecture & Prototyping"],
  },
  {
    title: "Design & Develop",
    text: "Engineer hardware, firmware, applications, APIs and cloud platforms.",
    icon: Cpu,
    capabilities: ["Embedded, IoT & Wireless Engineering", "Web, Mobile & Cloud Development"],
  },
  {
    title: "Validate & Release",
    text: "Integrate AI-powered quality engineering, test automation, CI/CD and production readiness.",
    icon: ShieldCheck,
    capabilities: ["AI, Quality Engineering & DevOps"],
  },
  {
    title: "Operate & Scale",
    text: "Enable reliable CloudOps, monitoring and continuous product evolution.",
    icon: TrendingUp,
    capabilities: ["CloudOps & Continuous Improvement"],
  },
];

function Evolution() {
  return (
    <section aria-labelledby="product-lifecycle-heading" className="soft-section relative px-4 py-12 md:px-8">
      <div className="reveal surface-panel mx-auto w-full min-w-0 max-w-7xl rounded-4xl border border-primary/10 p-5 shadow-soft sm:p-8 md:p-12">
        <header className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
            Elevro — Complete Product Engineering
          </p>
          <h2 id="product-lifecycle-heading" className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            From product concept to production.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
            Elevro takes ownership of product architecture, development, integration, AI-powered quality engineering, automation, CI/CD and cloud operations—from firmware and connected devices to applications, APIs and cloud platforms.
          </p>
        </header>
        <ol className="mt-8 grid min-w-0 list-none grid-cols-1 gap-7 lg:grid-cols-4">
          {lifecycleStages.map(({ title, text, icon: Icon, capabilities }, index) => (
            <li key={title} className="relative min-w-0">
              <motion.div
                data-home-reveal
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="flex h-full min-w-0 flex-col rounded-2xl border border-primary/10 bg-white p-4 sm:p-5"
              >
                <div className="flex items-start gap-4 lg:flex-col lg:gap-4">
                  <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-secondary/15 bg-secondary/10 text-primary" aria-hidden="true">
                    <svg viewBox="0 0 64 64" className="pointer-events-none absolute inset-0 h-full w-full text-secondary opacity-25" fill="none" aria-hidden="true">
                      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeDasharray="2 5" />
                      <path d="M8 32h8m32 0h8M32 8v8m0 32v8" stroke="currentColor" strokeLinecap="round" />
                    </svg>
                    <Icon className="relative h-8 w-8" strokeWidth={1.65} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-primary">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${title} capabilities`}>
                    {capabilities.map((capability) => (
                      <li key={capability} className="rounded-lg bg-primary/[0.05] px-2.5 py-1.5 text-xs leading-snug text-body">{capability}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
              {index < lifecycleStages.length - 1 && (
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 left-1/2 z-10 grid h-7 w-7 -translate-x-1/2 place-items-center text-secondary lg:-right-7 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0">
                  <ArrowDown className="h-5 w-5 lg:hidden" strokeWidth={1.7} />
                  <ArrowRight className="hidden h-5 w-5 lg:block" strokeWidth={1.7} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Resources({ blogs }: { blogs: HomeBlogPreview[] }) {
  return (
    <section
      id="resources"
      className="soft-section relative overflow-hidden px-4 py-12 md:px-8"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Resources"
          title="Engineering insights for modern product teams."
          text="Explore practical engineering insights across product architecture, connected technologies, AI, automation and modern software delivery."
        />
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((resource, index) => (
            <motion.article
              data-home-reveal
              key={resource.href}
              variants={fadeUp}
              initial={false}
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.07, duration: 0.55 }}
              whileHover={{ y: -3 }}
              className="clean-card group relative min-w-0 rounded-2xl border border-primary/10 bg-white p-5"
            >
              
              <div className="relative flex h-full flex-col items-start gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary/[0.14] px-4 py-2 text-sm font-bold text-primary">
                  <FileText className="h-4 w-4" /> Blog
                </span>
                <p className="text-sm text-body">{resource.publishedAt}</p>
                <h3 className="text-lg font-semibold leading-snug">
                  <Link href={resource.href} className="transition hover:text-primary">{resource.title}</Link>
                </h3>
                <p className="text-sm leading-relaxed text-body">{resource.excerpt}</p>

                <Link
                  href={resource.href}
                  aria-label={`Read ${resource.title}`}
                  className="mt-auto inline-flex items-center gap-2 pt-2 font-bold"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/resources/blogs" className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.05] px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary/[0.1]">
            View All Blogs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-4 py-12 md:px-8">
      <div className="reveal surface-panel mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 gap-8 rounded-4xl border border-primary/10 p-5 shadow-soft sm:p-8 md:p-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-secondary">
            About Us
          </p>
          <h2 className="text-3xl leading-tight font-medium sm:text-4xl md:text-5xl">
            Product architects, engineers and AI specialists under one roof.
          </h2>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [
              "Overview",
              "An engineering partner owning products from concept to production.",
            ],
            [
              "Careers",
              "Build with teams solving complex product engineering challenges.",
              "https://www.elevro.com/careers",
            ],
            [
              "Partnerships",
              "Co-create products, engineering solutions and technology integrations.",
            ],
          ].map(([title, text, href]) => (
            <Link
              key={title}
              href={href ?? `/about-us`}
              className="rounded-3xl bg-primary/[0.05] p-6 transition hover:bg-secondary/[0.14]"
            >
              <BriefcaseBusiness className="mb-3 h-6 w-6 text-secondary" />
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-body">{text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-4 pb-24 md:px-8">
      <div className="reveal relative mx-auto w-full min-w-0 max-w-7xl overflow-hidden rounded-4xl brand-panel p-5 shadow-soft sm:p-8 md:p-14">
        {/* Subtle background glow element to draw the eyes downward */}
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-primary/[0.1] blur-3xl lg:animate-pulse motion-reduce:!animate-none" />

        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:leading-tight">
            Build intelligent, scalable products with confidence—from concept to production.
          </h2>

          <ContentDetails label="Discuss your requirements">
            <p className="text-sm leading-relaxed text-body">
              Share your product vision or engineering challenge. Let&apos;s build the right solution together.
            </p>
          </ContentDetails>

          {/* Enhanced Interactive Contact Us Button */}
          <motion.div
            data-home-reveal
            className="mt-8 inline-block max-w-full"
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.a
              href="/contact-us"
              className="relative inline-flex max-w-full items-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-primary via-secondary to-primary px-6 sm:px-8 py-4.5 font-medium text-on-brand shadow-xl backdrop-blur-sm"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 20px 40px rgba(255, 255, 255, 0.25)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              {/* Shimmer linear highlights sliding across the background */}
              <motion.span
                className="absolute inset-0 hidden w-[200%] -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent"
                animate={{ x: ["0%", "100%"] }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 2.5,
                }}
              />

              <span className="relative z-10 flex items-center gap-2">
                Contact Us
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowRight className="h-4 w-4 stroke-[3px]" />
                </motion.span>
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="reveal max-w-3xl">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-secondary">
        {eyebrow}
      </p>

      <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-primary md:text-4xl">
        {title}
      </h2>

      <ContentDetails label="Overview"><p>{text}</p></ContentDetails>
    </div>
  );
}

function Industries() {
  return (
    <section
      id="industries"
      className="soft-section relative overflow-hidden px-4 py-12 md:py-16 md:px-8"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="End-to-end engineering across connected, digital and cloud-native products."
          text="Elevro brings product development, system integration, AI, quality engineering, automation and DevOps expertise to complex industry-specific products."
        />

        <motion.div
          data-home-reveal
          initial={false}
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.09,
              },
            },
          }}
          className="mt-6 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3"
        >
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                data-home-reveal
                key={industry.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 44,
                    scale: 0.97,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  },
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -10,
                  scale: 1.015,
                }}
                className="clean-card group relative min-w-0 rounded-2xl border border-primary/10 bg-white p-5 sm:p-6"
              >
                

                <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-5">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/[0.14] text-primary">
                      <Icon className="h-6 w-6" />
                    </span>

                    <span className="text-xs font-semibold text-secondary">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.02em] text-primary">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{industry.text}</p>


                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          data-home-reveal
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="surface-panel mt-6 grid min-w-0 grid-cols-1 gap-8 rounded-4xl border border-primary/10 p-5 shadow-soft sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-10"
        >
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-secondary">
              Section Overview
            </p>

            <h3 className="text-xl font-semibold tracking-tight text-primary md:text-2xl">
              Conceptualize, build, validate and scale with confidence.
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Product architecture & development",
              "Connected & cloud-native systems",
              "System integration & validation",
              "Production readiness & scale",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-primary/[0.05] p-4 text-body"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
