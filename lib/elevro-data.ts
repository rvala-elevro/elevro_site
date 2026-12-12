// lib/elevro-data.ts

import type { LucideIcon } from "lucide-react";
import { serviceLinks } from "@/lib/service-catalog";
import {
  Activity,
  Bot,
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
  Volume2,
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
  "case-studies": [
    {
      title: "Cloud & IoT Development Case Study",
      summary:
        "FOTA, scalable group command execution, real-time IoT ingestion, Terraform IaC, and Azure DevOps pipelines.",
      icon: CloudCog,
    },
    {
      title: "CI/CD for Low Power Wi-Fi & BLE IoT Module SDK",
      summary:
        "Firmware SDK generation, GitLab CI, Coverity, MISRA-2012 compliance, Jira, Xray, S3, and Nexus artifacts.",
      icon: Wifi,
    },
    {
      title: "Boardfarm Hardware Automation",
      summary:
        "Boards, devices, utilities, tests, coverage, exception handling, and LSF-based scalable test infrastructure.",
      icon: CircuitBoard,
    },
    {
      title: "Matter IoT Test Automation Framework",
      summary:
        "Mobile app automation, provisioning, voice command testing, interoperability, GPIO control, and reporting.",
      icon: Bot,
    },
    {
      title: "Wireless Audio Product Engineering Support Tool",
      summary:
        "I2C serial control, firmware reverse engineering, logic analyzer debugging, CI/CD, Docker, webserver, API, and MySQL.",
      icon: Volume2,
    },
    {
      title: "Smart Audio Device Test Automation",
      summary:
        "Optical fibre, HDMI eARC, Aux, Bluetooth, Ethernet, Wi-Fi, Alexa, Google, Android kernel, firmware, and API validation.",
      icon: Volume2,
    },
    {
      title: "Android Auto Automation",
      summary:
        "USB, Bluetooth, Wi-Fi, UI automation, media playback, call handling, Jenkins, and GitLab CI.",
      icon: Car,
    },
    {
      title: "Android Automotive OS Automation",
      summary:
        "ADB, Logcat, Fastboot, Android instrumentation tests, CAN bus, and Vehicle HAL validation.",
      icon: Smartphone,
    },
    {
      title: "BLE Module & SDK Validation for Connected Health Devices",
      summary:
        "Raspberry Pi GPIO test bed, unit tests, Android/iOS interoperability, execution reporting, and approval workflows.",
      icon: Activity,
    },
  ],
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
    title: "Healthcare & MedTech",
    href: "/industries/healthcare-medtech",
    icon: HeartPulse,
    value:
      "Engineer healthcare applications and connected health products around reliable workflows, data accuracy and traceability.",
    intro:
      "Elevro brings together web and mobile development, backend APIs and connected-device integration for healthcare and MedTech teams. Software testing covers application workflows, database accuracy, BLE health profiles and release evidence.",
    serviceHref: serviceLinks.digital.href,
    whereElevroHelps: [
      "Healthcare platforms",
      "Connected health devices",
      "Healthcare eCommerce",
      "B2B and B2C workflows",
      "Mobile applications",
      "Backend and admin systems",
    ],
    engineering: [
      "Healthcare portals and mobile applications",
      "Backend APIs for operational workflows and data integration",
      "BLE connected-device and companion app integration",
    ],
    validation: [
      "Healthcare platform QA and automation",
      "Consumer, seller, backend, and admin portal validation",
      "Order, inventory, pricing, and workflow verification",
      "API and database validation",
      "BLE health profile verification",
      "Mobile app and connected device testing",
      "Regression suite development and execution tracking",
      "Test reporting, defect governance, and release readiness",
    ],
    relevantExperience:
      "Healthcare eCommerce platform automation, consumer and seller portal validation, backend/admin workflows, database checks, and BLE health profile verification including heart rate, glucose, SpO2, temperature, and weight scale.",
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
