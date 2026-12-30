// lib/elevro-data.ts

import { caseStudyDetails } from "./case-studies";
import type { LucideIcon } from "lucide-react";
import type { seoPages } from "@/lib/site-config";
import {
  BrainCircuit,
  BriefcaseBusiness,
  Car,
  CircuitBoard,
  CloudCog,
  FileText,
  Handshake,
  HeartPulse,
  House,
  Layers3,
  Rocket,
  ServerCog,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
  Wifi,
} from "lucide-react";

export const homeStats = [
  ["24/7", "Automated Testing"],
  ["100%", "Critical Coverage Mindset"],
  ["50+", "Test Platforms"],
  ["5+", "Core Service Pillars"],
];

export const clients = [
  "Enterprise Web & Cloud",
  "Mobile Applications",
  "IoT Firmware",
  "BLE & Wi-Fi",
  "Audio Devices",
  "Industrial IoT",
  "DevSecOps",
  "AIOps",
];

export const accelerators = [
  {
    slug: "intelligent-quality-accelerator",
    title: "Intelligent Quality Accelerator",
    href: "/solutions-accelerators/intelligent-quality-accelerator",
    icon: ShieldCheck,
    short:
      "A reusable quality engineering accelerator for automation, embedded QA, protocols, Matter, Boardfarm, and reporting.",
    hero: "Accelerate quality delivery with reusable frameworks for UI automation, API testing, embedded validation, communication protocols, hardware control, and CI/CD quality gates.",
    features: [
      {
        title: "Boardfarm Architecture",
        text: "Boards, devices, common utilities, tests, LSF-based setup, and reusable embedded validation components.",
      },
      {
        title: "Matter IoT Automation",
        text: "Provisioning, mobile app automation, voice command validation, interoperability, GPIO control, and reporting.",
      },
      {
        title: "Protocol Automation",
        text: "BLE, Bluetooth Classic, Wi-Fi, LoRaWAN, Zigbee, MQTT, UART, I2C, SPI, RS232, RS485, CANBus, and ModBus.",
      },
      {
        title: "QAOps Reporting",
        text: "Automated logs, test reports, coverage visibility, Jira, Xray, TestRail, and CI/CD quality signals.",
      },
    ],
    technologies: [
      "Python",
      "Pytest",
      "Robot Framework",
      "Raspberry Pi",
      "Appium",
      "GPIO",
      "Jenkins",
      "GitLab CI",
    ],
  },
  {
    slug: "cloudops-iot-accelerator",
    title: "CloudOps IoT Accelerator",
    href: "/solutions-accelerators/cloudops-iot-accelerator",
    icon: ServerCog,
    short:
      "A cloud and IoT delivery accelerator for FOTA, group command execution, real-time ingestion, CI/CD, and IaC.",
    hero: "Ship connected products faster with cloud infrastructure, Azure IoT services, automated provisioning, telemetry pipelines, FOTA, serverless orchestration, and DevOps pipelines.",
    features: [
      {
        title: "FOTA System",
        text: "Firmware-over-the-air update flow using Azure IoT Hub, Blob Storage, Azure Functions, and SAS token-based security.",
      },
      {
        title: "Group Command Execution",
        text: "Dispatch commands to hundreds of IoT devices using device twin tags and serverless orchestration.",
      },
      {
        title: "Real-Time IoT Data Pipeline",
        text: "Azure IoT Hub to Stream Analytics to Data Lake with JSON/CSV transformation and query support.",
      },
      {
        title: "Infrastructure Automation",
        text: "Terraform IaC, Azure DevOps pipelines, firmware build automation, and cloud deployment workflows.",
      },
    ],
    technologies: [
      "Azure IoT Hub",
      "Azure Functions",
      "Blob Storage",
      "Stream Analytics",
      "Data Lake",
      "Terraform",
      "Azure DevOps",
      "Docker",
    ],
  },
];

export const resourcePreview = [
  {
    type: "Blog",
    title: "How AI-Based Testing Improves Release Confidence",
    href: "/resources/blogs",
  },
  {
    type: "Whitepaper",
    title: "CloudOps, QAOps and AIOps for Connected Products",
    href: "/resources/whitepapers",
  },
  {
    type: "Case Study",
    title: "Cloud & IoT Development for Scalable Device Operations",
    href: "/resources/case-studies",
  },
];

export const resourceGroups = {
  blogs: [
    {
      title: "“It’s 90% Done.” Can We Launch the MVP on Monday?",
      summary: "What five common engineering updates mean for your MVP budget, pilot and first customer commitment. Includes a fillable launch worksheet.",
      icon: Rocket,
    },
    {
      title: "Performance Testing for Cloud-Native Applications: What Really Matters?",
      summary: "Test p95 and p99 latency, autoscaling delays and recovery under uneven tenant and device traffic.",
      icon: CloudCog,
    },
    {
      title: "CloudOps vs DevOps: Key Differences Every Engineering Leader Should Know",
      summary: "See who owns releases, cloud costs and incident response across five delivery handoffs.",
      icon: CloudCog,
    },
    {
      title: "Why Release Engineering Matters for Modern Product Teams",
      summary: "Learn why release engineering matters for product teams: faster, repeatable, traceable releases, plus how release automation services fit in.",
      icon: Rocket,
    },
    {
      title: "AIOps vs DevOps: What's the Difference and When Do You Need Both?",
      summary: "AIOps and DevOps: differences, use cases and how they work together.",
      icon: BrainCircuit,
    },
    {
      title: "CI/CD Pipeline Best Practices for Faster and More Reliable Releases",
      summary: "CI/CD practices for faster, safer and scalable releases.",
      icon: Rocket,
    },
    {
      title: "Continuous Testing in DevOps: A Practical Guide for Faster Releases",
      summary: "Integrate automated testing and quality gates into CI/CD.",
      icon: Rocket,
    },
    {
      title: "How Generative AI Is Transforming Software Quality Assurance",
      summary: "Generative AI for test generation, IoT data and intelligent QA.",
      icon: BrainCircuit,
    },
    {
      title: "AI Based Testing for Modern Product Teams",
      summary:
        "AI-driven change analysis, validation and release confidence.",
      icon: BrainCircuit,
    },
    {
      title: "Protocol Automation for Connected Devices",
      summary:
        "Automate wireless and serial protocol validation.",
      icon: Wifi,
    },
    {
      title: "Building CI/CD Quality Gates for Embedded SDKs",
      summary:
        "Embedded SDK quality gates, compliance and automated regression.",
      icon: CircuitBoard,
    },
  ],
  whitepapers: [
    {
      title: "Intelligent Quality Engineering Maturity Model",
      summary:
        "A practical roadmap for scripting, UI automation, embedded QA, protocol validation, QAOps, and AI-powered QA.",
      icon: FileText,
    },
    {
      title: "CloudOps & DevOps Blueprint for IoT Products",
      summary:
        "Reference model for AWS, Azure, GCP, Docker, Kubernetes, Terraform, monitoring, logging, and IoT cloud services.",
      icon: CloudCog,
    },
    {
      title: "Matter Automation Framework Architecture",
      summary:
        "Provisioning, hub interoperability, voice assistant validation, GPIO control, logging, and automated reports.",
      icon: Layers3,
    },
  ],
  "case-studies": caseStudyDetails,
};

export const aboutPages = [
  {
    slug: "overview",
    title: "Overview",
    icon: BriefcaseBusiness,
    hero: "Elevro owns product delivery across strategy, architecture, development, integration, validation, release and operations.",
    points: [
      "AI-powered QA and automation",
      "CloudOps and DevOps expertise",
      "Embedded, IoT, BLE, Wi-Fi, audio, and automotive quality",
      "End-to-end product validation",
    ],
  },
  {
    slug: "careers",
    title: "Careers",
    icon: Users,
    hero: "Join teams engineering web, mobile, embedded, cloud and AI products across development, quality and release.",
    points: [
      "Automation engineering",
      "Cloud and DevOps engineering",
      "Embedded QA and protocol validation",
      "Product and platform engineering",
    ],
  },
  {
    slug: "partnerships",
    title: "Partnerships",
    icon: Handshake,
    hero: "Partner with Elevro to design and deliver products across software, embedded, cloud, AI and quality engineering.",
    points: [
      "Technology partnerships",
      "Cloud and IoT delivery partnerships",
      "QAOps and automation partnerships",
      "Product engineering collaboration",
    ],
  },
];


export type IndustryItem = {
  slug: keyof typeof seoPages.industries;
  title: string;
  href: string;
  icon: LucideIcon;
  value: string;
  whereElevroHelps: string[];
  engineering: string[];
};

export const industries: IndustryItem[] = [
  {
    slug: "consumer-electronics",
    title: "Consumer Electronics",
    href: "/industries/consumer-electronics",
    icon: Smartphone,
    value:
      "Develop consumer devices across hardware, firmware, wireless, mobile apps and cloud integration, with a clear path from prototype to production.",
    whereElevroHelps: [
      "Smart audio devices",
      "BLE-enabled products",
      "Wearable devices",
      "Wireless modules",
      "Embedded platforms",
      "Connected consumer products",
    ],
    engineering: [
      "Device architecture, component selection and prototype bring-up",
      "Embedded firmware, SDKs and wireless audio integration",
      "Companion apps, cloud interfaces and device configuration tools",
    ],
  },
  {
    slug: "healthcare-medtech",
    title: "Healthcare, Fitness & MedTech",
    href: "/industries/healthcare-medtech",
    icon: HeartPulse,
    value:
      "We build fitness wearables, connected health monitors and healthcare platforms. Our engineers integrate sensors, develop low-power firmware and connect devices to mobile apps over Bluetooth Low Energy (BLE).",
    whereElevroHelps: [
      "Fitness bands, trackers and smartwatches with integrated sensors",
      "Heart-rate monitors, blood pressure monitors and connected scales",
      "Companion apps, patient portals and healthcare platforms",
      "Healthcare eCommerce",
      "B2B and B2C workflows",
      "Backend and admin systems",
    ],
    engineering: [
      "Low-power firmware for wearables with heart-rate sensors and accelerometers",
      "Bluetooth Low Energy (BLE) pairing and GATT services",
      "Android and iOS apps, backend APIs and portal integration",
    ],
  },
  {
    slug: "ecommerce-retail",
    title: "eCommerce & Retail",
    href: "/industries/ecommerce-retail",
    icon: ShoppingCart,
    value:
      "Build commerce products across storefronts, seller portals and the backend systems that connect inventory, payments and orders.",
    whereElevroHelps: [
      "Catalog workflows",
      "Pricing and inventory systems",
      "Cart and checkout flows",
      "Order management",
      "Seller operations",
      "Backend and admin portals",
    ],
    engineering: [
      "Customer storefronts, seller portals and admin experiences",
      "Product catalog, pricing and inventory services",
      "Checkout, payment and order management integrations",
    ],
  },
  {
    slug: "automotive-infotainment",
    title: "Automotive & Infotainment",
    href: "/industries/automotive-infotainment",
    icon: Car,
    value:
      "Integrate and validate connected infotainment systems across Android Automotive OS, Android Auto, vehicle interfaces and in-car user flows.",
    whereElevroHelps: [
      "Android Auto",
      "Android Automotive OS",
      "Infotainment systems",
      "Vehicle connectivity",
      "CAN bus and Vehicle HAL",
      "In-car digital experiences",
    ],
    engineering: [
      "Infotainment architecture and integration planning",
      "Android Automotive OS, Android Auto and connected media workflows",
      "CAN bus, Vehicle HAL and wireless interface integration",
    ],
  },
  {
    slug: "smart-home-iot-matter",
    title: "Smart Home, IoT & Matter",
    href: "/industries/smart-home-iot-matter",
    icon: House,
    value:
      "Build connected devices and smart home experiences across Matter firmware, hubs, apps, cloud services and wireless networks.",
    whereElevroHelps: [
      "Matter-enabled devices",
      "BLE and Wi-Fi modules",
      "Smart hubs",
      "Mobile apps",
      "Voice assistant ecosystems",
      "Firmware SDK validation",
    ],
    engineering: [
      "Device and firmware architecture for Matter-enabled products",
      "Commissioning, provisioning and firmware updates",
      "Mobile, cloud and voice ecosystem integrations",
    ],
  },
  {
    slug: "cloud-saas-platforms",
    title: "Cloud & SaaS Platforms",
    href: "/industries/cloud-saas-platforms",
    icon: CloudCog,
    value:
      "Design, build and operate SaaS products across user applications, APIs, backend services and cloud infrastructure.",
    whereElevroHelps: [
      "SaaS platforms",
      "Frontend applications",
      "Backend and admin systems",
      "API ecosystems",
      "Security assessment workflows",
      "CI/CD release pipelines",
    ],
    engineering: [
      "SaaS architecture, web portals and backend APIs",
      "Cloud-native services, data integration and scalable infrastructure",
      "CI/CD, deployment automation and CloudOps",
    ],
  },
];
