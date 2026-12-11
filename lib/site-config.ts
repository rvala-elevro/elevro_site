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
      "Elevro owns end-to-end product engineering from concept to launch across web, mobile, APIs, embedded, IoT, cloud and AI, with quality engineering and test automation.",
    h1: "AI-Powered Product Engineering Company",
  },

  services: {
    "product-strategy-architecture": {
      metaTitle: "Product Strategy & Software Architecture Services | Elevro",
      metaDescription:
        "Define your product roadmap, MVP, UX design and system architecture with Elevro. Validate technical choices through prototyping and proofs of concept.",
      h1: "Product Strategy & Architecture Services",
    },

    "digital-engineering": {
      metaTitle: "Digital Engineering Services & Solutions | Elevro",
      metaDescription:
        "Build enterprise web apps, iOS and Android mobile applications, backends and APIs with Elevro’s digital product engineering services.",
      h1: "Web, Mobile & API Engineering Services",
    },

    "embedded-iot-engineering": {
      metaTitle: "Embedded, IoT & Hardware Engineering Services | Elevro",
      metaDescription:
        "Build connected products with hardware prototyping, embedded firmware, wireless and Matter integration, audio systems and industrial IoT engineering.",
      h1: "Embedded, IoT & Hardware Engineering Services",
    },

    "cloud-engineering": {
      metaTitle: "Cloud Engineering Services & Solutions | Elevro",
      metaDescription:
        "Design and build cloud-native services with Elevro’s cloud engineering, infrastructure as code, multi-cloud, CloudOps and IoT cloud expertise.",
      h1: "Cloud & Platform Engineering Services",
    },

    "artificial-intelligence": {
      metaTitle: "AI Engineering Services & Solutions | Elevro",
      metaDescription:
        "Build AI products and workflows with applied machine learning, generative AI, model evaluation, AI-powered testing and intelligent automation.",
      h1: "AI & Applied Machine Learning Services",
    },

    "intelligent-quality-engineering": {
      metaTitle: "Quality Engineering Services & Solutions | Elevro",
      metaDescription:
        "Improve product quality with Elevro’s AI-powered quality engineering, software testing, test automation, embedded validation and QAOps services.",
      h1: "AI-Powered Quality Engineering & Test Automation",
    },

    "product-enablement": {
      metaTitle: "Product Enablement & DevOps Engineering Services | Elevro",
      metaDescription:
        "Ship products with Elevro’s product enablement, DevOps engineering, CI/CD automation, release engineering, QAOps integration and AIOps capabilities.",
      h1: "DevOps & Release Engineering Services",
    },
  },

  industries: {
    "consumer-electronics": {
      metaTitle: "Consumer Electronics Engineering & Testing | Elevro",
      metaDescription:
        "Engineer and test consumer electronics, embedded firmware, mobile apps and wireless devices from prototype and integration through production validation.",
      h1: "Consumer Electronics Product Engineering",
    },

    "healthcare-medtech": {
      metaTitle: "Healthcare & MedTech Engineering & Testing | Elevro",
      metaDescription:
        "Build and test healthcare applications, connected health devices and APIs with Elevro’s MedTech engineering, software testing and test automation.",
      h1: "Healthcare & MedTech Product Engineering",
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
