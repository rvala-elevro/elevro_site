function serviceLink<Slug extends string>(slug: Slug, label: string) {
  return { slug, label, href: `/services/${slug}` as const };
}

export const serviceLinks = {
  strategy: serviceLink("product-strategy-architecture", "Product Strategy & Architecture"),
  hardware: serviceLink("hardware-system-engineering", "Hardware & System Engineering"),
  embedded: serviceLink("embedded-iot-engineering", "Device Software Engineering"),
  digital: serviceLink("digital-engineering", "Digital Engineering"),
  ai: serviceLink("artificial-intelligence", "AI Engineering"),
  quality: serviceLink("intelligent-quality-engineering", "Intelligent Quality Engineering"),
  cloud: serviceLink("cloud-engineering", "CloudOps & Cloud Engineering"),
  delivery: serviceLink("product-enablement", "DevOps & Release Engineering"),
};

export const serviceOfferings = Object.values(serviceLinks);

export type SectionDestination =
  | { href: string; sectionId?: string }
  | { href?: never; sectionId: string };

export const automationSections = {
  framework: "test-automation-framework",
  coverage: "automation-coverage",
  accelerators: "automation-accelerators",
} as const;

export type ServiceSlug = (typeof serviceLinks)[keyof typeof serviceLinks]["slug"];
