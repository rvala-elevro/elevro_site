import {
  Blocks, ChartNoAxesCombined, Handshake, MousePointerClick,
  Rocket, Route, ShieldCheck, UsersRound, Workflow,
} from "lucide-react";
import { caseStudyDetails } from "./case-studies";
import { lifecyclePhases } from "./product-lifecycle";
import { serviceLinks, type ServiceSlug } from "./service-catalog";

// Keep the same phase order, icons and deep links as the shared lifecycle.
const processCopy: Record<string, { title: string; caption: string }> = {
  discover: { title: "Discover", caption: "Define users, risks and the first release." },
  design: { title: "Design", caption: "Prototype key flows and choose the architecture." },
  build: { title: "Develop", caption: "Integrate features into a working build." },
  validate: { title: "Validate", caption: "Test critical journeys and report release risks." },
  release: { title: "Deploy", caption: "Launch in stages with a rollback plan." },
  evolve: { title: "Evolve", caption: "Plan improvements from usage and feedback." },
};

export const processSteps = lifecyclePhases.map(({ id, label, caption, icon, links }) => ({
  ...(processCopy[id] ?? { title: label, caption }),
  icon,
  links,
}));

export const serviceDescriptions: Record<ServiceSlug, string> = {
  [serviceLinks.strategy.slug]: "Define the MVP and prove UX and architecture choices.",
  [serviceLinks.hardware.slug]: "Select components, prototype boards and prepare for production.",
  [serviceLinks.embedded.slug]: "Build firmware for wireless audio, smart homes and industrial IoT.",
  [serviceLinks.digital.slug]: "Build and modernize web and mobile apps, APIs and data platforms.",
  [serviceLinks.ai.slug]: "Build predictive models, recommendation systems and generative AI tools.",
  [serviceLinks.quality.slug]: "Build AI-assisted test automation frameworks for apps, APIs and embedded protocols.",
  [serviceLinks.cloud.slug]: "Use infrastructure automation to manage cloud security, reliability and cost.",
  [serviceLinks.delivery.slug]: "Connect CI/CD pipelines, release controls and observability dashboards.",
};

export const technologies = [
  ["Web & UX", "Figma, React, Next.js, TypeScript"],
  ["Mobile", "iOS and Android SDKs, Appium"],
  ["Backend & data", "Python, REST APIs, MySQL"],
  ["Cloud & infrastructure", "AWS, Azure, Google Cloud, Terraform"],
  ["AI & machine learning", "Predictive models, generative AI, retrieval"],
  ["Quality & DevOps", "Pytest, Playwright, GitHub Actions, Docker, Kubernetes"],
  ["Embedded systems", "FreeRTOS, embedded Linux, I²C, SPI, CAN bus"],
  ["Connectivity & IoT", "BLE, Wi-Fi, Matter, Zigbee, MQTT, NFC, LoRaWAN"],
];

export const challenges = [
  { icon: ChartNoAxesCombined, title: "Traffic spikes", solution: "Load-test APIs and tune cloud capacity to keep response times stable." },
  { icon: Blocks, title: "Legacy systems", solution: "Migrate one workflow at a time behind stable APIs to limit disruption." },
  { icon: Rocket, title: "Slow releases", solution: "Automate builds and tests in CI/CD to shorten release cycles." },
  { icon: Workflow, title: "Technical debt", solution: "Add regression tests so teams can refactor shared code safely." },
  { icon: MousePointerClick, title: "Checkout drop-offs", solution: "Test checkout with real users and remove steps that block purchases." },
  { icon: ShieldCheck, title: "Manual regression testing", solution: "Use AI to select tests most likely to catch defects in each change." },
];

export const comparison = [
  ["Ownership", "Own the product from discovery through operation.", "Deliver the features in a defined scope."],
  ["Scale", "Plan capacity and adjust it as usage grows.", "Build to agreed performance targets."],
  ["User experience", "Test prototypes and refine real user journeys.", "Implement the specified screens and flows."],
  ["Iteration", "Use feedback and telemetry to plan releases.", "Schedule changes against the project backlog."],
  ["Success", "Track adoption, reliability and user outcomes.", "Check acceptance criteria and delivery milestones."],
];

export const engagementModels = [
  { icon: Route, title: "Project delivery", fit: "Reach a defined milestone, such as a prototype or launch." },
  { icon: Blocks, title: "Product squad", fit: "Give one team ownership from design through release." },
  { icon: UsersRound, title: "Dedicated team", fit: "Keep the same engineers across successive releases." },
  { icon: Handshake, title: "Co-development", fit: "Add specialist expertise while your team leads delivery." },
];

export const industryChallenges: Record<string, string> = {
  "consumer-electronics": "Test firmware, mobile controls and wireless audio together.",
  "healthcare-medtech": "Trace connected health data from device to app for quality reviews.",
  "ecommerce-retail": "Keep checkout, payments and inventory in sync across storefronts.",
  "automotive-infotainment": "Validate calls, media and connectivity on Android Auto and AAOS.",
  "smart-home-iot-matter": "Verify Matter setup and control across apps, hubs and devices.",
  "cloud-saas-platforms": "Check API performance and cloud reliability as usage grows.",
};

export const featuredStudies = [
  {
    slug: "cloud-iot-development",
    area: "Cloud & IoT",
    title: "Tracking updates when devices go offline",
    result: "Device telemetry revealed update status across the fleet. Terraform and Azure DevOps made deployments repeatable.",
  },
  {
    slug: "wireless-audio-product-engineering-tool",
    area: "Web & audio systems",
    title: "Configuring audio modules from a browser",
    result: "A web tool linked API commands to I²C diagnostics so engineers could trace each change to the module’s response.",
  },
  {
    slug: "android-auto-automation",
    area: "Mobile & automotive",
    title: "Testing Android Auto after reconnection",
    result: "CI pipelines repeated call and media tests across three connections — USB, Bluetooth and Wi-Fi.",
  },
].map(({ slug, ...summary }) => {
  const study = caseStudyDetails.find((entry) => entry.slug === slug);
  if (!study) throw new Error(`Unknown homepage case study: ${slug}`);
  return {
    ...summary,
    href: `/resources/case-studies/${study.slug}`,
    image: study.heroImage,
    alt: study.heroImageAlt,
  };
});

export const homeFaqs = [
  {
    question: "How much do product engineering services cost?",
    answer: "Cost depends on the features, platforms, integrations and testing your release needs. Share your current build or brief and target milestone. We can then estimate the work by phase and identify the decisions that affect the budget most.",
  },
  {
    question: "How long does it take to launch a product?",
    answer: "The timeline depends on the first usable release. A web prototype may need only design and API work, while a connected device also needs hardware lead time, firmware integration and lab testing. We map those dependencies before proposing a launch date.",
  },
  {
    question: "Can we engage a specialist for one service?",
    answer: "You can engage a specialist for one area, such as a mobile app, cloud migration or test framework. For end-to-end delivery, an architect coordinates the design, engineering, quality and operations roles your product needs.",
  },
  {
    question: "Can Elevro work with our existing technology stack?",
    answer: "Yes. We review your codebase, infrastructure, team skills and operating constraints. We can extend the current stack or prototype a replacement for a component that limits scale, reliability or maintainability.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer: "The project agreement defines ownership and handover of source code, designs and documentation. It should also identify pre-existing tools and third-party components, which may carry separate licenses.",
  },
  {
    question: "What maintenance and support are available after launch?",
    answer: "Ongoing support can include monitoring, incident investigation, security updates, regression testing and feature releases. We agree on coverage, response expectations and responsibilities with your team.",
  },
  {
    question: "How does Elevro use AI in development and testing?",
    answer: "We use AI to suggest test cases, prioritize regression tests and identify changes with higher defect risk. Engineers review the suggestions and use test results and production signals to make release decisions.",
  },
];
