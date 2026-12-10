// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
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
      />

      <section className="px-4 py-14 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Capabilities"
            title="What Elevro delivers in this service."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_2fr] lg:items-start">
            {/* Delivery Stack Card */}
            <div className="rounded-4xl border border-primary/10 bg-surface p-8 shadow-card lg:sticky lg:top-28">
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-secondary/[0.14]">
                <Icon className="h-9 w-9" />
              </span>

              <h2 className="mt-8 text-3xl font-medium">Delivery Stack</h2>

              <div className="mt-6 grid gap-3">
                {service.stack.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-primary/10 bg-primary/[0.05] px-4 py-3 text-body"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Capability Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {service.capabilities.map((item, index) => (
                <Card index={index} key={index}>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-secondary text-secondary">
                    ✓
                  </span>

                  <h3 className="mt-10 text-2xl font-medium">{item.title}</h3>

                  <p className="mt-5 leading-8 text-body">
                    <CapabilityText text={item.text} />
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid w-full min-w-0 max-w-7xl gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <SectionTitle
              eyebrow="Outcomes"
              title="Business and engineering impact."
            />

            <ul className="mt-8 grid gap-3 sm:mt-10 sm:gap-4">
              {service.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-center gap-4 rounded-2xl border border-primary/10 bg-white px-4 py-4 shadow-soft sm:px-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary/[0.10] text-secondary" aria-hidden="true">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 text-base font-semibold leading-relaxed text-primary [overflow-wrap:anywhere] sm:text-lg">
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

            <div className="mt-10 flex flex-wrap gap-3">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-primary/10 bg-primary/[0.055] px-5 py-3 text-sm font-bold text-body"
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
