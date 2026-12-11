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
    short: "Turn a product idea into a defined roadmap, a viable architecture and a plan to build it.",
    hero: "Clarify user needs, define the first release and test the riskiest assumptions before committing to development. Elevro’s architects turn those decisions into requirements, prototypes and a delivery plan your team can act on.",
    highlights: ["Discovery", "System design", "Proof of concept"],
    capabilities: strategyStages.map(({ icon, label, scope }) => ({ icon, title: label, text: scope.join(" ") })),
    deliverables: ["Product requirements and MVP roadmap", "Clickable UX prototype", "System architecture and interface definitions", "Feasibility evidence and release plan"],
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
  [serviceLinks.hardware.slug]: {
    icon: CircuitBoard,
    short: "Take a physical product from system requirements to a working board and a repeatable production test.",
    hero: "Define how power, electronics, mechanics and firmware fit together. We select components, bring up prototype boards and verify physical interfaces before manufacturing.",
    highlights: ["PCB & electronics", "System integration", "Manufacturing readiness"],
    capabilities: [
      {
        icon: Layers3,
        title: "System Architecture & Component Selection",
        text: "Map the power budget, signal paths, sensors and wireless interfaces. Evaluate parts against size, availability, cost and operating constraints.",
      },
      {
        icon: CircuitBoard,
        title: "PCB Design & Board Bring-Up",
        text: "Develop schematics, PCB layouts and prototypes. Check power rails, clocking and peripheral interfaces on the bench.",
      },
      {
        icon: Radio,
        title: "Mechanical, Wireless & Audio Integration",
        text: "Coordinate enclosure fit, antenna placement and audio signal paths. Verify the assembled system under its intended operating conditions.",
      },
      {
        icon: Factory,
        title: "Production & Test Readiness",
        text: [
          { text: "Define fixtures and test points for programming and end-of-line checks. Coordinate board diagnostics and provisioning with " },
          { text: "Device Software Engineering", href: serviceLinks.embedded.href },
          { text: "." },
        ],
      },
    ],
    deliverables: ["System block diagram and BOM", "Schematics and PCB layout", "Working board and bring-up notes", "Assembly and production test plan"],
    outcomes: ["Verified hardware interfaces", "Power and form-factor trade-offs understood", "Repeatable production checks"],
    tools: ["ECAD schematics", "PCB layout", "Oscilloscopes", "Logic analyzers", "Bench fixtures"],
  },
  [serviceLinks.embedded.slug]: {
    icon: Cpu,
    short: "Build the firmware, drivers and connectivity that make a device work in the field.",
    hero: "Develop embedded software for connected hardware, smart audio and industrial IoT. Bring up the board, integrate peripherals and wireless stacks, then manage telemetry and firmware updates.",
    highlights: ["Embedded firmware & SDKs", "Wireless connectivity", "Audio & industrial IoT"],
    capabilities: [
      {
        icon: CircuitBoard,
        title: "Board Support & Device Drivers",
        text: [
          { text: "Build board support packages, boot paths and peripheral drivers alongside " },
          { text: "Hardware & System Engineering", href: serviceLinks.hardware.href },
          { text: ". Validate timing, power states and interfaces on the target device." },
        ],
      },
      {
        icon: Braces,
        title: "Embedded Firmware & SDKs",
        text: "Develop firmware and SDKs for microcontrollers, RTOS platforms and embedded Linux. Integrate drivers, sensors, power management, provisioning and firmware updates.",
      },
      {
        icon: Radio,
        title: "Wireless Connectivity & Matter",
        text: "Implement and integrate BLE, Wi-Fi, Zigbee, Thread, LoRaWAN, NFC, MQTT and Matter, from commissioning and device control to interoperability and telemetry.",
      },
      {
        icon: AudioLines,
        title: "Audio Devices & Systems",
        text: "Develop and integrate audio devices, firmware, wireless audio modules, configuration tools and companion app interfaces.",
      },
      {
        icon: Factory,
        title: "Industrial IoT & Manufacturing Readiness",
        text: "Integrate sensors, gateways and industrial interfaces with telemetry and production workflows. Build tools for device configuration, firmware flashing and provisioning.",
      },
      {
        icon: CloudCog,
        title: "Device-to-Cloud Integration",
        text: [
          { text: "Connect firmware and gateways with " },
          { text: "mobile apps and APIs", href: serviceLinks.digital.href },
          { text: ", cloud backends and telemetry. Prepare the system for " },
          { text: "hardware-in-the-loop and protocol validation", href: serviceLinks.quality.href },
          { text: "." },
        ],
      },
    ],
    deliverables: ["Board support and bring-up software", "Firmware, drivers and SDKs", "Connectivity and interface documentation", "Flashing and provisioning workflows"],
    outcomes: ["Firmware running on target hardware", "Interoperable connected workflows", "Repeatable device provisioning", "Firmware ready for production validation"],
    tools: ["FreeRTOS", "Embedded Linux", "Matter", "BLE", "Wi-Fi", "Thread", "Zigbee", "LoRaWAN", "NFC", "I²C", "SPI", "UART", "CAN", "Modbus"],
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
          { text: "Connect environments with " },
          { text: "DevOps and release engineering", href: serviceLinks.delivery.href },
          { text: " for automated CI/CD, release approvals, repeatable deployments and rollback." },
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
    short: "Ship software and firmware through repeatable CI/CD, staged deployments and release controls.",
    hero: "Move software and firmware from build to production with repeatable CI/CD, release approvals and recovery plans. Elevro’s product enablement and DevOps services connect build automation, environments and production rollout.",
    highlights: ["CI/CD", "Release gates", "Rollbacks"],
    capabilities: [
      {
        icon: GitBranch,
        title: "CI/CD & Build Infrastructure",
        text: "Design, set up and manage CI/CD for web, mobile, cloud and firmware. Automate reproducible builds, artifact versioning, environment promotion and build infrastructure administration.",
      },
      {
        icon: Rocket,
        title: "Release Readiness & Deployment",
        text: "Prepare release packages, deployment plans, release approvals and rollback procedures. Support staged software deployments, app releases and firmware rollout.",
      },
      {
        icon: ShieldCheck,
        title: "Quality Gates & Release Evidence",
        text: [
          { text: "Integrate the gates and test reporting defined by " },
          { text: serviceLinks.quality.label, href: serviceLinks.quality.href },
          { text: " into the delivery pipeline so release decisions reflect build and validation evidence." },
        ],
      },
      {
        icon: Activity,
        title: "Operational Handover",
        text: [
          { text: "Define readiness checks, runbooks and handover for " },
          { text: "CloudOps and platform operations", href: serviceLinks.cloud.href },
          { text: ", including monitoring, production alerts and AIOps where applicable." },
        ],
      },
    ],
    deliverables: ["Versioned CI/CD pipelines", "Release packages and approval workflow", "Deployment and rollback procedures", "Production handover and runbooks"],
    outcomes: ["Reproducible builds", "Traceable releases", "Repeatable deployments", "Clear production ownership"],
    tools: ["GitHub Actions", "Jenkins", "GitLab CI", "Azure DevOps", "TeamCity", "Bitbucket", "Docker", "Bash", "Python"],
  },
};
