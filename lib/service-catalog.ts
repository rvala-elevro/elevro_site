function serviceLink<Slug extends string>(slug: Slug, label: string) {
  return { slug, label, href: `/services/${slug}` as const };
}

export const serviceLinks = {
  strategy: serviceLink("product-strategy-architecture", "Product Strategy & Architecture"),
  digital: serviceLink("digital-engineering", "Web, Mobile & API Engineering"),
  embedded: serviceLink("embedded-iot-engineering", "Embedded, IoT & Hardware Engineering"),
  cloud: serviceLink("cloud-engineering", "Cloud & Platform Engineering"),
  ai: serviceLink("artificial-intelligence", "AI & Applied ML"),
  quality: serviceLink("intelligent-quality-engineering", "Quality Engineering & Test Automation"),
  delivery: serviceLink("product-enablement", "DevOps & Release Engineering"),
};

export const serviceOfferings = [
  serviceLinks.strategy,
  serviceLinks.digital,
  serviceLinks.embedded,
  serviceLinks.cloud,
  serviceLinks.ai,
  serviceLinks.quality,
];

export type ServiceSlug = (typeof serviceLinks)[keyof typeof serviceLinks]["slug"];
