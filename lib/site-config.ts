// lib/site-config.ts

export const siteConfig = {
  name: "Elevro",
  url: "https://www.elevro.com",

  social: {
    linkedin: "https://www.linkedin.com/company/elevro/",
    instagram:
      "https://www.instagram.com/elevro_solutions?stkn=Z2tsMmhxa3pkOGhi",
  },
};

export const seoPages = {
  home: {
    path: "/",
    metaTitle: "AI-Powered Product Engineering Company | Elevro",
    metaDescription:
      "Elevro’s AI-powered product engineering services span web, mobile, APIs, cloud, embedded systems and IoT, from design to test automation and launch.",
    h1: "AI-Powered Product Engineering Company",
  },

  services: {
    "product-strategy-architecture": {
      metaTitle: "Product Strategy & Software Architecture Services | Elevro",
      metaDescription:
        "Plan your connected product with Elevro’s IoT consulting services. Scope the MVP, prototype the user experience and validate the device-to-cloud architecture.",
    },

    "digital-engineering": {
      metaTitle: "Digital Engineering Services for Web, Mobile & APIs | Elevro",
      metaDescription:
        "Elevro’s digital engineering services span enterprise applications, web and mobile development, SaaS platforms, backend services, APIs and connected products.",
    },

    "hardware-system-engineering": {
      metaTitle: "Hardware & System Engineering Services | Elevro",
      metaDescription:
        "Design connected hardware from system architecture and component selection through PCB prototypes, board bring-up, integration and manufacturing readiness.",
    },

    "embedded-iot-engineering": {
      metaTitle: "IoT Firmware & Device Software Engineering Services | Elevro",
      metaDescription:
        "Elevro’s IoT firmware development services cover embedded drivers, FreeRTOS, Linux, Matter, hardware testing and field updates for connected devices.",
    },

    "cloud-engineering": {
      metaTitle: "Cloud Engineering Services & CloudOps | Elevro",
      metaDescription:
        "Elevro’s cloud engineering services cover AWS, Azure and Google Cloud, from migration and infrastructure as code to CloudOps, recovery and cost control.",
    },

    "artificial-intelligence": {
      metaTitle: "AI Engineering Services for ML & Generative AI | Elevro",
      metaDescription:
        "Develop and evaluate AI features with Elevro. Our AI engineering services cover machine learning, generative AI, retrieval, integration and monitoring.",
    },

    "intelligent-quality-engineering": {
      metaTitle: "Quality Engineering Services & Test Automation | Elevro",
      metaDescription:
        "Elevro’s end-to-end quality engineering services cover edge devices, gateways, cloud APIs, mobile and web apps with AI-assisted test automation and CI/CD.",
    },

    "product-enablement": {
      metaTitle: "Release Engineering Services & DevOps Automation | Elevro",
      metaDescription:
        "Elevro’s release engineering services help cloud, mobile and firmware teams automate CI/CD, verify builds, stage deployments and test recovery plans.",
    },
  },

  industries: {
    "consumer-electronics": {
      metaTitle: "Consumer Electronics Product Engineering Services | Elevro",
      metaDescription:
        "Firmware, hardware, companion apps and hardware-in-the-loop testing for audio and IoT devices, from prototype to production. Talk to an engineer.",
      h1: "Consumer Electronics Product Engineering Services",
    },

    "healthcare-medtech": {
      metaTitle: "Healthcare, Fitness & MedTech Engineering & Testing | Elevro",
      metaDescription:
        "Build and test fitness wearables, BLE health monitors and healthcare apps with Elevro’s expertise in sensor integration, firmware, mobile apps and APIs.",
      h1: "Healthcare, Fitness & MedTech Product Engineering",
    },

    "ecommerce-retail": {
      metaTitle: "eCommerce Engineering, Testing & QA | Elevro",
      metaDescription:
        "Build and validate eCommerce and retail platforms. Elevro engineers commerce portals, checkout, APIs and inventory integrations with eCommerce testing and QA.",
      h1: "eCommerce & Retail Product Engineering",
    },

    "automotive-infotainment": {
      metaTitle: "Automotive & Infotainment Engineering & Testing | Elevro",
      metaDescription:
        "Integrate and test automotive software, infotainment systems, Android Automotive OS, Android Auto, connectivity and Vehicle HAL interfaces.",
      h1: "Automotive Software & Infotainment Engineering",
    },

    "smart-home-iot-matter": {
      metaTitle: "IoT, Smart Home & Matter Engineering & Testing | Elevro",
      metaDescription:
        "Develop firmware and connected devices with Elevro’s smart home and Matter engineering, IoT testing, commissioning and interoperability validation.",
      h1: "IoT, Smart Home & Matter Product Engineering",
    },

    "cloud-saas-platforms": {
      metaTitle: "SaaS & Cloud Application Engineering & Testing | Elevro",
      metaDescription:
        "Architect, build and test SaaS and cloud applications, APIs, infrastructure and release workflows with performance, security validation and automation.",
      h1: "SaaS & Cloud Application Engineering",
    },
  },
} as const;
