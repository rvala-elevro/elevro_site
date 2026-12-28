import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { PageCTA } from "@/components/PageBlocks";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { SectionLink } from "@/components/SectionNavigation";
import { CapabilityText } from "@/components/ServiceContent";
import { industries, type IndustryItem } from "@/lib/elevro-data";
import { serviceLinks } from "@/lib/service-catalog";
import { seoPages, siteConfig } from "@/lib/site-config";
import ConsumerElectronics, { EngineerLink } from "./ConsumerElectronics";
import { profiles } from "./profiles";

export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getIndustry(params: PageProps["params"]) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, href } = await getIndustry(params);
  const { metaTitle: title, metaDescription: description } = seoPages.industries[slug];
  const social = { title, description, images: ["/og-image.png"] };
  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { ...social, url: new URL(href, siteConfig.url), siteName: siteConfig.name },
    twitter: { ...social, card: "summary_large_image" },
  };
}

const section = "px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16";
const heading = "text-balance text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl";
const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";

function Hero({ industry }: { industry: IndustryItem }) {
  const { slug, href, title } = industry;
  const { heroAlt, intro } = profiles[slug];
  const { h1 } = seoPages.industries[slug];
  const [subject, practice] = h1.split(/ ((?:Product |Application )?Engineering(?: Services)?)$/);
  const parents = [{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...parents, { name: title, href }].map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.name,
      item: new URL(link.href, siteConfig.url).href,
    })),
  };

  return (
    <header className="px-5 pb-9 pt-24 sm:px-6 md:pb-12 md:pt-28 lg:px-8 lg:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-[49fr_51fr] lg:gap-12">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm font-medium text-secondary">
              {parents.map((link) => (
                <li key={link.href} className="flex items-center gap-2">
                  <Link href={link.href} prefetch={false} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {link.name}
                  </Link>
                  <ChevronRight className={`size-4 shrink-0 ${link.href === "/" ? "" : "hidden lg:block"}`} aria-hidden="true" />
                </li>
              ))}
              <li aria-current="page" className="sr-only text-muted lg:not-sr-only">{title}</li>
            </ol>
          </nav>
          <h1 className="mt-3 text-[clamp(1.75rem,8.65vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-primary md:text-[clamp(1.95rem,4vw,3.5rem)]">
            {subject}{practice && <> <span className="block text-secondary">{practice}</span></>}
          </h1>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-body lg:text-lg">{intro}</p>
          {slug === "consumer-electronics" && <div className="mt-6"><EngineerLink /></div>}
        </div>
        <Image
          src={`/industries/heroes/${slug}.webp`}
          alt={heroAlt}
          width={1536}
          height={1024}
          sizes="(min-width: 1344px) 629px, (min-width: 768px) 49vw, (min-width: 616px) 576px, calc(100vw - 40px)"
          preload
          className="mx-auto h-auto w-full max-w-xl md:max-w-none"
        />
      </div>
    </header>
  );
}

function ProductFlow({ slug }: Pick<IndustryItem, "slug">) {
  const { flowTitle, stages } = profiles[slug];
  return (
    <section className={`${section} bg-surface`} aria-labelledby="product-flow">
      <div className="mx-auto max-w-7xl">
        <h2 id="product-flow" className={heading}>{flowTitle}</h2>
        <ul role="list" className="mt-7 grid gap-y-7 sm:grid-cols-2 sm:gap-x-8 lg:mt-10 lg:grid-cols-4">
          {stages.map(({ title, text, icon: Icon }, index) => (
            <li key={title} className="group relative flex gap-4 sm:block">
              <div className="flex shrink-0 justify-center sm:items-center sm:justify-start">
                <Icon className="size-8 text-secondary sm:size-9" strokeWidth={1.6} aria-hidden="true" />
                {index < stages.length - 1 && (
                  <span aria-hidden="true" className="absolute -bottom-4 top-11 w-px bg-secondary/25 sm:static sm:ml-5 sm:h-px sm:w-auto sm:flex-1 sm:group-even:hidden lg:group-even:block" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold leading-snug tracking-tight text-primary sm:mt-4">{title}</h3>
                <p className="mt-2 leading-relaxed text-body"><CapabilityText text={text} /></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function DisciplineList({ slug }: Pick<IndustryItem, "slug">) {
  const wide = slug === "consumer-electronics";
  return (
    <ul role="list" className={wide
      ? "mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-4"
      : "mt-3 divide-y divide-primary/10"}>
      {profiles[slug].disciplines.map(({ service, text }) => (
        <li key={service} className={wide ? undefined : "pb-4 pt-3 first:pt-0 last:pb-0"}>
          <Link href={serviceLinks[service].href} prefetch={false} className={textLink}>
            {serviceLinks[service].label} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
          <p className="text-body">{text}</p>
        </li>
      ))}
    </ul>
  );
}

function IndustryPractice({ slug }: Pick<IndustryItem, "slug">) {
  const { workTitle, examples } = profiles[slug];
  return (
    <section className={section} aria-labelledby="industry-capabilities">
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="industry-capabilities" className={heading}>{workTitle}</h2>
          <div className={`mt-6 grid gap-6 ${examples.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {examples.map(({ image, alt, text }) => (
              <figure key={image}>
                <Image
                  src={image}
                  alt={alt}
                  width={1440}
                  height={480}
                  sizes={examples.length > 1
                    ? "(min-width: 1024px) 292px, (min-width: 640px) 46vw, 100vw"
                    : "(min-width: 1344px) 608px, (min-width: 1024px) 46vw, 100vw"}
                  className={`w-full rounded-2xl bg-surface object-cover ${examples.length > 1 ? "aspect-[2.35/1] sm:aspect-[1.65/1]" : "aspect-[2.35/1]"}`}
                />
                <figcaption className="mt-4 leading-relaxed text-body">{text}</figcaption>
              </figure>
            ))}
          </div>
          <SectionLink href="/services" sectionId="lifecycle" className={`mt-3 ${textLink}`}>
            See the product lifecycle <ArrowRight size={17} aria-hidden="true" />
          </SectionLink>
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">Engineering disciplines</h3>
          <DisciplineList slug={slug} />
        </div>
      </div>
    </section>
  );
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const industry = await getIndustry(params);
  const { slug } = industry;
  const designChoices = <ProductFlow slug={slug} />;
  return (
    <main>
      <Hero industry={industry} />
      {slug === "consumer-electronics" ? (
        <ConsumerElectronics href={industry.href} designChoices={designChoices} disciplines={<DisciplineList slug={slug} />} />
      ) : (
        <>
          {designChoices}
          <IndustryPractice slug={slug} />
          <RelatedCaseStudies industrySlug={slug} />
          <PageCTA />
        </>
      )}
    </main>
  );
}
