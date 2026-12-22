// lib/elevro-data.ts

import { caseStudyDetails } from "./case-studies";
import type { LucideIcon } from "lucide-react";
import { serviceLinks } from "@/lib/service-catalog";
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
  slug: string;
  title: string;
  href: string;
  icon: LucideIcon;
  value: string;
  intro: string;
  whereElevroHelps: string[];
  engineering: string[];
  validation: string[];
  serviceHref: string;
  relevantExperience: string;
  productExamples?: { title: string; image: string; alt: string; text: string }[];
};

export const industries: IndustryItem[] = [
  {
    slug: "consumer-electronics",
    title: "Consumer Electronics",
    href: "/industries/consumer-electronics",
    icon: Smartphone,
    value:
      "Develop consumer devices across hardware, firmware, wireless, mobile apps and cloud integration, with a clear path from prototype to production.",
    intro:
      "Elevro supports smart audio, wearables and connected devices with product architecture, system integration and manufacturing readiness. Consumer electronics software testing covers device behavior, wireless connectivity and end-to-end user workflows.",
    serviceHref: serviceLinks.hardware.href,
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
    validation: [
      "Embedded and firmware validation",
      "BLE, Wi-Fi, USB, Ethernet, serial, and GPIO-based testing",
      "Mobile app automation for iOS and Android",
      "Device-to-app and device-to-cloud workflow validation",
      "Smart audio, wireless module, and SDK verification",
      "Regression automation and execution reporting",
      "Hardware-in-loop and Raspberry Pi-based test automation",
      "CI/CD integration for continuous device validation",
    ],
    relevantExperience:
      "Smart audio device automation, BLE module and SDK verification, wireless audio device engineering support, firmware behavior validation, mobile app integration, API testing, and CI/CD-enabled automation.",
  },
  {
    slug: "healthcare-medtech",
    title: "Healthcare, Fitness & MedTech",
    href: "/industries/healthcare-medtech",
    icon: HeartPulse,
    value:
      "We build fitness wearables, connected health monitors and healthcare platforms. Our engineers integrate sensors, develop low-power firmware and connect devices to mobile apps over Bluetooth Low Energy (BLE).",
    intro:
      "For wearables, we balance sensor sampling, onboard storage and BLE transfers against battery life. For healthcare applications, we trace readings across mobile apps, backend APIs and patient portals.",
    serviceHref: serviceLinks.digital.href,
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
    validation: [
      "Heart-rate and step-count checks from sensor to app",
      "BLE reconnection, missing samples and duplicate records",
      "Mobile, API, database and patient portal testing",
      "BLE health profile verification",
      "Consumer, seller and admin portal automation",
      "Order, inventory, pricing and workflow verification",
      "Regression suite development and execution tracking",
      "Test reporting, defect governance and release readiness",
    ],
    relevantExperience:
      "BLE module and SDK validation for heart rate, glucose, SpO2, temperature and weight measurements. Healthcare eCommerce automation across consumer, seller and admin portals.",
    productExamples: [
      {
        title: "A workout sync stops halfway",
        image: "/industries/fitness-wearable.webp",
        alt: "Optical sensors on a fitness watch beside a workout summary on a phone.",
        text: "A fitness band stores heart-rate samples and step counts while the phone is out of range. We interrupt the BLE transfer, reconnect and check that the app fills in missing samples without counting steps twice.",
      },
      {
        title: "A reading reaches the portal later",
        image: "/industries/healthcare-medtech.webp",
        alt: "A blood pressure monitor and a phone showing a trend at home.",
        text: "A home monitor sends a stored reading when the phone reconnects. We follow a test measurement through the BLE profile, app and API to verify that the portal shows the original time, value and units.",
      },
    ],
  },
  {
    slug: "ecommerce-retail",
    title: "eCommerce & Retail",
    href: "/industries/ecommerce-retail",
    icon: ShoppingCart,
    value:
      "Build commerce products across storefronts, seller portals and the backend systems that connect inventory, payments and orders.",
    intro:
      "Elevro designs and integrates commerce workflows across web, mobile, APIs, databases and admin tools. eCommerce testing and QA cover checkout, pricing, stock synchronization and critical paths across B2B and B2C journeys.",
    serviceHref: serviceLinks.digital.href,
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
    validation: [
      "End-to-end eCommerce workflow validation",
      "Product listing, catalog, pricing, and inventory testing",
      "Cart, checkout, order, and customer journey validation",
      "Seller, backend/admin, and consumer portal testing",
      "API and database validation",
      "Regression automation across critical business flows",
      "Cross-browser and cross-platform testing",
      "Defect tracking, reporting, and test governance",
    ],
    relevantExperience:
      "Healthcare eCommerce B2B/B2C automation across seller portal, backend/admin portal, consumer portal, database validation, inventory synchronization, price management, order verification, and automated regression coverage.",
  },
  {
    slug: "automotive-infotainment",
    title: "Automotive & Infotainment",
    href: "/industries/automotive-infotainment",
    icon: Car,
    value:
      "Integrate and validate connected infotainment systems across Android Automotive OS, Android Auto, vehicle interfaces and in-car user flows.",
    intro:
      "Elevro supports automotive software teams with infotainment architecture, device connectivity, interface integration and delivery workflows. Automotive software testing covers wireless connectivity, media, navigation, Android Auto, AAOS and Vehicle HAL behavior.",
    serviceHref: serviceLinks.embedded.href,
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
    validation: [
      "Android Auto and AAOS test automation",
      "Infotainment feature validation",
      "USB, Bluetooth, and Wi-Fi connectivity testing",
      "Media, navigation, call, and UI workflow validation",
      "ADB, Logcat, Fastboot, and Android instrumentation testing",
      "CAN bus and Vehicle HAL interface validation",
      "CI/CD integration using Jenkins and GitLab CI",
      "Regression suite design and execution reporting",
    ],
    relevantExperience:
      "Android Automotive OS testing, Android Auto automation, multi-protocol connectivity validation, Appium-based automation, CI/CD pipeline integration, CAN bus validation, Vehicle HAL verification, and feature coverage across critical infotainment workflows.",
  },
  {
    slug: "smart-home-iot-matter",
    title: "Smart Home, IoT & Matter",
    href: "/industries/smart-home-iot-matter",
    icon: House,
    value:
      "Build connected devices and smart home experiences across Matter firmware, hubs, apps, cloud services and wireless networks.",
    intro:
      "Elevro works across device architecture, embedded development, commissioning, telemetry and connected applications. IoT and Matter testing covers provisioning, wireless protocols, hub interoperability and voice assistant workflows.",
    serviceHref: serviceLinks.embedded.href,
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
    validation: [
      "Matter IoT test automation",
      "Device provisioning and commissioning validation",
      "Mobile app automation for iOS and Android",
      "BLE, Wi-Fi, Thread, Zigbee, LTE, and protocol-level validation",
      "Voice assistant testing with Alexa, Google Home, and Apple ecosystems",
      "Multi-hub interoperability testing",
      "GPIO and hardware interaction automation",
      "Firmware SDK validation and CI/CD automation",
      "Device logs, reporting, and regression execution",
    ],
    relevantExperience:
      "Matter IoT automation framework, low-power Wi-Fi and BLE IoT module SDK CI/CD, BLE module verification, Raspberry Pi GPIO-based automation, hub interoperability, voice command testing, mobile app validation, firmware SDK generation, Coverity/MISRA quality gates, and test reporting.",
  },
  {
    slug: "cloud-saas-platforms",
    title: "Cloud & SaaS Platforms",
    href: "/industries/cloud-saas-platforms",
    icon: CloudCog,
    value:
      "Design, build and operate SaaS products across user applications, APIs, backend services and cloud infrastructure.",
    intro:
      "Elevro combines application and cloud architecture, platform development, integrations and CloudOps for reliable SaaS delivery. Cloud application testing covers APIs, browser behavior, performance, security workflows and release readiness.",
    serviceHref: serviceLinks.cloud.href,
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
    validation: [
      "SaaS platform QA and automation",
      "Frontend, backend/admin, and core engine validation",
      "API automation and integration testing",
      "SAST/DAST workflow and report validation",
      "Cross-browser testing across Chrome, Edge, Safari, and Firefox",
      "Performance and data validation",
      "Jenkins/GitLab CI integration",
      "Regression suite development and execution analytics",
      "Release readiness reporting and quality governance",
    ],
    relevantExperience:
      "SaaS security assessment platform validation, frontend portal testing, backend/admin portal testing, core scanning engine validation, automated security report checks, Selenium-based automation, API automation, performance testing, cross-browser coverage, Jenkins integration, and faster test cycle execution.",
  },
];
