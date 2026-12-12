import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import EngineeringFlow from "@/components/EngineeringFlow";
import HomeLandingIntro from "@/components/HomeLandingIntro";
import ProductEngineeringHero from "@/components/ProductEngineeringHero";
import ServiceOfferingGrid from "@/components/ServiceOfferingGrid";
import { industries } from "@/lib/elevro-data";
import { founderProfile } from "@/lib/founder-profile";
import {
  comparison, engagementModels, featuredStudies, homeFaqs, industryChallenges,
  processSteps, productSolutions, serviceDescriptions, technologies,
} from "@/lib/homepage";

export type HomeBlogPreview = {
  title: string;
  href: string;
  publishedAt: string;
};

const textLink = "inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-primary";
const primaryButton = "inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand transition-colors hover:bg-primary";
const section = "px-4 py-9 sm:px-6 md:py-12 lg:px-8";
const heading = "text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl";
const summary = "flex cursor-pointer list-none items-center justify-between gap-3 py-4 pr-1.5 font-semibold text-primary hover:text-secondary [&::-webkit-details-marker]:hidden";
const chevron = "size-5 shrink-0 text-secondary transition-transform group-open:rotate-180 motion-reduce:transition-none";

export default function HomePageClient({ latestBlogs }: { latestBlogs: HomeBlogPreview[] }) {
  return (
    <>
      <HomeLandingIntro />
      <main className="home-page flex min-h-screen w-full min-w-0 flex-col text-body">
        <Hero />
        <LifecycleSection />
        <Services />
        <Solutions />
        <IndustryExperience />
        <ValuePositioning />
        <Resources blogs={latestBlogs} />
        <FrequentlyAskedQuestions />
        <Contact />
      </main>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-soft-bg w-full min-w-0 px-4 pb-9 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-32">
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
        <div className="landing-hero-copy min-w-0 text-center lg:text-left">
          <h1 className="text-[clamp(1.95rem,7vw,3.65rem)] font-medium leading-[1.13] tracking-[-0.045em] text-primary">
            AI-Powered Product{" "}
            <span className="soft-gradient-text">Engineering Company</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-body sm:text-base lg:mx-0">
            Take your product from idea to launch with architect-led product engineering services
            for web, mobile, cloud and connected devices.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="/contact-us" className={primaryButton}>
              Discuss Your Roadmap <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="#services" className="inline-flex items-center justify-center rounded-full border border-primary/15 bg-white px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-surface">
              Explore Services
            </Link>
          </div>
        </div>
        <div className="landing-hero-visual relative mx-auto w-full min-w-0 max-w-[640px] [container-type:inline-size]">
          <ProductEngineeringHero />
        </div>
      </div>
    </section>
  );
}

function LifecycleSection() {
  return (
    <section aria-labelledby="product-definition-heading" className="px-4 pt-9 sm:px-6 md:pt-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-3 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <h2 id="product-definition-heading" className={heading}>What are product engineering services?</h2>
          <p className="text-body">
            Product engineering brings design, development, testing and operations together to turn a customer need into a working product.
            Elevro can own one stage or the full lifecycle.
          </p>
        </div>
        <h2 id="product-lifecycle-heading" className="mb-3 mt-6 scroll-mt-28 text-lg font-semibold tracking-tight text-primary">
          Our end-to-end product engineering process
        </h2>
        <EngineeringFlow steps={processSteps} showNumbers={false} />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" aria-labelledby="home-services-heading" className={section}>
      <div className="mx-auto max-w-7xl">
        <header className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="home-services-heading" className={heading}>Our product engineering services</h2>
          <Link href="/services" className={textLink}>All services <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </header>
        <ServiceOfferingGrid descriptions={serviceDescriptions} />
        <details className="group mt-5 border-y border-primary/10">
          <summary className="list-none [&::-webkit-details-marker]:hidden">
            <h3 className={summary}>
              Technologies we use across the product lifecycle
              <ChevronDown className={chevron} aria-hidden="true" />
            </h3>
          </summary>
          <dl className="grid gap-x-6 gap-y-4 pb-5 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map(([category, tools]) => (
              <div key={category}>
                <dt className="font-semibold text-secondary">{category}</dt>
                <dd className="mt-1 text-xs text-muted">{tools}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section aria-labelledby="solutions-heading" className={`soft-section-alt ${section}`}>
      <div className="mx-auto max-w-7xl">
        <h2 id="solutions-heading" className={heading}>Product engineering solutions for modern enterprises</h2>
        <ul role="list" className="mt-7 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-12">
          {productSolutions.map(({ title, href, flow, description }) => (
            <li key={title} className="group relative min-w-0">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-primary group-hover:text-secondary">
                <Link href={href} prefetch={false} className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:z-10">
                  {title} <ArrowUpRight className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                </Link>
              </h3>
              <ol role="list" className="relative my-3 grid grid-cols-3 rounded-xl bg-white py-3">
                {flow.map(([label, Icon], index) => (
                  <li key={label} className="flex flex-col items-center gap-1 px-1 text-center text-xs font-medium text-primary">
                    <Icon className="size-6 text-secondary" strokeWidth={1.65} aria-hidden="true" />
                    {index > 0 && (
                      <ArrowRight className={`absolute top-4 size-4 -translate-x-1/2 text-secondary ${index === 1 ? "left-1/3" : "left-2/3"}`} aria-hidden="true" />
                    )}
                    {label}
                  </li>
                ))}
              </ol>
              <p className="text-sm text-muted">{description}</p>
            </li>
          ))}
        </ul>
        <details className="group mt-7 border-t border-primary/15">
          <summary className="list-none [&::-webkit-details-marker]:hidden">
            <h3 className={summary}>
              Product engineering vs. traditional software development
              <ChevronDown className={chevron} aria-hidden="true" />
            </h3>
          </summary>
          <table className="w-full table-fixed text-left text-xs leading-snug [overflow-wrap:anywhere] sm:text-sm">
            <caption className="pb-3 text-left text-muted">
              Typical responsibilities vary with the scope of each engagement.
            </caption>
            <thead className="bg-white text-primary max-sm:block">
              <tr className="max-sm:grid max-sm:grid-cols-2">
                <th scope="col" className="max-sm:sr-only sm:w-1/5 sm:py-3 sm:pl-4">Focus</th>
                <th scope="col" className="p-2 sm:px-4">Product engineering</th>
                <th scope="col" className="p-2 sm:px-4">Traditional software development</th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {comparison.map(([focus, product, project]) => (
                <tr key={focus} className="border-t border-primary/10 align-top max-sm:grid max-sm:grid-cols-2">
                  <th scope="row" className="col-span-2 pl-2 pt-3 text-primary sm:pb-3 sm:pl-4">{focus}</th>
                  <td className="px-2 pb-3 pt-1 sm:px-4 sm:pt-3">{product}</td>
                  <td className="px-2 pb-3 pt-1 sm:px-4 sm:pt-3">{project}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </section>
  );
}

function IndustryExperience() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className={section}>
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="industries-heading" className={heading}>Industries we serve</h2>
          <Link href="/industries" className={textLink}>All industries <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </header>
        <ul role="list" className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ slug, title, href, icon: Icon, value }) => (
            <li key={slug} className="border-t border-primary/10">
              <Link href={href} prefetch={false} className="group flex items-start gap-3 py-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-primary group-hover:text-secondary">
                    {title} <ArrowUpRight className="inline size-4 text-secondary" aria-hidden="true" />
                  </h3>
                  <p className="mt-1 text-xs text-muted">{industryChallenges[slug] ?? value}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <header className="mb-5 mt-7 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className={heading}>Product engineering case studies</h2>
          <Link href="/resources/case-studies" className={textLink}>Engineering portfolio <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredStudies.map(({ href, image, alt, area, title, result }) => (
            <article key={href} className="group relative max-md:grid max-md:grid-cols-[35%_1fr] max-md:items-center max-md:gap-x-3">
              {image && (
                <Image
                  src={image} alt={alt ?? title} width={640} height={360}
                  sizes="(min-width: 1344px) 411px, (min-width: 768px) 31vw, 35vw"
                  className="aspect-video w-full rounded-xl object-cover md:rounded-2xl"
                />
              )}
              <div className="md:mt-4">
                <p className="text-xs font-semibold text-secondary">{area}</p>
                <h3 className="mt-1 font-semibold leading-snug tracking-tight text-primary group-hover:text-secondary sm:text-lg">
                  <Link href={href} prefetch={false} className="after:absolute after:inset-0">
                    {title} <ArrowUpRight className="inline size-4 text-secondary" aria-hidden="true" />
                  </Link>
                </h3>
              </div>
              <p className="col-span-2 mt-2 text-xs leading-relaxed text-muted">{result}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuePositioning() {
  return (
    <section aria-labelledby="why-elevro-heading" className={`soft-section-alt ${section}`}>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[4fr_5fr] lg:gap-16">
        <div>
          <h2 id="why-elevro-heading" className={heading}>Why choose Elevro?</h2>
          <p className="mt-4 max-w-xl">
            Work directly with the architects responsible for delivery. Our product enablement team brings AI,
            DevOps and quality engineering together to map risks, automate checks and guide each iteration with release data.
          </p>
          <p className="mt-4 max-w-xl">
            Our founder,{" "}
            <Link href="/about-us#founder" className="font-semibold text-secondary underline underline-offset-4">{founderProfile.name}</Link>,
            brings {founderProfile.experience} of engineering experience across embedded systems, mobile, web and cloud.
          </p>
          <Link href="/about-us" className={`mt-4 ${textLink}`}>Why partner with us <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div>
          <h2 className={heading}>Flexible engagement models</h2>
          <dl className="mt-3 divide-y divide-primary/10">
            {engagementModels.map(({ title, fit, icon: Icon }) => (
              <div key={title} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-3">
                <dt className="flex items-start gap-2 font-semibold text-primary">
                  <Icon className="mt-0.5 size-5 shrink-0 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                  {title}
                </dt>
                <dd className="pl-7 text-muted sm:pl-0">{fit}</dd>
              </div>
            ))}
          </dl>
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
          <h2 id="resources-heading" className={heading}>Latest engineering insights</h2>
          <Link href="/resources/blogs" className={textLink}>View all blogs <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </header>
        <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
          {blogs.map(({ href, title, publishedAt }) => (
            <article key={href} className="min-w-0">
              <Link href={href} className="group flex h-full min-w-0 flex-col rounded-xl border border-primary/10 bg-white p-4 transition-colors hover:border-secondary/35 hover:bg-surface sm:p-5">
                <p className="text-xs text-muted">{publishedAt}</p>
                <h3 className="mt-2 text-base font-semibold leading-snug text-primary group-hover:text-secondary">{title}</h3>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/resources/blogs/ai-based-testing-for-modern-product-teams" prefetch={false} className={textLink}>
            AI-based testing <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/resources/blogs/protocol-automation-for-connected-devices" prefetch={false} className={textLink}>
            Protocol automation <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/resources/whitepapers" prefetch={false} className={textLink}>
            Engineering whitepapers <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section aria-labelledby="home-faq-heading" className="px-4 py-6 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <h2 id="home-faq-heading" className={heading}>Product engineering services FAQs</h2>
        <div className="divide-y divide-primary/10 border-y border-primary/10">
          {homeFaqs.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className={summary}>
                {question}
                <ChevronDown className={chevron} aria-hidden="true" />
              </summary>
              <p className="pb-4 text-muted">{answer}</p>
            </details>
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
            <h2 id="contact-heading" className={heading}>Build your next product with Elevro</h2>
            <p className="mt-2 max-w-2xl">Share your goals and timeline. Our architects can help define the scope, risks and next milestone.</p>
          </div>
          <Link href="/contact-us" className={primaryButton}>Talk to an architect <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-primary/10 pt-4">
          <Link href="/about-us" className={textLink}>About Elevro</Link>
          <Link href="/careers" className={textLink}>Careers</Link>
          <Link href="/about-us" className={textLink}>Partnerships</Link>
        </div>
      </div>
    </section>
  );
}
