import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AudioLines,
  BrainCircuit,
  Braces,
  CircuitBoard,
  CloudCog,
  Compass,
  Cpu,
  Database,
  Factory,
  GitBranch,
  Layers3,
  LayoutTemplate,
  Monitor,
  Network,
  Radio,
  MonitorSmartphone,
  Rocket,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import { firmwareDeliverables, firmwareTools } from "@/lib/device-software";
import { hardwareDetail } from "@/lib/hardware-engineering";
import { strategyServices, deliverables } from "@/lib/product-strategy";
import { strategyStages } from "@/lib/strategy-roadmap";
import { serviceLinks, type ServiceSlug } from "@/lib/service-catalog";

type Capability = {
  icon: LucideIcon;
  id?: string;
  title: string;
  text: string | { text: string; href?: string }[];
};

type ServiceDetail = {
  icon: LucideIcon;
  serviceType?: string;
  short: string;
  hero: string;
  highlights: string[];
  capabilities: Capability[];
  deliverables: string[];
  outcomes: string[];
  tools: string[];
};

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  [serviceLinks.strategy.slug]: {
    icon: Compass,
    short: "Define your first release, test the riskiest assumption and give your hardware, software and cloud teams one build plan.",
    hero: "Elevro’s IoT consulting services help product and engineering teams turn a user need into a minimum viable product (MVP), a system architecture and a roadmap for delivery.",
    highlights: ["Discovery", "System design", "Proof of concept"],
    capabilities: strategyServices,
    deliverables: deliverables.map(([name]) => name),
    outcomes: strategyStages.map(({ outcome }) => outcome),
    tools: strategyStages.flatMap(({ tools }) => [...tools]),
  },
  [serviceLinks.digital.slug]: {
    icon: MonitorSmartphone,
    short: "Design and build enterprise web apps, iOS and Android apps, backends and APIs.",
    hero: "Build enterprise web, mobile and SaaS products with a team that owns the user experience, application architecture, backend development and integrations. Engage Elevro for one application or for delivery across the stack.",
    highlights: ["Enterprise web", "Mobile apps", "Backends & APIs"],
    capabilities: [
      {
        id: "enterprise-web",
        icon: Monitor,
        title: "Enterprise Web Applications",
        text: "Build responsive enterprise portals, SaaS applications and operational dashboards. Design for accessibility, role-based workflows, performance and scale.",
      },
      {
        id: "mobile-apps",
        icon: Smartphone,
        title: "Mobile Application Development",
        text: "Build iOS and Android apps for standalone products or connected-device workflows, including onboarding, provisioning and device control.",
      },
      {
        id: "backends-apis",
        icon: Braces,
        title: "Backend, API & Data Engineering",
        text: "Develop data models, application services and APIs. Integrate authentication, business systems and third-party services with clear API contracts and data flows.",
      },
      {
        icon: LayoutTemplate,
        title: "UX & Frontend Engineering",
        text: "Take Figma prototypes and design systems into production with reusable JavaScript components, responsive layouts and accessible interactions.",
      },
      {
        icon: Network,
        title: "Product Integration & Modernization",
        text: [
          { text: "Integrate existing and new components across applications, " },
          { text: "connected devices", href: serviceLinks.embedded.href },
          { text: " and " },
          { text: "cloud platforms", href: serviceLinks.cloud.href },
          { text: ". Plan updates around the workflows your users depend on." },
        ],
      },
    ],
    deliverables: ["Web and mobile applications", "Backend services and API documentation", "Reusable UI components", "Integrated build ready for validation"],
    outcomes: ["Consistent user journeys", "Reusable, documented APIs", "Maintainable application architecture", "Products designed to scale"],
    tools: ["Figma", "JavaScript", "TypeScript", "React", "Next.js", "iOS", "Android", "REST APIs", "MySQL"],
  },
  [serviceLinks.hardware.slug]: hardwareDetail,
  [serviceLinks.embedded.slug]: {
    icon: Cpu,
    short: "Build the firmware, drivers and connectivity that make a device work in the field.",
    hero: "Our embedded firmware development services cover the software that starts the board, controls its peripherals and connects it to apps and cloud services. We build board support packages (BSPs), device drivers and wireless stacks, then test firmware over-the-air (FOTA) updates on the target hardware.",
    highlights: ["Embedded firmware & SDKs", "Wireless connectivity", "Audio & industrial IoT"],
    capabilities: [
      {
        icon: CircuitBoard,
        title: "Board Support & Device Drivers",
        text: [
          { text: "Bring up clocks, memory and peripheral drivers with " },
          { text: "Hardware & System Engineering", href: serviceLinks.hardware.href },
          { text: ". Trace startup from reset to the first sensor reading." },
        ],
      },
      {
        icon: Braces,
        title: "Embedded Firmware & SDKs",
        text: "Build FreeRTOS tasks and Embedded Linux services. Give application developers SDKs with examples for sensor data, power modes and device control.",
      },
      {
        icon: Radio,
        title: "Wireless Connectivity & Matter",
        text: "Integrate the wireless stack and test setup, commands and reconnection across phones, gateways and Matter controllers.",
      },
      {
        icon: AudioLines,
        title: "Audio Devices & Systems",
        text: "Connect wireless audio modules to companion apps and configuration tools. Verify channel routing, playback and source changes.",
      },
      {
        icon: Factory,
        title: "Industrial IoT & Manufacturing Readiness",
        text: "Connect sensors and industrial equipment to gateways. Build tools to flash, configure and verify each unit on the production line.",
      },
      {
        icon: CloudCog,
        title: "Device-to-Cloud Integration",
        text: [
          { text: "Link device telemetry to " },
          { text: "mobile apps and APIs", href: serviceLinks.digital.href },
          { text: ". Trace commands back to the device during " },
          { text: "hardware-in-the-loop and protocol validation", href: serviceLinks.quality.href },
          { text: "." },
        ],
      },
    ],
    deliverables: firmwareDeliverables.map(([name]) => name),
    outcomes: ["Firmware running on target hardware", "Interoperable connected workflows", "Repeatable device provisioning", "Firmware ready for production validation"],
    tools: [...firmwareTools, "Matter", "BLE", "Wi-Fi", "Thread", "Zigbee", "LoRaWAN", "NFC", "MQTT", "I²C", "SPI", "CAN", "Modbus", "BSP", "FOTA", "HIL"],
  },
  [serviceLinks.cloud.slug]: {
    icon: CloudCog,
    short: "Build cloud-native platforms and operate them with CloudOps, observability and cost controls.",
    hero: "Architect, develop and operate scalable cloud platforms for SaaS, enterprise and connected products. Elevro designs the services, data flows and infrastructure that run the product and supports them through launch and growth.",
    highlights: ["Infrastructure as code", "Observability", "Cost & scale"],
    capabilities: [
      {
        icon: CloudCog,
        title: "Cloud Architecture & Platform Development",
        text: "Design cloud-native services and data pipelines across AWS, Azure or Google Cloud. Choose managed, containerized or serverless infrastructure around the workload.",
      },
      {
        icon: ServerCog,
        title: "Modernization & Infrastructure as Code",
        text: "Plan migrations and provision repeatable environments using Terraform, Ansible or Puppet. Manage deployment configuration, scaling and infrastructure changes consistently.",
      },
      {
        icon: Activity,
        title: "CloudOps, Observability & Reliability",
        text: "Set up CloudOps workflows for monitoring, logging, alerting, incident response, backups and recovery. Track capacity, reliability and cloud costs using operational dashboards and runbooks.",
      },
      {
        icon: Database,
        title: "IoT Cloud & Connected Platforms",
        text: "Build device provisioning, telemetry ingestion, event processing, fleet management and firmware over-the-air updates with services such as Azure IoT Hub and Device Provisioning Service.",
      },
      {
        icon: Workflow,
        title: "DevOps & Continuous Delivery",
        text: [
          { text: "Use our " },
          { text: "release engineering services", href: serviceLinks.delivery.href },
          { text: " to promote tested builds across environments, enforce approval policies and rehearse rollback." },
        ],
      },
    ],
    deliverables: ["Cloud architecture and platform services", "Versioned infrastructure and environment setup", "Operational dashboards, alerts and runbooks", "Scaling and cost management plan"],
    outcomes: ["Repeatable cloud environments", "Observable services", "Capacity aligned to demand", "Reliable cloud releases"],
    tools: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", "Puppet", "Azure IoT Hub"],
  },
  [serviceLinks.ai.slug]: {
    icon: BrainCircuit,
    short: "Add predictive, generative and workflow intelligence to products and engineering systems.",
    hero: "Develop AI and machine learning capabilities for products, operational workflows and engineering teams. Start with the right use case and data, evaluate a proof of concept and integrate the model into the product or workflow.",
    highlights: ["Predictive ML", "Generative AI", "Model evaluation"],
    capabilities: [
      {
        icon: BrainCircuit,
        title: "Applied Machine Learning",
        text: "Use classification, prediction, anomaly detection or recommendations to support product decisions. Assess data quality, establish baselines and measure model performance for the use case.",
      },
      {
        icon: Workflow,
        title: "Generative AI & Workflow Automation",
        text: "Build assistants and automations for knowledge retrieval, document processing, summaries and engineering workflows. Evaluate output quality and design human review where needed.",
      },
      {
        icon: Network,
        title: "Model Integration & Deployment",
        text: "Expose ML capabilities through product APIs or integrate models into existing workflows. Evaluate cloud or local deployment based on data, latency and operational constraints.",
      },
      {
        icon: Activity,
        title: "Engineering Intelligence & AIOps",
        text: [
          { text: "Use build, test and telemetry signals for defect analysis, release risk and operational triage. AI-based testing, generative AI for QA and regression prioritization are part of " },
          { text: serviceLinks.quality.label, href: serviceLinks.quality.href },
          { text: "." },
        ],
      },
    ],
    deliverables: ["Use-case and data assessment", "Evaluated AI proof of concept", "Model or AI feature integration", "Evaluation criteria and monitoring plan"],
    outcomes: ["Measurable model performance", "Less repetitive engineering work", "Earlier visibility into operational risk", "AI features with defined review criteria"],
    tools: ["Python", "Machine learning", "Generative AI", "Model evaluation", "API integration", "Local or cloud deployment"],
  },
  [serviceLinks.quality.slug]: {
    icon: ShieldCheck,
    short: "Reusable QA and test automation across applications, devices, cloud and releases.",
    hero: "Build one quality engineering practice across web, mobile, APIs, cloud, firmware, hardware and connected devices. Elevro combines functional and non-functional testing, reusable test automation framework components, automation accelerators and QAOps.",
    highlights: ["QA", "Reusable test frameworks", "QAOps"],
    capabilities: [
      {
        icon: Layers3,
        title: "Test Strategy & Automation Frameworks",
        text: "Define risk-based coverage for functional, integration, regression and end-to-end testing. Reuse scenarios, fixtures, page objects, API clients, device drivers and lab controls across suites.",
      },
      {
        icon: MonitorSmartphone,
        title: "Web, Mobile, API & Cloud Testing",
        text: [
          { text: "Validate enterprise web, iOS and Android apps, APIs, databases and " },
          { text: "cloud applications", href: serviceLinks.cloud.href },
          { text: ". Cover critical user flows, visual regression, accessibility, performance and security requirements." },
        ],
      },
      {
        icon: CircuitBoard,
        title: "Embedded, Wireless & Hardware Validation",
        text: [
          { text: "Validate firmware, smart audio, automotive infotainment, industrial devices and " },
          { text: "IoT and Matter products", href: "/industries/smart-home-iot-matter" },
          { text: " through hardware-in-the-loop, protocol and interoperability testing. Cover BLE, Wi-Fi, Thread, Zigbee, NFC, LoRaWAN and MQTT across " },
          { text: "consumer electronics", href: "/industries/consumer-electronics" },
          { text: " and connected systems." },
        ],
      },
      {
        icon: BrainCircuit,
        title: "AI-Powered Testing & Generative AI for QA",
        text: [
          { text: "Use " },
          { text: "AI engineering", href: serviceLinks.ai.href },
          { text: " for test design, regression prioritization and defect triage. Apply " },
          { text: "generative AI in software testing", href: "/resources/blogs/how-generative-ai-is-transforming-software-quality-assurance" },
          { text: " to generate scripts and synthetic test data with human review." },
        ],
      },
      {
        icon: ShieldCheck,
        title: "QAOps, Quality Gates & Release Evidence",
        text: [
          { text: "Integrate automated tests, coverage and actionable reporting into " },
          { text: "CI/CD and release workflows", href: serviceLinks.delivery.href },
          { text: " so teams can make release decisions using traceable evidence." },
        ],
      },
    ],
    deliverables: ["Risk-based test strategy and coverage map", "Reusable automation suites and lab workflows", "Continuous regression and CI/CD quality gates", "Defect reports and release evidence"],
    outcomes: ["Earlier defect detection", "Repeatable regression coverage", "Consistent quality gates", "Traceable release decisions"],
    tools: ["Python", "Pytest", "Robot Framework", "Playwright", "Cypress", "Selenium", "Appium", "XCUITest", "Jenkins", "GitLab CI"],
  },
  [serviceLinks.delivery.slug]: {
    icon: Rocket,
    serviceType: "Release Engineering Services",
    short: "Elevro builds and runs CI/CD pipelines for cloud services, mobile apps and firmware. Your team can verify which build passed testing, roll it out in stages and recover if a release fails.",
    hero: "Our release engineering services start with a review of a recent deployment. We trace the build from source to production, identify delays at manual handoffs and agree with your team on when to pause a rollout.",
    highlights: ["CI/CD", "Release readiness", "Rollbacks"],
    capabilities: [
      {
        icon: GitBranch,
        title: "Build and packaging automation",
        text: "We pin toolchain versions, automate packaging and record the source revision and dependencies in a release manifest. Each environment receives the same tested artifact.",
      },
      {
        icon: Rocket,
        title: "Release planning and deployment",
        text: "We map dependencies across APIs, apps and devices, then configure the rollout order, pilot groups and approval steps. Your release owner can see which versions can ship together.",
      },
      {
        icon: ShieldCheck,
        title: "Quality gates and approvals",
        text: [
          { text: "We connect " },
          { text: "automated tests", href: serviceLinks.quality.href },
          { text: " and dependency checks to the build ID. Reviewers get the results, open exceptions and a record of who approved the candidate." },
        ],
      },
      {
        icon: Activity,
        title: "Rollback and production support",
        text: [
          { text: "We work with " },
          { text: "CloudOps", href: serviceLinks.cloud.href },
          { text: " to compare each rollout with the stable version. We rehearse recovery and hand over a runbook with stop conditions, owners and verification steps." },
        ],
      },
    ],
    deliverables: ["Versioned CI/CD pipelines", "Release packages and approval workflow", "Deployment and rollback procedures", "Production handover and runbooks"],
    outcomes: ["Reproducible builds", "Traceable releases", "Repeatable deployments", "Clear production ownership"],
    tools: ["GitHub Actions", "Jenkins", "GitLab CI", "Azure DevOps", "TeamCity", "Bitbucket", "Docker", "Bash", "Python"],
  },
};
