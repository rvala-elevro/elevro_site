// lib/elevro-data.ts

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Car,
  CircuitBoard,
  CloudCog,
  Cpu,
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
  TestTubeDiagonal,
  Users,
  Volume2,
  Wifi,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "#",
    children: [
      {
        label: "Intelligent Quality Engineering",
        href: "/services/intelligent-quality-engineering",
      },
      { label: "Product Enablement", href: "/services/product-enablement" },
      {
        label: "Artificial Intelligence",
        href: "/services/artificial-intelligence",
      },
      { label: "Cloud Engineering", href: "/services/cloud-engineering" },
      { label: "Digital Engineering", href: "/services/digital-engineering" },
    ],
  },
  {
    label: "Solutions & Accelerators",
    href: "/solutions-accelerators",
    children: [
      {
        label: "Intelligent Quality Accelerator",
        href: "/solutions-accelerators/intelligent-quality-accelerator",
      },
      {
        label: "CloudOps IoT Accelerator",
        href: "/solutions-accelerators/cloudops-iot-accelerator",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blogs", href: "/resources/blogs" },
      { label: "Whitepapers", href: "/resources/whitepapers" },
      { label: "Case Studies", href: "/resources/case-studies" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Overview", href: "/about-us/overview" },
      { label: "Careers", href: "/about-us/careers" },
      { label: "Partnerships", href: "/about-us/partnerships" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

export type CardTextPart = {
  text: string;
  href?: string;
};

export type CardItem = {
  title: string;
  text: string | CardTextPart[];
};

export type ServiceItem = {
  slug: string;
  title: string;
  href: string;
  icon: LucideIcon;
  short: string;
  hero: string;
  capabilities: CardItem[];
  stack: string[];
  outcomes: string[];
  technologies: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "intelligent-quality-engineering",
    title: "AI-Powered Quality Engineering Services",
    href: "/services/intelligent-quality-engineering",
    icon: TestTubeDiagonal,
    short:
      "Automation-first quality engineering across UI, API, embedded, IoT, hardware, and CI/CD.",
    hero: "Elevro provides deep quality engineering expertise across scripting, UI automation, backend automation, embedded QA, hardware protocols, QAOps, and AI-powered QA.",
    capabilities: [
      {
        title: "AI Enabled Automation Solutions",
        text: [
          {
            text: "AI-assisted automation solutions that improve test design, execution, reporting, and quality insights through our ",
          },
          {
            text: "AI-powered solutions",
            href: "/services/artificial-intelligence",
          },
          {
            text: ". Learn how ",
          },
          {
            text: "generative AI in software testing",
            href: "/resources/blogs/how-generative-ai-is-transforming-software-quality-assurance",
          },
          {
            text: " supports test generation, synthetic data, maintenance and triage with human review.",
          },
        ],
      },

      {
        title: "Enterprise Web & Cloud",
        text: [
          {
            text: "Quality engineering for enterprise web platforms, ",
          },
          {
            text: "cloud applications",
            href: "/services/cloud-engineering",
          },
          {
            text: ", APIs, and scalable digital systems.",
          },
        ],
      },

      {
        title: "Mobile Applications",
        text: "End-to-end validation for iOS, Android, connected mobile apps, and cross-platform mobile experiences.",
      },

      {
        title: "IoT & Embedded Firmware",
        text: [
          {
            text: "Testing and validation for ",
          },
          {
            text: "IoT and connected products",
            href: "/industries/smart-home-iot-matter",
          },
          {
            text: ", embedded firmware, hardware workflows, and connected ecosystems.",
          },
        ],
      },

      {
        title: "Matter Enabled End-to-End Testing",
        text: "End-to-end testing for Matter-enabled devices, smart home ecosystems, and interoperability workflows.",
      },

      {
        title: "Communication Protocols Validation",
        text: "Validation of communication protocols including BLE, Wi-Fi, MQTT, Zigbee, LoRaWAN, and device connectivity flows.",
      },

      {
        title: "Audio Devices & Systems",
        text: [
          {
            text: "Quality engineering for ",
          },
          {
            text: "consumer electronics",
            href: "/industries/consumer-electronics",
          },
          {
            text: ", smart audio devices, wireless audio modules, and connected audio systems.",
          },
        ],
      },

      {
        title: "Industrial IoT",
        text: "Validation of industrial IoT platforms, devices, telemetry, connectivity, and operational workflows.",
      },

      {
        title: "End-to-End Solutions",
        text: [
          {
            text: "Complete quality engineering and ",
          },
          {
            text: "product enablement",
            href: "/services/product-enablement",
          },
          {
            text: " coverage across devices, firmware, mobile apps, APIs, cloud, and production workflows.",
          },
        ],
      },
    ],
    stack: [
      "Test architecture",
      "Automation framework",
      "Protocol validation",
      "CI/CD quality gates",
      "Continuous reporting",
    ],
    outcomes: [
      "Higher test coverage",
      "Continuous regression",
      "Quality gates in pipelines",
      "Scalable QAOps",
    ],
    technologies: [
      "Python",
      "Pytest",
      "Robot Framework",
      "Selenium",
      "Appium",
      "Playwright",
      "Cypress",
      "Jenkins",
      "GitLab CI",
    ],
  },
  {
    slug: "product-enablement",
    title: "Product Enablement",
    href: "/services/product-enablement",
    icon: Rocket,
    short:
      "Enable products with engineering confidence, robust QA adoption, and connected-device validation.",
    hero: "From product idea to validation and launch, Elevro supports embedded, IoT, audio, wireless, and cloud-connected products with end-to-end engineering.",
    capabilities: [
      {
        title: "Continuous Integration & Delivery Pipelines",
        text: "Build and optimize CI/CD pipelines for faster, reliable, and repeatable product delivery.",
      },
      {
        title: "CI/CD Infrastructure Setup and Administration",
        text: "Set up, configure, and manage CI/CD infrastructure across tools, environments, and release workflows.",
      },
      {
        title: "QAOps Engineering",
        text: "Integrate quality gates, automation, reporting, and test execution directly into engineering pipelines.",
      },
      {
        title: "DevOps Engineering",
        text: "Enable DevOps practices across build automation, deployment workflows, environment management, and release operations.",
      },
      {
        title: "Infrastructure Monitoring and Management",
        text: "Monitor and manage infrastructure health, performance, availability, and operational reliability.",
      },
      {
        title: "AIOps",
        text: "Use AI-driven operational intelligence to improve monitoring, incident detection, root-cause analysis, and system reliability.",
      },
    ],
    stack: [
      "Product discovery",
      "Firmware validation",
      "Hardware integration",
      "SDK automation",
      "Release readiness",
    ],
    outcomes: [
      "Faster product readiness",
      "Stable manufacturing workflows",
      "Reduced validation gaps",
      "Confidence across product lifecycle",
    ],
    technologies: [
      "Python",
      "Bash",
      "I2C",
      "Logic Analyzer",
      "Docker",
      "MySQL",
      "TeamCity",
      "Bitbucket",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    href: "/services/artificial-intelligence",
    icon: BrainCircuit,
    short:
      "AI-powered automation, release intelligence, risk analysis, and smarter QA workflows.",
    hero: "Elevro helps teams adopt AI practically across testing, automation, product validation, quality dashboards, and workflow intelligence.",
    capabilities: [
      {
        title: "AI-Based Testing",
        text: "Use AI-assisted test design, smarter regression selection, and intelligent defect insights.",
      },
      {
        title: "Generative AI for QA",
        text: "Generate reusable automation assets, test data, summaries, and quality documentation faster.",
      },
      {
        title: "Release Risk Intelligence",
        text: "Convert build, test, and defect signals into release confidence views.",
      },
      {
        title: "AIOps Enablement",
        text: "Combine monitoring, logging, and operational signals for proactive quality engineering.",
      },
    ],
    stack: [
      "AI-powered QA",
      "Risk scoring",
      "Regression intelligence",
      "Quality dashboards",
      "AIOps workflows",
    ],
    outcomes: [
      "Reduced manual QA effort",
      "Better release visibility",
      "Faster defect triage",
      "Continuous quality improvement",
    ],
    technologies: [
      "Python",
      "Pytest",
      "Playwright",
      "Cypress",
      "Robot Framework",
      "AI/GenAI",
    ],
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering",
    href: "/services/cloud-engineering",
    icon: CloudCog,
    short:
      "CloudOps, DevOps, infrastructure automation, observability, CI/CD, and cloud-native IoT systems.",
    hero: "Elevro delivers CloudOps and DevOps solutions across AWS, Azure, GCP, Kubernetes, Docker, Terraform, Ansible, monitoring, logging, and IoT cloud pipelines.",
    capabilities: [
      {
        title: "CloudOps & DevOps Strategy",
        text: "Design development, deployment, infrastructure, and operational strategies.",
      },
      {
        title: "Multi-Cloud Management",
        text: "AWS, Azure, and GCP infrastructure for compute, storage, serverless, SQL, and cloud-native systems.",
      },
      {
        title: "Infrastructure as Code",
        text: "Automated provisioning with Terraform, Ansible, Puppet, scaling, and optimization workflows.",
      },
      {
        title: "IoT Cloud Solutions",
        text: "Azure IoT Hub, DPS, Stream Analytics, CosmosDB, ADX, APIM, VPN, Blob Storage, and FOTA systems.",
      },
    ],
    stack: [
      "Cloud strategy",
      "IaC automation",
      "CI/CD pipelines",
      "Monitoring & logging",
      "IoT cloud operations",
    ],
    outcomes: [
      "Faster cloud delivery",
      "Reliable deployments",
      "Observable infrastructure",
      "Scalable IoT operations",
    ],
    technologies: [
      "AWS",
      "Azure",
      "GCP",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Puppet",
      "Azure IoT Hub",
    ],
  },
  {
    slug: "digital-engineering",
    title: "Digital Engineering",
    href: "/services/digital-engineering",
    icon: Cpu,
    short:
      "Engineer scalable web, mobile, backend, API, cloud, and IoT systems for modern products.",
    hero: "Elevro builds digital platforms across enterprise web, mobile applications, IoT firmware, BLE/Wi-Fi systems, audio devices, and industrial IoT solutions.",
    capabilities: [
      {
        title: "Enterprise Web & Cloud",
        text: "Design scalable web platforms, APIs, cloud-connected applications, and backend systems.",
      },
      {
        title: "Mobile Applications",
        text: "Build and validate iOS, Android, Appium, XCUITest, and connected mobile experiences.",
      },
      {
        title: "IoT & Embedded Firmware",
        text: "Support firmware, protocol, SDK, and connected-device engineering workflows.",
      },
      {
        title: "Audio & Automotive Systems",
        text: "Support smart audio, Android Auto, AAOS, Bluetooth, Wi-Fi, and vehicle interface validation.",
      },
    ],
    stack: [
      "Web platforms",
      "Mobile apps",
      "Backend APIs",
      "IoT firmware",
      "Connected systems",
    ],
    outcomes: [
      "Reliable digital delivery",
      "Scalable product architecture",
      "Better device interoperability",
      "End-to-end product quality",
    ],
    technologies: [
      "Python",
      "Webserver",
      "API",
      "MySQL",
      "Android",
      "ADB",
      "Logcat",
      "Fastboot",
    ],
  },
];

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
      title: "AIOps vs DevOps: What's the Difference and When Do You Need Both?",
      summary: "AIOps vs DevOps explained: key differences, use cases and when you need both. See how AIOps services and continuous integration services work together.",
      icon: BrainCircuit,
    },
    {
      title: "CI/CD Pipeline Best Practices for Faster and More Reliable Releases",
      summary: "Learn CI/CD pipeline best practices to ship faster and safer. See how CI CD automation services and DevOps engineering help you scale releases.",
      icon: Rocket,
    },
    {
      title: "Continuous Testing in DevOps: A Practical Guide for Faster Releases",
      summary: "A practical guide to integrating continuous testing into CI/CD pipelines, from automated validation and QAOps to quality gates, connected products, and AI-assisted testing.",
      icon: Rocket,
    },
    {
      title: "How Generative AI Is Transforming Software Quality Assurance",
      summary: "From test generation and synthetic IoT data to agentic QA, AI-code validation and governed end-to-end product testing.",
      icon: BrainCircuit,
    },
    {
      title: "AI Based Testing for Modern Product Teams",
      summary:
        "How to connect change impact, cross-product validation and release evidence.",
      icon: BrainCircuit,
    },
    {
      title: "Protocol Automation for Connected Devices",
      summary:
        "How to validate communication, product behaviour and recovery across wireless and serial interfaces.",
      icon: Wifi,
    },
    {
      title: "Building CI/CD Quality Gates for Embedded SDKs",
      summary:
        "How daily builds, Coverity, MISRA compliance, and automated regression reduce release risk.",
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
    hero: "Elevro is focused on intelligent product enablement, robust AI adoption, quality engineering, CloudOps, DevOps, and connected-product validation.",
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
    hero: "Join teams working across AI-powered QA, embedded systems, cloud infrastructure, mobile automation, IoT protocols, and DevOps platforms.",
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
    hero: "Partner with Elevro to co-create accelerators, validate connected products, strengthen cloud operations, and scale quality engineering.",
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
  capabilities: string[];
  relevantExperience: string;
};

export const industries: IndustryItem[] = [
  {
    slug: "consumer-electronics",
    title: "Consumer Electronics",
    href: "/industries/consumer-electronics",
    icon: Smartphone,
    value:
      "Ensuring reliable product experiences across smart, connected, and embedded consumer devices.",
    intro:
      "Consumer electronics products today combine firmware, hardware, mobile apps, wireless connectivity, cloud services, and real-world usage conditions. Elevro helps validate these connected experiences across the full product lifecycle, from device behavior and mobile integration to automation frameworks, CI/CD execution, regression testing, and release readiness.",
    whereElevroHelps: [
      "Smart audio devices",
      "BLE-enabled products",
      "Wearable devices",
      "Wireless modules",
      "Embedded platforms",
      "Connected consumer products",
    ],
    capabilities: [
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
      "Delivering precision, reliability, and compliance-focused validation for healthcare platforms and connected health products.",
    intro:
      "Healthcare and MedTech products demand accuracy, reliability, traceability, and strong validation across every workflow. Elevro supports healthcare technology teams with end-to-end QA, automation, API validation, database checks, regression governance, and connected-device verification.",
    whereElevroHelps: [
      "Healthcare platforms",
      "Connected health devices",
      "Healthcare eCommerce",
      "B2B and B2C workflows",
      "Mobile applications",
      "Backend and admin systems",
    ],
    capabilities: [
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
      "Optimizing digital commerce workflows for performance, reliability, and seamless customer experience.",
    intro:
      "Modern eCommerce platforms depend on accurate product data, inventory synchronization, pricing rules, payment flows, order management, backend operations, and customer-facing experiences. Elevro helps validate these business-critical workflows across web, API, database, and admin systems.",
    whereElevroHelps: [
      "Catalog workflows",
      "Pricing and inventory systems",
      "Cart and checkout flows",
      "Order management",
      "Seller operations",
      "Backend and admin portals",
    ],
    capabilities: [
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
      "Validating connected vehicle experiences across infotainment, Android Auto, AAOS, and in-car systems.",
    intro:
      "Automotive and infotainment systems require dependable validation across vehicle interfaces, communication protocols, mobile connectivity, embedded platforms, and in-car user experiences. Elevro supports automotive product teams with automation frameworks, Android Auto validation, AAOS testing, CI/CD integration, and critical system interface verification.",
    whereElevroHelps: [
      "Android Auto",
      "Android Automotive OS",
      "Infotainment systems",
      "Vehicle connectivity",
      "CAN bus and Vehicle HAL",
      "In-car digital experiences",
    ],
    capabilities: [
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
      "Securing reliable connectivity and interoperability across smart devices, hubs, apps, and voice ecosystems.",
    intro:
      "Smart Home and IoT products operate across a complex ecosystem of devices, mobile apps, hubs, firmware, protocols, cloud services, and voice assistants. Elevro helps teams validate these environments through comprehensive automation, device provisioning, interoperability testing, firmware validation, and connected system verification.",
    whereElevroHelps: [
      "Matter-enabled devices",
      "BLE and Wi-Fi modules",
      "Smart hubs",
      "Mobile apps",
      "Voice assistant ecosystems",
      "Firmware SDK validation",
    ],
    capabilities: [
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
      "Guaranteeing stability, scalability, security, and automation confidence for digital platforms.",
    intro:
      "Cloud and SaaS platforms require strong validation across frontend applications, backend systems, APIs, databases, security workflows, performance behavior, integrations, and continuous release pipelines. Elevro helps SaaS teams establish reliable QA and automation practices that improve coverage, accelerate testing cycles, and strengthen release confidence.",
    whereElevroHelps: [
      "SaaS platforms",
      "Frontend applications",
      "Backend and admin systems",
      "API ecosystems",
      "Security assessment workflows",
      "CI/CD release pipelines",
    ],
    capabilities: [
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
