// app/resources/[type]/[slug]/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import CaseStudyArticle from "@/components/case-studies/CaseStudyArticle";
import { caseStudyDetails } from "@/lib/case-studies";
import ContentDetails from "@/components/ContentDetails";
import ExploreWithAI from "@/components/ExploreWithAI";
import DescriptionIndex from "@/components/DescriptionIndex";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Square,
  CircleAlert,
  ShieldCheck,
  Power,
  Wifi,
  Radio,
  Cpu,
  RotateCcw,
  GitBranch,
  Play,
  Database,
  FileCheck2,
  Rocket,
} from "lucide-react";

import {
  getResourceDetail,
  resourceDetails,
  type ResourceDetail,
  type ResourceSection,
  type RichText,
} from "@/lib/resource-details";

type PageProps = {
  params: Promise<{
    type: string;
    slug: string;
  }>;
};

const siteUrl = "https://www.elevro.com";

function getResourceBreadcrumbs(resource: ResourceDetail) {
  if (resource.breadcrumbs) return resource.breadcrumbs;
  if (!resource.showBreadcrumbs) return [];

  const resourceUrl = `${siteUrl}/resources/${resource.type}`;
  return [
    { name: "Home", item: siteUrl },
    { name: "Resources", item: `${siteUrl}/#resources` },
    { name: formatResourceType(resource.type), item: resourceUrl },
    { name: resource.title, item: `${resourceUrl}/${resource.slug}` },
  ];
}

/* -------------------------------------------------------------------------- */
/* STATIC PARAMS                                                              */
/* -------------------------------------------------------------------------- */

export const dynamicParams = false;

export function generateStaticParams() {
  return resourceDetails.map((resource) => ({
    type: resource.type,
    slug: resource.slug,
  }));
}

/* -------------------------------------------------------------------------- */
/* SEO                                                                        */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { type, slug } = await params;

  const resource = getResourceDetail(type, slug);

  if (!resource) {
    return {
      title: "Resource | Elevro",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = `/resources/${type}/${slug}`;
  const socialImage = resource.socialImage ?? {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: resource.title,
  };
  const metadataAuthor = resource.author ?? resource.articleSeo?.organization;

  return {
    title: resource.metaTitle,
    description: resource.metaDescription,
    keywords: resource.keywords,
    ...(metadataAuthor && {
      authors: [{ name: metadataAuthor.name, url: new URL(metadataAuthor.url, siteUrl).href }],
    }),
    alternates: {
      canonical: canonicalPath,
    },

    openGraph: {
      type: "article",
      title: resource.metaTitle,
      description: resource.metaDescription,
      url: `${siteUrl}${canonicalPath}`,
      siteName: "Elevro",
      ...(resource.articleSeo && { section: resource.articleSeo.section, locale: "en_US" }),
      images: [socialImage],
      ...(resource.datePublished && { publishedTime: resource.datePublished }),
      ...(resource.dateModified && { modifiedTime: resource.dateModified }),
      ...(resource.author && { authors: [new URL(resource.author.url, siteUrl).href] }),
    },

    twitter: {
      card: "summary_large_image",
      title: resource.metaTitle,
      description: resource.metaDescription,
      images: resource.articleSeo
        ? [{ url: socialImage.url, alt: socialImage.alt }]
        : [socialImage.url],
    },
  };
}
function ResourceStructuredData({
  resource,
}: {
  resource: ResourceDetail;
}) {
  const articleUrl = `${siteUrl}/resources/${resource.type}/${resource.slug}`;
  const schemaType = resource.articleSeo?.schemaType
    ?? (resource.type === "blogs" && resource.author ? "BlogPosting" : "Article");
  const isBlogPosting = schemaType === "BlogPosting";
  const organization = resource.articleSeo?.organization;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    ...(isBlogPosting && { "@id": `${articleUrl}#article` }),
    ...((isBlogPosting || organization) && { inLanguage: resource.articleSeo?.inLanguage ?? "en" }),
    ...(isBlogPosting && resource.articleSeo && { articleSection: resource.articleSeo.section }),
    headline: resource.title,
    description: resource.answerSummary?.definition ?? resource.excerpt,
    url: articleUrl,
    mainEntityOfPage: isBlogPosting || organization
      ? { "@type": "WebPage", "@id": articleUrl }
      : articleUrl,
    ...(resource.socialImage && {
      image: new URL(resource.socialImage.url, siteUrl).href,
    }),
    ...(resource.datePublished && { datePublished: resource.datePublished }),
    ...(resource.dateModified && { dateModified: resource.dateModified }),
    ...(resource.author ? {
      author: {
        "@type": "Person",
        name: resource.author.name,
        jobTitle: resource.author.role,
        url: new URL(resource.author.url, siteUrl).href,
        ...(resource.author.linkedinUrl && { sameAs: [resource.author.linkedinUrl] }),
      },
    } : organization && {
      author: {
        "@type": "Organization",
        name: organization.name,
        url: organization.url,
      },
    }),
    publisher: {
      "@type": "Organization",
      name: organization?.name ?? (isBlogPosting ? "Elevro Solutions" : "Elevro"),
      url: organization?.url ?? (isBlogPosting ? `${siteUrl}/` : siteUrl),
      ...(organization && {
        logo: { "@type": "ImageObject", url: new URL(organization.logo, siteUrl).href },
      }),
    },
  };

  const faqSchema = resource.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: resource.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const breadcrumbs = getResourceBreadcrumbs(resource);
  const breadcrumbSchema = breadcrumbs.length
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...item,
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </>
  );
}
function TalkToElevro() {
  return (
    <section className="relative mt-14 overflow-hidden rounded-[2rem] border border-primary/10 bg-secondary/10 p-7 shadow-soft md:p-10">
      <div className="relative z-10">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">
          Talk to Elevro
        </p>

        <h2 className="mt-4 max-w-2xl text-2xl font-medium tracking-[-0.035em] text-primary md:text-3xl">
          Let’s discuss your product roadmap.
        </h2>

        <p className="mt-4 max-w-2xl leading-8 text-body">
          Talk to Elevro about the complete product lifecycle or a specific need in architecture, development, integration, quality, AI, cloud or release engineering.
        </p>

        <Link
          href="/contact-us"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand transition duration-200 hover:-translate-y-0.5 hover:bg-primary"
        >
          Talk to Elevro
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
/* -------------------------------------------------------------------------- */
/* PAGE                                                                       */
/* -------------------------------------------------------------------------- */
function RichContent({ content }: { content: RichText }) {
  if (typeof content === "string") {
    return <>{content}</>;
  }

  return (
    <>
      {content.map((part, index) => {
        const text = part.strong ? <strong className="font-semibold">{part.text}</strong> : part.text;
        if (part.href) {
          return (
            <Link
              key={`${part.text}-${index}`}
              href={part.href}
              className="font-medium text-secondary underline decoration-secondary/30 underline-offset-4 transition hover:text-primary hover:decoration-primary/40"
            >
              {text}
            </Link>
          );
        }

        return <span key={`${part.text}-${index}`}>{text}</span>;
      })}
    </>
  );
}
export default async function ResourceDetailPage({ params }: PageProps) {
  const { type, slug } = await params;

  if (type === "case-studies") {
    const study = caseStudyDetails.find((entry) => entry.slug === slug);
    if (!study) notFound();
    return (
      <>
        <ResourceStructuredData resource={study} />
        <CaseStudyArticle study={study} />
      </>
    );
  }

  const resource = getResourceDetail(type, slug);
  if (!resource) notFound();

  const isBlog = resource.type === "blogs";
  const sections = isBlog ? getBlogSections(resource) : resource.sections;
  const outline = getArticleOutline(sections, isBlog);

  return (
    <main className="overflow-x-clip">
      <ResourceStructuredData resource={resource} />
      <article>
        <ResourceHero resource={resource} />

        <section className="soft-section px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className={outline.length ? "mx-auto grid max-w-6xl min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_275px]" : "mx-auto max-w-4xl"}>
            <div className="clean-reading min-w-0">
              {outline.length > 0 && <ArticleContents items={outline} className="lg:hidden" />}
              <ArticleSections sections={sections} useSharedContents={isBlog && outline.length > 0} />

              {isBlog && (
                <ExploreWithAI blogUrl={`${siteUrl}/resources/${resource.type}/${resource.slug}`} />
              )}
              <AuthorBio resource={resource} />
              <RelatedPosts resource={resource} />
              {isBlog && <TalkToElevro />}
            </div>

            {outline.length > 0 && (
              <aside className="hidden lg:block">
                <nav aria-label="Table of contents" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-2xl border border-primary/10 bg-surface p-5">
                  <p className="mb-2 text-base font-semibold text-primary">On this page</p>
                  <ArticleContentsLinks items={outline} />
                </nav>
              </aside>
            )}
          </div>
        </section>
      </article>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* HERO                                                                       */
/* -------------------------------------------------------------------------- */

function ResourceHero({
  resource,
}: {
  resource: ResourceDetail;
}) {
  // Display the standard blog breadcrumb when no breadcrumb was configured.
  // Keep the original breadcrumb helper and structured data unchanged.
  const breadcrumbs = getResourceBreadcrumbs(resource.type === "blogs"
    ? { ...resource, showBreadcrumbs: true }
    : resource);
  return (
    <section className="hero-soft-bg clean-page-hero relative overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
      <div className="relative z-10 mx-auto max-w-5xl">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm leading-6 text-body">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {breadcrumbs.map(({ name, item }, index) => {
                const url = new URL(item);
                const href = url.origin === siteUrl ? url.pathname + url.search + url.hash : item;
                return (
                  <Fragment key={item}>
                    {index > 0 && <li aria-hidden="true">›</li>}
                    {index === breadcrumbs.length - 1
                      ? <li aria-current="page" className="text-body">{name}</li>
                      : <li><Link href={href} className="hover:text-primary">{name}</Link></li>}
                  </Fragment>
                );
              })}
            </ol>
          </nav>
        )}
        <Link
          href={`/resources/${resource.type}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-body transition hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {formatResourceType(resource.type)}
        </Link>

        <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-secondary">
          {resource.category}
        </p>

        <h1 className="mt-3 max-w-4xl text-[clamp(1.9rem,4.8vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-primary">
          {resource.title}
        </h1>

        {resource.answerSummary ? (
          <div className={resource.type === "blogs" ? "mt-7 max-w-3xl" : "mt-5 max-w-3xl"}>
            <p className={resource.type === "blogs" ? "text-lg leading-8 text-body md:text-xl" : "text-base leading-relaxed text-body md:text-lg"}>{resource.answerSummary.definition}</p>
            <ContentDetails label="Key takeaways">
              <ul className="mt-2 grid gap-2 text-sm leading-relaxed text-body">
                {resource.answerSummary.takeaways.map((takeaway) => <li key={takeaway} className="flex items-start gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" /><span>{takeaway}</span></li>)}
              </ul>
            </ContentDetails>
          </div>
        ) : (
          <p className="mt-7 max-w-3xl text-lg leading-8 text-body md:text-xl">
            {resource.excerpt}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-body">
          {resource.datePublished ? (
            <span>Published <time dateTime={resource.datePublished}>{resource.publishedAt}</time></span>
          ) : <span>{resource.type === "blogs" && "Published "}{resource.publishedAt}</span>}

          {resource.dateModified && resource.dateModified !== resource.datePublished && (
            <>
              <span aria-hidden="true">•</span>
              <span>Last updated <time dateTime={resource.dateModified}>{formatArticleDate(resource.dateModified)}</time></span>
            </>
          )}

          <span aria-hidden="true">•</span>

          <span>{resource.readTime}</span>

          <span aria-hidden="true">•</span>

          {resource.author ? (
            <a href={resource.author.url} rel="author" className="text-secondary hover:text-primary">By {resource.author.name}</a>
          ) : <span className={resource.type === "blogs" ? "text-secondary" : undefined}>Elevro Insight</span>}
        </div>
        {resource.heroImage && (
          <figure className="mt-7">
            <div className="surface-panel overflow-hidden rounded-[2rem] border border-primary/10 p-2 shadow-soft md:p-3">
              <div
                className="relative aspect-[2/1] overflow-hidden rounded-[1.6rem]"
                style={{ aspectRatio: resource.heroImageAspectRatio }}
              >
                <Image
                  src={resource.heroImage}
                  alt={resource.heroImageAlt ?? resource.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1087px) calc(100vw - 88px), 1000px"
                />
              </div>
            </div>
            {resource.heroImageCaption && (
              <figcaption className="mt-4 text-center text-sm italic leading-6 text-body">
                {resource.heroImageCaption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}

function RepeatableLabDiagram() {
  const controls = [
    {
      icon: Power,
      title: "Power + I/O",
      text: "Cycle power, drive inputs and reset devices.",
    },
    {
      icon: Wifi,
      title: "Network Control",
      text: "Control AP loss, signal conditions and reconnects.",
    },
    {
      icon: Radio,
      title: "Protocol Tools",
      text: "Capture BLE, Wi-Fi, UART, CAN and bus evidence.",
    },
  ];

  const failures = [
    "Power cycle",
    "Network loss",
    "Device restart",
    "Delayed response",
    "Packet loss",
    "Bus errors",
  ];

  return (
    <figure className="my-14">
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-primary/[0.045] p-5 shadow-soft md:p-8">
        {/* soft Elevro glow */}
        <div className="relative z-10">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">
              Controlled Validation Lab
            </p>

            <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] text-primary md:text-3xl">
              Make faults repeatable in the lab
            </h3>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-body">
              Control network, power and peripheral conditions while preserving
              evidence from every test run.
            </p>
          </div>

          {/* top controls */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {controls.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-[1.5rem] border border-primary/10 bg-surface p-5 backdrop-blur-xl"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary/10 text-secondary">
                  <Icon className="h-5 w-5" />
                </span>

                <h4 className="mt-4 font-medium text-primary">{title}</h4>

                <p className="mt-2 text-sm leading-6 text-body">{text}</p>
              </div>
            ))}
          </div>

          {/* DUT */}
          <div className="relative my-8">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-linear-to-b from-secondary/0 via-secondary/30 to-secondary/0 md:block" />

            <div className="relative mx-auto max-w-md rounded-[2rem] border border-secondary/25 bg-linear-to-br from-surface to-surface p-7 text-center shadow-card">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-primary/10 bg-primary/[0.05] text-secondary">
                <Cpu className="h-6 w-6" />
              </span>

              <p className="mt-5 text-xs font-medium uppercase tracking-[0.17em] text-secondary">
                Device Under Test
              </p>

              <h4 className="mt-2 text-xl font-medium text-primary">
                Connected Product
              </h4>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["BLE", "Wi-Fi", "UART", "I2C", "SPI", "CAN", "Modbus"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-primary/10 bg-primary/[0.05] px-3 py-1.5 text-xs text-body"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* automation / evidence */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-primary/10 bg-primary/[0.04] p-5">
              <div className="flex items-center gap-3">
                <Play className="h-5 w-5 text-secondary" />

                <h4 className="font-medium text-primary">Test Automation</h4>
              </div>

              <div className="mt-4 space-y-3 text-sm text-body">
                {[
                  "Initialize lab devices",
                  "Execute scenarios",
                  "Inject controlled faults",
                  "Capture traces and logs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-primary/10 bg-primary/[0.04] p-5">
              <div className="flex items-center gap-3">
                <Database className="h-5 w-5 text-secondary" />

                <h4 className="font-medium text-primary">Evidence</h4>
              </div>

              <div className="mt-4 space-y-3 text-sm text-body">
                {[
                  "Protocol traces",
                  "Device logs",
                  "Build + configuration",
                  "Final product state",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* fault injection */}
          <div className="mt-6 rounded-[1.5rem] border border-primary/10 bg-surface p-5">
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-secondary" />

              <p className="text-sm font-medium text-primary">
                Fault Injection Scenarios
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {failures.map((failure) => (
                <span
                  key={failure}
                  className="rounded-full border border-primary/10 bg-primary/[0.055] px-4 py-2 text-xs text-body"
                >
                  {failure}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-sm italic leading-6 text-body">
        Figure 6. Controlled network, power and I/O conditions make failures
        reproducible.
      </figcaption>
    </figure>
  );
}
function ReleaseDecisionDiagram() {
  const steps = [
    {
      number: "01",
      icon: GitBranch,
      title: "Code Change",
      text: "Identify affected product behaviour.",
    },
    {
      number: "02",
      icon: FileCheck2,
      title: "Select Tests",
      text: "Choose protocol and product-level validation.",
    },
    {
      number: "03",
      icon: Play,
      title: "Run in Lab",
      text: "Execute on devices, simulators and controlled faults.",
    },
    {
      number: "04",
      icon: Database,
      title: "Collect Proof",
      text: "Preserve traces, logs, results and configuration.",
    },
    {
      number: "05",
      icon: ShieldCheck,
      title: "Release Gate",
      text: "Pass, review or stop based on evidence.",
    },
  ];

  return (
    <figure className="my-14">
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-primary/[0.045] p-5 shadow-soft md:p-8">
        <div className="relative z-10">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">
              Evidence to Release
            </p>

            <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] text-primary md:text-3xl">
              Connect protocol evidence to release decisions
            </h3>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-body">
              Every selected protocol and product test contributes traceable
              evidence to the final release decision.
            </p>
          </div>

          {/* desktop flow */}
          <div className="mt-9 hidden items-stretch gap-3 lg:grid lg:grid-cols-5">
            {steps.map(({ number, icon: Icon, title, text }, index) => (
              <div
                key={title}
                className="relative rounded-[1.6rem] border border-primary/10 bg-surface p-5 backdrop-blur-xl"
              >
                {index !== steps.length - 1 && (
                  <div className="absolute -right-[14px] top-1/2 z-10 -translate-y-1/2 text-secondary">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.14em] text-secondary">
                    {number}
                  </span>

                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary/10 text-secondary">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h4 className="mt-6 font-medium text-primary">{title}</h4>

                <p className="mt-2 text-sm leading-6 text-body">{text}</p>
              </div>
            ))}
          </div>

          {/* mobile / tablet */}
          <div className="mt-8 grid gap-3 lg:hidden">
            {steps.map(({ number, icon: Icon, title, text }, index) => (
              <div key={title}>
                <div className="flex gap-4 rounded-[1.5rem] border border-primary/10 bg-surface p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div>
                    <p className="text-xs font-medium tracking-wide text-secondary">
                      {number}
                    </p>

                    <h4 className="mt-1 font-medium text-primary">{title}</h4>

                    <p className="mt-1 text-sm leading-6 text-body">
                      {text}
                    </p>
                  </div>
                </div>

                {index !== steps.length - 1 && (
                  <div className="flex h-7 items-center justify-center">
                    <ArrowRight className="h-4 w-4 rotate-90 text-secondary" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Gate status */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.3rem] border border-emerald-400/15 bg-emerald-400/[0.06] p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-800" />

                <span className="text-sm font-medium text-primary">Pass</span>
              </div>

              <p className="mt-2 text-xs leading-5 text-body">
                Evidence meets release policy.
              </p>
            </div>

            <div className="rounded-[1.3rem] border border-secondary/20 bg-secondary/[0.06] p-4">
              <div className="flex items-center gap-3">
                <CircleAlert className="h-4 w-4 text-secondary" />

                <span className="text-sm font-medium text-primary">
                  Review
                </span>
              </div>

              <p className="mt-2 text-xs leading-5 text-body">
                Risk or missing evidence needs attention.
              </p>
            </div>

            <div className="rounded-[1.3rem] border border-red-400/15 bg-red-400/[0.05] p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-red-800" />

                <span className="text-sm font-medium text-primary">Stop</span>
              </div>

              <p className="mt-2 text-xs leading-5 text-body">
                Critical release condition failed.
              </p>
            </div>
          </div>

          {/* Final release */}
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[1.6rem] border border-secondary/20 bg-linear-to-r from-secondary/10 via-primary/10 to-[#6f4b83]/15 p-5 sm:flex-row sm:items-center md:p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary/10 text-secondary">
                <Rocket className="h-5 w-5" />
              </span>

              <div>
                <p className="font-medium text-primary">
                  Release-ready evidence
                </p>

                <p className="mt-1 text-sm text-body">
                  Traceable build, known risk and auditable decision.
                </p>
              </div>
            </div>

            <span className="rounded-full border border-primary/10 bg-primary/[0.05] px-4 py-2 text-xs font-medium text-secondary">
              Release confidence
            </span>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-sm italic leading-6 text-body">
        Figure 7. Selected protocol and product tests feed evidence into the
        release decision.
      </figcaption>
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION RENDERER                                                           */
/* -------------------------------------------------------------------------- */

type OutlineItem = { id: string; label: string };

// Some older blogs already have FAQ schema data but no visible FAQ section.
// Render that same data in the standard accordion without modifying the resource.
function getBlogSections(resource: ResourceDetail): ResourceSection[] {
  const hasFaq = (sections: ResourceSection[]): boolean => sections.some((section) =>
    section.type === "faq" || (section.type === "group" && hasFaq(section.sections)));
  if (!resource.faqs?.length || hasFaq(resource.sections)) return resource.sections;
  return [...resource.sections, {
    type: "faq",
    id: "frequently-asked-questions",
    title: "Frequently Asked Questions",
    items: resource.faqs,
  }];
}

function sectionAnchor(section: ResourceSection, index: number, headingLevel: 2 | 3) {
  if ("id" in section && section.id) return section.id;
  return headingLevel === 2 && "title" in section && section.title ? `article-section-${index + 1}` : undefined;
}

function getArticleOutline(sections: ResourceSection[], useSharedContents = false): OutlineItem[] {
  const explicitContents = sections.find((section) => section.type === "contents");
  if (explicitContents?.type === "contents") {
    // Preserve curated labels and anchor targets while moving the list into the shared layout.
    return useSharedContents ? explicitContents.items : [];
  }
  const items = sections.flatMap((section, index) => {
    if (!("title" in section) || !section.title) return [];
    const id = sectionAnchor(section, index, 2);
    const label = typeof section.title === "string"
      ? section.title
      : section.title.map(({ text }) => text).join("");
    return id ? [{ id, label }] : [];
  });
  return items.length >= 3 ? items : [];
}

function ArticleContentsLinks({ items }: { items: OutlineItem[] }) {
  return (
    <ul role="list" className="divide-y divide-primary/10 text-sm">
      {items.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} className="block py-2 leading-snug text-secondary underline-offset-4 hover:underline">{label}</a>
        </li>
      ))}
    </ul>
  );
}

function ArticleContents({ items, className = "" }: { items: OutlineItem[]; className?: string }) {
  return (
    <nav aria-label="Table of contents" className={`mb-6 rounded-xl border border-primary/10 bg-surface px-4 ${className}`}>
      <details className="group">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 font-semibold text-primary [&::-webkit-details-marker]:hidden">
          On this page <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-secondary group-open:rotate-180" />
        </summary>
        <ArticleContentsLinks items={items} />
      </details>
    </nav>
  );
}

function ArticleSections({
  sections,
  headingLevel = 2,
  useSharedContents = false,
}: {
  sections: ResourceSection[];
  headingLevel?: 2 | 3;
  useSharedContents?: boolean;
}) {
  let topicNumber = 0;

  return sections.map((section, index) => {
    // Do not filter the array: generated section anchors depend on the original index.
    if (useSharedContents && section.type === "contents") return null;
    const hasHeading = "title" in section && Boolean(section.title);
    const label = hasHeading
      ? formatTopicLabel(++topicNumber, headingLevel)
      : undefined;

    const content = (
      <RenderSection
        key={`${section.type}-${index}`}
        section={section}
        id={sectionAnchor(section, index, headingLevel)}
        label={label}
        headingLevel={headingLevel}
      />
    );

    // Untitled blocks continue the preceding topic without advancing its label.
    return !hasHeading && topicNumber > 0 ? (
      <div key={`${section.type}-${index}`} className="sm:pl-8">
        {content}
      </div>
    ) : content;
  });
}

function formatTopicLabel(number: number, headingLevel: 2 | 3) {
  if (headingLevel === 2) return `${number}.`;

  let letters = "";
  for (let value = number; value > 0; value = Math.floor((value - 1) / 26)) {
    letters = String.fromCharCode(65 + ((value - 1) % 26)) + letters;
  }
  return `${letters}.`;
}

function RenderSection({
  section,
  id,
  label,
  headingLevel,
}: {
  section: ResourceSection;
  id?: string;
  label?: string;
  headingLevel: 2 | 3;
}) {
  switch (section.type) {
    case "group":
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <ArticleSections sections={section.sections} headingLevel={3} />
        </ArticleSection>
      );
    case "contents":
      return <ArticleContents items={section.items} />;
    case "table":
      return (
        <div
          role="region"
          aria-label={section.caption}
          tabIndex={0}
          className="surface-panel my-8 overflow-x-auto rounded-2xl border border-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6">
            <caption className="sr-only">{section.caption}</caption>
            <thead className="bg-secondary/[0.14] text-primary">
              <tr>
                {section.headers.map((header) => (
                  <th key={header} scope="col" className="px-4 py-3 font-semibold">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-body">
              {section.rows.map(([name, ...values]) => (
                <tr key={name} className="border-t border-primary/10 even:bg-primary/[0.035]">
                  <th scope="row" className="px-4 py-4 align-top font-semibold text-primary">{name}</th>
                  {values.map((value, index) => (
                    <td key={section.headers[index + 1]} className="px-4 py-4 align-top">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "text":
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <div className="space-y-4">
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                <RichContent content={paragraph} />
              </p>
            ))}
          </div>
        </ArticleSection>
      );

    case "callout":
      return (
        <div className="my-7 overflow-hidden rounded-xl border border-secondary/20 bg-secondary/10">
          <div className="border-l-4 border-secondary p-4 md:p-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">
              {section.label}
            </p>

            <p className="mt-4 text-lg leading-8 text-primary">
              <RichContent content={section.text} />
            </p>
          </div>
        </div>
      );

    case "bullets": {
      const Marker = section.checklist ? Square : CheckCircle2;
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <ul className="space-y-4">
            {section.items.map((item, itemIndex) => (
              <li key={itemIndex} className="flex gap-3">
                <Marker className="mt-1.5 h-4 w-4 shrink-0 text-secondary" />

                <span>
                  <RichContent content={item} />
                </span>
              </li>
            ))}
          </ul>
        </ArticleSection>
      );
    }

    case "steps":
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <div className="grid gap-4">
            {section.items.map((item, stepIndex) => (
              <div
                key={stepIndex}
                className="flex gap-3 rounded-xl border border-primary/10 bg-white p-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary/10 text-sm font-medium text-secondary">
                  {stepIndex + 1}
                </span>

                <p className="pt-1 text-body">
                  <RichContent content={item} />
                </p>
              </div>
            ))}
          </div>
        </ArticleSection>
      );

    case "status":
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <StatusGrid items={section.items} />
        </ArticleSection>
      );
    case "image":
      return (
        <figure className="my-8">
          <div className="surface-panel overflow-hidden rounded-[2rem] border border-primary/10 p-2 shadow-soft md:p-3">
            <picture
              className="relative block aspect-(--image-ratio) overflow-hidden rounded-[1.6rem] bg-surface max-sm:aspect-(--mobile-ratio)"
              style={{
                "--image-ratio": section.aspectRatio ?? "16 / 8",
                "--mobile-ratio": section.mobileImage?.aspectRatio ?? "var(--image-ratio)",
              } as CSSProperties}
            >
              {section.mobileImage && (
                <source media="(width < 40rem)" srcSet={section.mobileImage.src} />
              )}
              <Image
                src={section.src}
                alt={section.alt}
                fill
                loading="lazy"
                sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(100vw - 88px), (max-width: 1343px) calc(100vw - 424px), 920px"
              />
            </picture>
          </div>

          {section.caption && (
            <figcaption className="mt-4 text-center text-sm italic leading-6 text-body">
              {section.caption}
            </figcaption>
          )}
        </figure>
      );
    case "faq":
      return (
        <ArticleSection id={id} label={label} title={section.title} headingLevel={headingLevel}>
          <div className="space-y-3">
            {section.items.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[1.5rem] border border-primary/10 bg-primary/[0.045]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-medium text-primary md:px-6">
                  <span>{faq.question}</span>

                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-primary/10 text-secondary transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <div className="border-t border-primary/8 px-5 py-5 text-sm leading-7 text-body md:px-6">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </ArticleSection>
      );
    case "repeatable-lab":
      return <RepeatableLabDiagram />;

    case "release-decision":
      return <ReleaseDecisionDiagram />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* STANDARD ARTICLE SECTION                                                   */
/* -------------------------------------------------------------------------- */

function ArticleSection({
  id,
  label,
  title,
  children,
  headingLevel = 2,
}: {
  id?: string;
  label?: string;
  title?: RichText;
  children: React.ReactNode;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <section id={id} className={`border-t border-primary/8 py-8 first:border-t-0 first:pt-0${id ? " scroll-mt-28" : ""}`}>
      {title && (
        <div className="grid grid-cols-[minmax(1.65rem,auto)_minmax(0,1fr)] items-baseline gap-x-2">
          <span className="text-sm font-medium tabular-nums text-secondary">
            {label}
          </span>

          <Heading className={headingLevel === 3
            ? "text-xl font-medium tracking-[-0.035em] text-primary md:text-2xl"
            : "text-2xl font-medium tracking-[-0.035em] text-primary md:text-3xl"}>
            <RichContent content={title} />
          </Heading>
        </div>
      )}

      <div
        className={
          title
            ? "mt-4 text-base leading-[1.75] text-body sm:pl-8"
            : "text-base leading-8 text-body"
        }
      >
        {children}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* PASS / REVIEW / STOP                                                       */
/* -------------------------------------------------------------------------- */

function StatusGrid({
  items,
}: {
  items: {
    title: string;
    text: string;
  }[];
}) {
  const icons = [CheckCircle2, CircleAlert, ShieldCheck];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item, index) => {
        const Icon = icons[index] ?? CheckCircle2;

        return (
          <div
            key={item.title}
            className="rounded-[1.6rem] border border-primary/10 bg-primary/[0.05] p-6"
          >
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary/10 text-secondary">
              <Icon className="h-5 w-5" />
            </span>

            <h3 className="mt-5 text-lg font-medium text-primary">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-body">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SIDEBAR                                                                    */
/* -------------------------------------------------------------------------- */

function getRelatedPosts(slugs: string[] = []) {
  return slugs.flatMap((slug) => {
    const post = getResourceDetail("blogs", slug);
    return post ? [post] : [];
  });
}

function AuthorBio({ resource }: { resource: ResourceDetail }) {
  if (!resource.author && resource.type !== "blogs") return null;
  const author = resource.author;
  return (
    <section id="author" aria-labelledby="author-heading" className="mt-12 scroll-mt-28 rounded-[2rem] border border-primary/10 bg-primary/[0.045] p-6 md:p-8">
      <h2 id="author-heading" className="text-xl font-medium text-primary">About the author</h2>
      <p className="mt-4 font-medium text-secondary">{author
        ? <a href={author.url} rel="author" className="hover:text-primary">{author.name}</a>
        : "Elevro Insight"}</p>
      {author && (
        <>
          <p className="mt-1 text-sm text-body">{author.role}</p>
          {author.bio.map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-7 text-body">{paragraph}</p>)}
          {author.linkedinUrl && <a href={author.linkedinUrl} rel="me" className="mt-4 inline-block text-sm font-medium text-secondary hover:text-primary">Connect on LinkedIn</a>}
        </>
      )}
    </section>
  );
}

function RelatedPosts({ resource }: { resource: ResourceDetail }) {
  const posts = getRelatedPosts(resource.relatedPostSlugs);
  if (!posts.length) return null;
  return (
    <section aria-labelledby="related-posts-heading" className="mt-14">
      <h2 id="related-posts-heading" className="text-2xl font-medium text-primary">Related posts</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/resources/blogs/${post.slug}`} className="rounded-[1.5rem] border border-primary/10 bg-primary/[0.045] p-5 transition hover:border-secondary/40 hover:bg-primary/[0.075]">
            <p className="text-xs uppercase tracking-wide text-secondary">{post.category}</p>
            <h3 className="mt-3 text-lg font-medium leading-7 text-primary">{post.title}</h3>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-secondary">Read post <ArrowRight className="h-4 w-4" /></span>
          </Link>
        ))}
      </div>
      <DescriptionIndex items={posts.map(({title,excerpt}) => ({title,text:excerpt}))} label="Related article summaries" />
    </section>
  );
}

function formatArticleDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

function formatResourceType(type: string) {
  if (type === "case-studies") {
    return "Case Studies";
  }

  if (type === "whitepapers") {
    return "Whitepapers";
  }

  return "Blogs";
}
