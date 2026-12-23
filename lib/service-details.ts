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
  Gauge,
  GitBranch,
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
import { serviceGuides } from "./service-guides";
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
    serviceType: "Digital Engineering Services",
    short: "Elevro builds enterprise applications, SaaS platforms and connected products. Our teams own the web and mobile experience, backend services and APIs from prototype to production.",
    hero: "A digital product can span a customer portal, a mobile app, partner APIs and the systems your teams already use. Elevro’s designers and engineers map how people work, design the software architecture and deliver each part through launch and ongoing support.",
    highlights: ["Enterprise web", "Mobile apps", "Backends & APIs"],
    capabilities: [
      {
        id: "enterprise-web",
        icon: Monitor,
        title: "Enterprise web applications",
        text: "Build employee workspaces, customer portals and operations consoles with single sign-on, role-based access and a history of important changes.",
      },
      {
        id: "mobile-apps",
        icon: Smartphone,
        title: "Mobile app development",
        text: "Develop native and cross-platform apps for iOS and Android with offline storage, background sync, notifications and device integration.",
      },
      {
        id: "backends-apis",
        icon: Braces,
        title: "Backend services & APIs",
        text: "Model business rules, design database schemas and publish versioned APIs. Move long-running tasks to background workers with safe retries.",
      },
      {
        icon: LayoutTemplate,
        title: "UX design & frontend engineering",
        text: "Turn Figma prototypes into accessible React and Next.js applications with reusable components, responsive layouts and keyboard navigation.",
      },
      {
        icon: CloudCog,
        title: "Multi-tenant SaaS platforms",
        text: [
          { text: "Build self-service onboarding and usage reporting on shared " },
          { text: "cloud platforms", href: serviceLinks.cloud.href },
          { text: ". Isolate each tenant’s data and configure features by subscription plan." },
        ],
      },
      {
        icon: Network,
        title: "Enterprise systems integration",
        text: "Connect ERP, CRM, identity providers and partner systems through APIs, webhooks and scheduled sync. Reconcile changes when either system goes offline.",
      },
      {
        icon: Radio,
        title: "Connected product applications",
        text: [
          { text: "Pair " },
          { text: "connected devices", href: serviceLinks.embedded.href },
          { text: " over Bluetooth, provision Wi-Fi and build companion apps for remote control, diagnostics and firmware updates." },
        ],
      },
      {
        icon: Database,
        title: "Data platforms & analytics",
        text: "Combine application events, telemetry and business records into reporting models that support live dashboards, trend analysis and scheduled exports.",
      },
      {
        icon: BrainCircuit,
        title: "AI features in business applications",
        text: [
          { text: "Integrate " },
          { text: "AI-powered search", href: serviceLinks.ai.href },
          { text: " and document extraction into existing workspaces. Respect access rules, show source records and route uncertain results to a reviewer." },
        ],
      },
    ],
    deliverables: serviceGuides[serviceLinks.digital.slug].deliverables.map(([name]) => name),
    outcomes: ["Accessible web and mobile applications", "Isolated SaaS workspaces", "Versioned backend APIs", "Integrated enterprise and connected products"],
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
    serviceType: "Cloud Engineering Services & CloudOps",
    short: "Build and operate cloud platforms for SaaS, enterprise and IoT products. Track service health, recovery and cost as usage changes.",
    hero: "Cloud engineering covers architecture, infrastructure and the services that run your product. CloudOps keeps those workloads healthy after launch through observability, incident response, recovery planning and cost management.",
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
      {
        icon: Gauge,
        title: "Capacity & Cost Optimization",
        text: "Relate cloud spend to demand, compare scaling strategies and test the effect of changes on latency and throughput.",
      },
    ],
    deliverables: serviceGuides[serviceLinks.cloud.slug].deliverables.map(([name]) => name),
    outcomes: ["Repeatable cloud environments", "Observable services", "Capacity aligned to demand", "Reliable cloud releases"],
    tools: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", "Puppet", "Azure IoT Hub"],
  },
  [serviceLinks.ai.slug]: {
    icon: BrainCircuit,
    serviceType: "AI Engineering Services",
    short: "Build predictive models and generative AI features with a clear way to measure their accuracy, cost and impact on the people using them.",
    hero: "AI engineering turns a business decision into a working product feature. Elevro selects an approach, prepares representative data, compares results with the current process and integrates the model into an application or engineering workflow.",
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
      {
        icon: Database,
        title: "Data Preparation & Retrieval",
        text: "Prepare representative examples, check labels and connect assistants to approved sources with version and access controls.",
      },
      {
        icon: ShieldCheck,
        title: "AI Evaluation & Monitoring",
        text: "Test edge cases and unsupported answers before deployment. Track quality, drift and operating costs as inputs change.",
      },
    ],
    deliverables: serviceGuides[serviceLinks.ai.slug].deliverables.map(([name]) => name),
    outcomes: ["Measurable model performance", "Less repetitive engineering work", "Earlier visibility into operational risk", "AI features with defined review criteria"],
    tools: ["Python", "Machine learning", "Generative AI", "Model evaluation", "API integration", "Local or cloud deployment"],
  },
  [serviceLinks.quality.slug]: {
    icon: ShieldCheck,
    serviceType: "Quality Engineering & Test Automation Services",
    short: "Elevro tests your product end to end, from edge devices and gateways through cloud services and APIs to mobile and web apps. We verify what users see and what the hardware actually does.",
    hero: "Elevro’s quality engineers work with product architects from requirements through field support. We map each critical workflow to the interfaces it crosses, then combine exploratory testing, reusable test automation and AI-assisted analysis to pinpoint where behavior first diverges from the design.",
    highlights: ["QA", "Reusable test frameworks", "QAOps"],
    capabilities: [
      {
        icon: CircuitBoard,
        title: "Edge hardware, firmware & SDKs",
        text: [
          { text: "Drive sensor inputs and measure outputs on real boards. Test " },
          { text: "embedded firmware", href: serviceLinks.embedded.href },
          { text: ", drivers and SDKs through power cycles, sleep transitions and interrupted over-the-air updates." },
        ],
      },
      {
        icon: Radio,
        title: "Wireless protocols & IoT gateways",
        text: [
          { text: "Verify BLE pairing, Wi-Fi roaming, NFC onboarding and LoRaWAN uplinks. Test Zigbee gateway translation and " },
          { text: "Matter interoperability", href: "/industries/smart-home-iot-matter" },
          { text: " over Thread and Wi-Fi." },
        ],
      },
      {
        icon: CloudCog,
        title: "Cloud services, APIs & data",
        text: [
          { text: "Trace events through message brokers, " },
          { text: "cloud services", href: serviceLinks.cloud.href },
          { text: ", databases and partner APIs. Verify schema compatibility, tenant isolation and data integrity as services retry or scale." },
        ],
      },
      {
        icon: MonitorSmartphone,
        title: "Mobile, web & enterprise applications",
        text: [
          { text: "Follow a workflow across " },
          { text: "iOS, Android and web applications", href: serviceLinks.digital.href },
          { text: ". Test accessibility, visual regression, offline sync, role changes and integrations with enterprise systems." },
        ],
      },
      {
        icon: BrainCircuit,
        title: "AI validation & AI-assisted testing",
        text: [
          { text: "Evaluate " },
          { text: "AI models", href: serviceLinks.ai.href },
          { text: " against reviewed examples, including cases that require human intervention. Use " },
          { text: "generative AI in software testing", href: "/resources/blogs/how-generative-ai-is-transforming-software-quality-assurance" },
          { text: " to draft scenarios for engineering review." },
        ],
      },
      {
        icon: Gauge,
        title: "Performance, resilience & security",
        text: "Measure response time and resource use under load. Interrupt connections, restart services and revoke access during active sessions to verify recovery and permission enforcement.",
      },
    ],
    deliverables: serviceGuides[serviceLinks.quality.slug].deliverables.map(([name]) => name),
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
