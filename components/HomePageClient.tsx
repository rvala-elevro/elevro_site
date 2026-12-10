import Link from "next/link";
import {
  ArrowDown, ArrowRight, Car, CloudCog, Cpu, HeartHandshake, HeartPulse, House,
  Lightbulb, ShieldCheck, ShoppingCart, Smartphone, TrendingUp, Layers3, Target,
} from "lucide-react";
import ProductEngineeringHero from "@/components/ProductEngineeringHero";
import { founderProfile } from "@/lib/founder-profile";

export type HomeBlogPreview = {
  title: string;
  href: string;
  publishedAt: string;
  excerpt: string;
};

const lifecycle = [
  {
    title: "Conceptualize & Architect",
    icon: Lightbulb,
    text: "Product strategy, architecture, technology selection, PoC & prototypes.",
    links: [{ label: "Product Enablement", href: "/services/product-enablement" }],
  },
  {
    title: "Design & Develop",
    icon: Cpu,
    text: "Hardware, firmware, embedded IoT, wireless, web, mobile & cloud.",
    links: [{ label: "Digital Engineering", href: "/services/digital-engineering" }],
  },
  {
    title: "Validate & Release",
    icon: ShieldCheck,
    text: "AI-powered QE, intelligent test automation, CI/CD & production readiness.",
    links: [
      { label: "Quality Engineering", href: "/services/intelligent-quality-engineering" },
      { label: "AI Engineering", href: "/services/artificial-intelligence" },
    ],
  },
  {
    title: "Operate & Scale",
    icon: TrendingUp,
    text: "DevOps, CloudOps, AIOps, monitoring & continuous product evolution.",
    links: [{ label: "Cloud Engineering", href: "/services/cloud-engineering" }],
  },
];

const industries = [
  { title: "Consumer Electronics", icon: Smartphone, href: "/industries/consumer-electronics", text: "Smart devices & embedded systems" },
  { title: "Healthcare & MedTech", icon: HeartPulse, href: "/industries/healthcare-medtech", text: "Connected health & medical platforms" },
  { title: "eCommerce & Retail", icon: ShoppingCart, href: "/industries/ecommerce-retail", text: "Commerce & enterprise platforms" },
  { title: "Automotive & Infotainment", icon: Car, href: "/industries/automotive-infotainment", text: "Android Auto, AAOS & connectivity" },
  { title: "Smart Home, IoT & Matter", icon: House, href: "/industries/smart-home-iot-matter", text: "BLE, Wi-Fi & connected devices" },
  { title: "Cloud & SaaS Platforms", icon: CloudCog, href: "/industries/cloud-saas-platforms", text: "Cloud-native products & APIs" },
];

const textLink = "inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-primary";
const primaryButton = "inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand transition-colors hover:bg-primary";

export default function HomePageClient({ latestBlogs }: { latestBlogs: HomeBlogPreview[] }) {
  return (
    <main className="home-page flex min-h-screen w-full min-w-0 flex-col text-body">
      <Hero />
      <ProductLifecycle />
      <ValuePositioning />
      <Industries />
      <Resources blogs={latestBlogs} />
      <Contact />
    </main>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-soft-bg w-full min-w-0 px-4 pb-9 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-32">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
        <div className="min-w-0 text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
            From concept to production
          </p>
          <h1 className="text-[clamp(1.95rem,7vw,3.65rem)] font-medium leading-[1.13] tracking-[-0.045em] text-primary">
            AI-Powered Product{" "}
            <span className="soft-gradient-text">Engineering Company</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-body sm:text-base lg:mx-0">
            We take end-to-end ownership of product engineering—from conceptualization, architecture, and development to AI-powered Quality Engineering, test automation, DevOps, CloudOps, and release enablement—delivering intelligent, scalable, and reliable products across the entire product lifecycle.
          </p>
          <p className="mt-4 text-sm font-medium text-secondary">Embedded · IoT · Mobile · Web · Cloud</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="/contact-us" className={primaryButton}>
              Discuss Your Roadmap <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="#services" className="inline-flex items-center justify-center rounded-full border border-primary/15 bg-white px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-surface">
              Explore Services
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full min-w-0 max-w-[640px] [container-type:inline-size]">
          <ProductEngineeringHero />
        </div>
      </div>
    </section>
  );
}

function ProductLifecycle() {
  return (
    <section id="services" aria-labelledby="product-lifecycle-heading" className="px-4 py-9 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-primary/10 bg-surface px-5 py-7 sm:px-8 md:px-10 md:py-10">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.17em] text-secondary">Elevro — Complete Product Engineering</p>
            <h2 id="product-lifecycle-heading" className="text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl md:text-4xl">From product concept to production.</h2>
          </div>
          <Link href="/services" className={textLink}>All services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </header>
        <ol className="mt-8 grid min-w-0 list-none grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-7">
          {lifecycle.map(({ title, icon: Icon, text, links }, index) => (
            <li key={title} className="relative min-w-0">
              <div className="relative flex h-full min-w-0 items-start gap-4 rounded-2xl border border-primary/10 bg-white p-4 lg:flex-col lg:p-5">
                <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-secondary/10 text-secondary lg:h-16 lg:w-16" aria-hidden="true">
                  <svg viewBox="0 0 64 64" className="pointer-events-none absolute inset-0 h-full w-full opacity-25" fill="none" aria-hidden="true">
                    <circle cx="32" cy="32" r="25" stroke="currentColor" strokeDasharray="2 5" />
                  </svg>
                  <Icon className="relative h-8 w-8" strokeWidth={1.6} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-base font-semibold leading-snug text-primary">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
                  <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-3">
                    {links.map(({label, href}) => (
                      <Link key={href} href={href} className="inline-flex items-center gap-1 text-xs font-semibold leading-relaxed text-secondary hover:underline">
                        {label} <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              {index < lifecycle.length - 1 && (
                <span className="pointer-events-none absolute -bottom-5 left-1/2 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center text-secondary lg:-right-7 lg:bottom-auto lg:left-auto lg:top-1/2 lg:h-7 lg:w-7 lg:translate-x-0 lg:-translate-y-1/2" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 lg:hidden" strokeWidth={1.8} />
                  <ArrowRight className="hidden h-5 w-5 lg:block" strokeWidth={1.8} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ValuePositioning() {
  const pillars = [
    { icon: Target, title: "End-to-end ownership", text: "Accountability from concept to production." },
    { icon: Layers3, title: "Cross-domain expertise", text: "Hardware, software, AI and cloud in one engineering ecosystem." },
    { icon: HeartHandshake, title: "Outcome-focused partnership", text: "Transparent collaboration, quality by design and delivery confidence." },
  ];
  return (
    <section aria-labelledby="why-elevro-heading" className="px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl border-y border-primary/10 py-7 md:py-9">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.17em] text-secondary">Why Elevro</p>
            <h2 id="why-elevro-heading" className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl md:text-4xl">
              Your product. Our engineering ownership.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-body">
              More than a service vendor—an architecture-led partner invested in your product outcome.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href="/about-us" className={textLink}>Why partner with us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/resources/case-studies" className={textLink}>Engineering portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="grid min-w-0 gap-4 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="min-w-0">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary/10 text-secondary" aria-hidden="true">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-3 text-sm font-semibold leading-snug text-primary">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">{text}</p>
              </div>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-primary/10 pt-4 sm:col-span-3">
              <p className="text-sm text-body"><strong className="font-semibold text-primary">{founderProfile.experience}</strong> of industry experience behind our founder-led engineering.</p>
              <Link href="/about-us#founder" className={textLink}>Meet our founder <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="industries-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Industries we serve</h2>
          <Link href="/industries" className={textLink}>Explore industries <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </header>
        <div className="mt-5 grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {industries.map(({ title, icon: Icon, href, text }) => (
            <Link key={href} href={href} className="group flex h-full min-w-0 flex-col items-start rounded-xl border border-primary/10 bg-white p-3.5 transition-colors hover:border-secondary/35 hover:bg-surface sm:p-4">
              <Icon className="mb-3 h-7 w-7 text-secondary" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="text-sm font-semibold leading-snug text-primary">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{text}</p>
              <ArrowRight className="mt-auto h-4 w-4 shrink-0 pt-0 text-secondary opacity-80" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resources({ blogs }: { blogs: HomeBlogPreview[] }) {
  return (
    <section id="resources" aria-labelledby="resources-heading" className="px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="resources-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Engineering insights</h2>
          <Link href="/resources/blogs" className={textLink}>View all blogs <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </header>
        <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
          {blogs.map(({ href, title, excerpt, publishedAt }) => (
            <article key={href} className="min-w-0">
              <Link href={href} className="group flex h-full min-w-0 flex-col rounded-xl border border-primary/10 bg-white p-4 transition-colors hover:border-secondary/35 hover:bg-surface sm:p-5">
                <p className="text-xs text-muted">{publishedAt}</p>
                <h3 className="mt-2 text-base font-semibold leading-snug text-primary group-hover:text-secondary">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-secondary">Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="about" aria-labelledby="contact-heading" className="px-4 pb-12 pt-8 sm:px-6 md:pb-16 lg:px-8">
      <div className="brand-panel mx-auto max-w-7xl rounded-3xl px-5 py-7 sm:px-8 md:px-10 md:py-9">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h2 id="contact-heading" className="text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">Let’s engineer your next product.</h2>
            <p className="mt-2 text-sm text-body">Product architects, engineers and AI specialists under one roof.</p>
          </div>
          <Link href="/contact-us" className={primaryButton}>Contact Us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-primary/10 pt-4">
          <Link href="/about-us" className={textLink}>About Elevro</Link>
          <Link href="https://www.elevro.com/careers" className={textLink}>Careers</Link>
          <Link href="/about-us" className={textLink}>Partnerships</Link>
        </div>
      </div>
    </section>
  );
}
