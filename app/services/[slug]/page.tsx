// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import { CheckCircle2, Layers3 } from "lucide-react";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import ContentDetails from "@/components/ContentDetails";
import { PageCTA, PageHero, SectionTitle } from "@/components/PageBlocks";
import { services } from "@/lib/elevro-data";
import Card from "@/components/Card";
import { seoPages } from "@/lib/site-config";
import Link from "next/link";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const seo = seoPages.services[slug as keyof typeof seoPages.services];

  return {
    title: seo?.metaTitle ?? `${service?.title ?? "Service"} | Elevro`,
    description: seo?.metaDescription ?? service?.short,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: seo?.metaTitle ?? `${service?.title ?? "Service"} | Elevro`,
      description: seo?.metaDescription ?? service?.short,
      url: `https://www.elevro.com/services/${slug}`,
      siteName: "Elevro",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.metaTitle ?? `${service?.title ?? "Service"} | Elevro`,
      description: seo?.metaDescription ?? service?.short,
      images: ["/og-image.png"],
    },
  };
}
function CapabilityText({
  text,
}: {
  text: string | { text: string; href?: string }[];
}) {
  if (typeof text === "string") {
    return <>{text}</>;
  }

  return (
    <>
      {text.map((part, index) =>
        part.href ? (
          <Link
            key={`${part.text}-${index}`}
            href={part.href}
            className="
              font-medium
              text-secondary
              underline
              decoration-secondary/35
              underline-offset-4
              transition
              duration-200
              hover:text-primary
              hover:decoration-primary/50
            "
          >
            {part.text}
          </Link>
        ) : (
          <span key={`${part.text}-${index}`}>{part.text}</span>
        ),
      )}
    </>
  );
}
export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  const Icon = service.icon;
  const seo = seoPages.services[slug as keyof typeof seoPages.services];
  return (
    <main>
      <PageHero
        eyebrow="Service"
        title={seo?.h1 ?? service.title}
        text={service.hero}
        summary={({"intelligent-quality-engineering": "AI-assisted testing across software, embedded, IoT and hardware.","product-enablement": "From product discovery to reliable, repeatable releases.","artificial-intelligence": "Practical AI for testing, automation and engineering workflows.","cloud-engineering": "Scalable cloud infrastructure and dependable operations.","digital-engineering": "Web, mobile, backend and connected product engineering."} as Record<string,string>)[slug] ?? service.hero}
      />

      <section className="px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Capabilities"
            title="What Elevro delivers in this service."
          />

          <div className="mt-10 grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:items-start">
            {/* Delivery Stack Card */}
            <div className="clean-card min-w-0 rounded-2xl border border-primary/10 bg-white p-5 lg:sticky lg:top-28">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/[0.10] text-secondary">
                <Icon className="h-7 w-7" />
              </span>

              <h2 className="mt-4 text-xl font-semibold text-primary">Delivery Stack</h2>

              <div className="mt-5 grid gap-2">
                {service.stack.map((item, index) => (
                  <div
                    key={item}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-primary/8 bg-surface px-3 py-2.5 text-sm text-body"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-secondary/10 text-xs font-semibold text-secondary" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Capability Cards */}
            <div className="grid min-w-0 content-start gap-3 sm:grid-cols-2">
              {service.capabilities.map((item, index) => (
                <Card index={index} key={index}>
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary" aria-hidden="true">
                      <Layers3 className="h-5 w-5" />
                    </span>
                    <h3 className="min-w-0 pt-1 text-base font-semibold leading-snug text-primary">{item.title}</h3>
                  </div>

                </Card>
              ))}
              <div className="sm:col-span-2">
                <ContentDetails label="Explore all technical capabilities">
                  <dl className="description-index">
                    {service.capabilities.map((item) => (
                      <div key={item.title}><dt>{item.title}</dt><dd><CapabilityText text={item.text} /></dd></div>
                    ))}
                  </dl>
                </ContentDetails>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid w-full min-w-0 max-w-7xl gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <SectionTitle
              eyebrow="Outcomes"
              title="Business and engineering impact."
            />

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {service.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-center gap-4 clean-card rounded-xl border border-primary/10 bg-white px-4 py-3 sm:px-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/[0.10] text-secondary" aria-hidden="true">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 text-sm font-semibold leading-snug text-primary [overflow-wrap:anywhere]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <SectionTitle
              eyebrow="Technologies"
              title="Tools and platforms used."
            />

            <div className="mt-6 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-primary/10 bg-white px-3 py-2 text-sm font-medium text-body"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedCaseStudies serviceSlug={slug} />
      <PageCTA />
    </main>
  );
}
