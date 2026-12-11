function serviceLink<Slug extends string>(slug: Slug, label: string) {
  return { slug, label, href: `/services/${slug}` as const };
}

export const serviceLinks = {
  strategy: serviceLink("product-strategy-architecture", "Product Strategy & Architecture"),
  digital: serviceLink("digital-engineering", "Web, Mobile & API Engineering"),
  embedded: serviceLink("embedded-iot-engineering", "Embedded, IoT & Hardware Engineering"),
  cloud: serviceLink("cloud-engineering", "Cloud Engineering & CloudOps"),
  ai: serviceLink("artificial-intelligence", "AI & Applied ML"),
  quality: serviceLink("intelligent-quality-engineering", "Quality Engineering & Test Automation"),
  delivery: serviceLink("product-enablement", "DevOps & Release Engineering"),
};

export const serviceOfferings = [
  serviceLinks.strategy,
  serviceLinks.digital,
  serviceLinks.embedded,
  serviceLinks.ai,
  serviceLinks.quality,
  serviceLinks.delivery,
  serviceLinks.cloud,
];

export const automationSections = {
  framework: "test-automation-framework",
  coverage: "automation-coverage",
  accelerators: "automation-accelerators",
} as const;

export const automationAcceleratorsHref = `${serviceLinks.quality.href}#${automationSections.accelerators}`;

export type ServiceSlug = (typeof serviceLinks)[keyof typeof serviceLinks]["slug"];
