import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EngineeringService from "@/components/EngineeringService";
import DeviceSoftware from "@/components/DeviceSoftware";
import ProductStrategy from "@/components/ProductStrategy";
import HardwareEngineering from "@/components/HardwareEngineering";
import ReleaseEngineeringServices from "@/components/ReleaseEngineeringServices";
import { serviceLinks, type ServiceSlug } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { seoPages, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

const servicePages: Record<ServiceSlug, ComponentType> = {
  [serviceLinks.strategy.slug]: ProductStrategy,
  [serviceLinks.hardware.slug]: HardwareEngineering,
  [serviceLinks.embedded.slug]: DeviceSoftware,
  [serviceLinks.digital.slug]: () => <EngineeringService slug={serviceLinks.digital.slug} />,
  [serviceLinks.ai.slug]: () => <EngineeringService slug={serviceLinks.ai.slug} />,
  [serviceLinks.quality.slug]: () => <EngineeringService slug={serviceLinks.quality.slug} />,
  [serviceLinks.cloud.slug]: () => <EngineeringService slug={serviceLinks.cloud.slug} />,
  [serviceLinks.delivery.slug]: ReleaseEngineeringServices,
};

export function generateStaticParams() {
  return Object.values(serviceLinks).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = Object.values(serviceLinks).find((item) => item.slug === slug);
  if (!service) notFound();

  const { metaTitle: title, metaDescription: description } = seoPages.services[service.slug];

  return {
    title,
    description,
    alternates: { canonical: service.href },
    openGraph: {
      title,
      description,
      type: "website",
      url: new URL(service.href, siteConfig.url).href,
      siteName: siteConfig.name,
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = Object.values(serviceLinks).find((item) => item.slug === slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  const ServicePage = servicePages[service.slug];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label,
    serviceType: detail.serviceType ?? service.label,
    description: detail.hero,
    url: new URL(service.href, siteConfig.url).href,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <ServicePage />
    </main>
  );
}
