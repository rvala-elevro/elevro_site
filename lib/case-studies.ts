import type { ResourceDetail } from "./resource-details";
import { caseStudyImage } from "./case-study-artwork";

export type CaseStudyDetail = ResourceDetail & {
  serviceSlugs: string[];
  industrySlugs: string[];
};

// Existing engineering portfolio; no unverified client, performance or certification claims.
export const caseStudyDetails: CaseStudyDetail[] = [
  {
    "type": "case-studies",
    "slug": "cloud-iot-development",
    "heroImage": caseStudyImage("cloud-iot-development"),
    "heroImageAlt": "Cloud-connected sensors, firmware updates, device orchestration and monitoring",
    "heroImageAspectRatio": "16 / 9",
    "title": "Cloud & IoT Development Case Study",
    "category": "Cloud Engineering & IoT",
    "metaTitle": "Cloud & IoT Development: FOTA and Device Management | Elevro",
    "metaDescription": "Cloud-connected products require coordinated firmware updates, group commands and real-time device telemetry. Firmware over-the-air (FOTA) workflows and.",
    "excerpt": "Firmware over-the-air (FOTA) workflows and device management; Scalable group command execution and real-time IoT ingestion; Terraform infrastructure as code and Azure DevOps pipelines.",
    "articleSeo": {
      "section": "Cloud Engineering & IoT",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Cloud & IoT Development Case Study",
        "item": "https://www.elevro.com/resources/case-studies/cloud-iot-development"
      }
    ],
    "relatedPostSlugs": [
      "continuous-testing-in-devops",
      "ci-cd-pipeline-best-practices",
      "aiops-vs-devops"
    ],
    "serviceSlugs": [
      "cloud-engineering",
      "digital-engineering",
      "product-enablement",
      "product-strategy-architecture"
    ],
    "industrySlugs": [
      "smart-home-iot-matter",
      "cloud-saas-platforms"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Cloud-connected products require coordinated firmware updates, group commands and real-time device telemetry. This portfolio experience covers cloud engineering for those connected device operations.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Firmware distribution and group commands need to accommodate devices that are not continuously online. Infrastructure and application changes require controlled, repeatable delivery."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Firmware over-the-air (FOTA) workflows and device management",
          "Scalable group command execution and real-time IoT ingestion",
          "Terraform infrastructure as code and Azure DevOps pipelines"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Device layer — connected devices exchange telemetry, command responses and firmware update status.",
          "Cloud layer — device and group operations coordinate commands and ingest events, exposing device state for investigation.",
          "Delivery layer — Terraform defines infrastructure; Azure DevOps supports repeatable environment and application releases."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Define observable device lifecycle and command states, including failures.",
          "Organize group command execution so outcomes can be associated with individual target devices.",
          "Connect incoming IoT events to cloud workflows and manage configuration through infrastructure as code.",
          "Integrate delivery into Azure DevOps and validate device-to-cloud interfaces before release."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "FOTA",
          "IoT ingestion",
          "Group command execution",
          "Terraform",
          "Azure DevOps"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "A repeatable engineering approach to firmware and cloud releases.",
          "Clearer visibility into device commands and update status.",
          "A foundation for scalable device operations and repeatable infrastructure changes."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Cloud Engineering Services",
              "href": "/services/cloud-engineering"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ],
          [
            {
              "text": "Cloud & SaaS Platforms",
              "href": "/industries/cloud-saas-platforms"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "embedded-sdk-ci-cd-wifi-ble",
    "heroImage": caseStudyImage("embedded-sdk-ci-cd-wifi-ble"),
    "heroImageAlt": "Embedded Wi-Fi and BLE module with automated SDK build, validation and release pipeline",
    "heroImageAspectRatio": "16 / 9",
    "title": "CI/CD for Low Power Wi-Fi & BLE IoT Module SDK",
    "category": "Embedded SDK & DevOps",
    "metaTitle": "Embedded Firmware SDK CI/CD for Wi-Fi & BLE | Elevro",
    "metaDescription": "Low-power wireless SDK development spans firmware, libraries, example applications and multiple target configurations. Firmware SDK generation with GitLab.",
    "excerpt": "Firmware SDK generation with GitLab CI; Coverity static analysis and MISRA-2012 coding-standard checks; Regression tracking with Jira and Xray; artifact management using S3 and Nexus.",
    "articleSeo": {
      "section": "Embedded SDK & DevOps",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "CI/CD for Low Power Wi-Fi & BLE IoT Module SDK",
        "item": "https://www.elevro.com/resources/case-studies/embedded-sdk-ci-cd-wifi-ble"
      }
    ],
    "relatedPostSlugs": [
      "building-cicd-quality-gates-for-embedded-sdks",
      "ci-cd-pipeline-best-practices",
      "continuous-testing-in-devops"
    ],
    "serviceSlugs": [
      "product-enablement",
      "intelligent-quality-engineering",
      "digital-engineering",
      "embedded-iot-engineering"
    ],
    "industrySlugs": [
      "smart-home-iot-matter",
      "consumer-electronics"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Low-power wireless SDK development spans firmware, libraries, example applications and multiple target configurations. This portfolio experience focuses on SDK generation, validation and artifact delivery.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Compilation alone is insufficient for release readiness. Firmware changes can affect code quality, memory behavior and physical-device connectivity; teams need reproducible artifacts and traceable evidence."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Firmware SDK generation with GitLab CI",
          "Coverity static analysis and MISRA-2012 coding-standard checks",
          "Regression tracking with Jira and Xray; artifact management using S3 and Nexus"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Build layer — repository changes trigger SDK generation and versioned artifacts.",
          "Quality layer — static analysis, coding-standard checks and automated regression provide complementary signals.",
          "Traceability layer — Jira/Xray records and artifact repositories associate evidence with the correct build."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Separate target configurations and identify the SDK artifacts associated with each build.",
          "Integrate static analysis and coding-standard checks before broader validation.",
          "Connect firmware regression execution to CI and retain diagnostic logs and results.",
          "Publish controlled artifacts and associate release candidates with validation records."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "GitLab CI",
          "Coverity",
          "MISRA C:2012",
          "Jira",
          "Xray",
          "Amazon S3",
          "Nexus",
          "Embedded SDKs"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Reproducible SDK generation and clearer release traceability.",
          "Quality checks integrated throughout the engineering workflow.",
          "A consistent foundation for continuous firmware regression."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "boardfarm-hardware-automation",
    "heroImage": caseStudyImage("boardfarm-hardware-automation"),
    "heroImageAlt": "Parallel hardware test boards connected to automated lab orchestration and execution reporting",
    "heroImageAspectRatio": "16 / 9",
    "title": "Boardfarm Hardware Automation",
    "category": "Embedded Hardware Validation",
    "metaTitle": "Boardfarm Hardware Test Automation Case Study | Elevro",
    "metaDescription": "Embedded product teams need access to physical boards for integration and regression testing. Board and device management for physical hardware.",
    "excerpt": "Board and device management for physical hardware execution; Reusable device utilities, test coverage and exception handling; Scalable execution infrastructure using LSF.",
    "articleSeo": {
      "section": "Embedded Hardware Validation",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Boardfarm Hardware Automation",
        "item": "https://www.elevro.com/resources/case-studies/boardfarm-hardware-automation"
      }
    ],
    "relatedPostSlugs": [
      "building-cicd-quality-gates-for-embedded-sdks",
      "protocol-automation-for-connected-devices",
      "continuous-testing-in-devops"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "product-enablement"
    ],
    "industrySlugs": [
      "consumer-electronics",
      "smart-home-iot-matter"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Embedded product teams need access to physical boards for integration and regression testing. A shared boardfarm provides a repeatable foundation for executing hardware-dependent tests without individual lab setups.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Board availability, firmware state, peripheral connectivity and failed-run recovery complicate physical-device testing. Infrastructure exceptions need to be distinguished from product failures."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Board and device management for physical hardware execution",
          "Reusable device utilities, test coverage and exception handling",
          "Scalable execution infrastructure using LSF"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Lab layer — physical boards and connected devices provide the test environment.",
          "Control layer — reusable device utilities abstract setup, access and hardware interactions.",
          "Scheduling layer — LSF distributes jobs across available resources, while results and exceptions inform investigation."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Define board configurations and supported test capabilities.",
          "Organize reusable setup, execution and cleanup utilities for hardware suites.",
          "Schedule hardware-dependent jobs with resource constraints and isolate unavailable-device exceptions.",
          "Collect test results and exception context to support repeatable debugging."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Embedded boards",
          "Hardware-in-the-loop testing",
          "Device utilities",
          "LSF job scheduling",
          "Test automation"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "A shared model for automated physical-device testing.",
          "Better separation of infrastructure exceptions and product failures.",
          "A foundation for scaling regression across boards and test suites."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "matter-iot-test-automation-framework",
    "heroImage": caseStudyImage("matter-iot-test-automation-framework"),
    "heroImageAlt": "Connected smart home devices, provisioning and automated interoperability validation",
    "heroImageAspectRatio": "16 / 9",
    "title": "Matter IoT Test Automation Framework",
    "category": "Matter & Smart Home",
    "metaTitle": "Matter IoT Test Automation Framework Case Study | Elevro",
    "metaDescription": "Matter-enabled smart home products must operate across physical devices, controllers, mobile applications and user-facing ecosystems. Device provisioning.",
    "excerpt": "Device provisioning and commissioning with mobile application automation; Multi-hub interoperability and voice command validation; GPIO-based hardware interaction, diagnostic capture and execution reporting.",
    "articleSeo": {
      "section": "Matter & Smart Home",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Matter IoT Test Automation Framework",
        "item": "https://www.elevro.com/resources/case-studies/matter-iot-test-automation-framework"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "building-cicd-quality-gates-for-embedded-sdks",
      "ai-based-testing-for-modern-product-teams"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "product-enablement",
      "digital-engineering",
      "embedded-iot-engineering"
    ],
    "industrySlugs": [
      "smart-home-iot-matter",
      "consumer-electronics"
    ],
    "heroImageCaption": "Representative industry illustration, not a client product photograph.",
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Matter-enabled smart home products must operate across physical devices, controllers, mobile applications and user-facing ecosystems. This portfolio experience covers automated provisioning, interoperability and behavior validation.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Successful commissioning alone does not prove reliable operation across controllers, network changes and user interactions. Automation must coordinate physical state with app and hub behavior."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Device provisioning and commissioning with mobile application automation",
          "Multi-hub interoperability and voice command validation",
          "GPIO-based hardware interaction, diagnostic capture and execution reporting"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Device layer — Matter-enabled firmware and GPIO-accessible hardware provide the state to validate.",
          "Interaction layer — mobile applications, smart home hubs and voice workflows exercise commissioning and control.",
          "Automation layer — reusable utilities coordinate hardware, application and ecosystem actions and capture evidence."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Model provisioning and device-state transitions as repeatable scenarios with explicit assertions.",
          "Coordinate mobile actions with physical hardware verification, not just UI success messages.",
          "Exercise supported hub and voice assistant combinations and capture diagnostics.",
          "Report results with device, firmware and ecosystem context to support interoperability regression."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Matter",
          "Mobile app automation",
          "Smart home hubs",
          "GPIO",
          "Voice assistant validation",
          "Device logs"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Repeatable validation across physical device and ecosystem workflows.",
          "A structured basis for interoperability regression.",
          "Traceable evidence supporting release and certification readiness without claiming certification approval."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "wireless-audio-product-engineering-tool",
    "heroImage": caseStudyImage("wireless-audio-product-engineering-tool"),
    "heroImageAlt": "Wireless audio circuit board connected to serial configuration, firmware and engineering diagnostics",
    "heroImageAspectRatio": "16 / 9",
    "title": "Wireless Audio Product Engineering Support Tool",
    "category": "Audio & Digital Engineering",
    "metaTitle": "Wireless Audio Product Engineering and I2C Tool | Elevro",
    "metaDescription": "Wireless audio engineering involves hardware configuration, firmware behavior and repeatable module operations. I2C serial control and firmware behavior.",
    "excerpt": "I2C serial control and firmware behavior investigation with logic analyzer diagnostics; Webserver and API integration for engineering operations with MySQL; Docker and CI/CD integration for supporting software.",
    "articleSeo": {
      "section": "Audio & Digital Engineering",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Wireless Audio Product Engineering Support Tool",
        "item": "https://www.elevro.com/resources/case-studies/wireless-audio-product-engineering-tool"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "ci-cd-pipeline-best-practices"
    ],
    "serviceSlugs": [
      "digital-engineering",
      "product-enablement",
      "intelligent-quality-engineering",
      "embedded-iot-engineering"
    ],
    "industrySlugs": [
      "consumer-electronics"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Wireless audio engineering involves hardware configuration, firmware behavior and repeatable module operations. This portfolio experience covers a web-based engineering support tool linking browser workflows to module-level control and diagnostics.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Manual device utility interaction can make configuration inconsistent and complicate root-cause analysis. Engineering teams need visibility into issued commands and module responses."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "I2C serial control and firmware behavior investigation with logic analyzer diagnostics",
          "Webserver and API integration for engineering operations with MySQL",
          "Docker and CI/CD integration for supporting software"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Hardware layer — I2C serial communication connects software-controlled operations to the audio module.",
          "Service layer — a webserver and APIs coordinate engineering operations and MySQL data storage.",
          "Delivery layer — Docker and CI/CD support repeatable deployment while logic analyzer traces support device debugging."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Map module commands and expected responses using firmware and logic analyzer evidence.",
          "Provide browser-based workflows for controlled device operations and diagnostic context.",
          "Connect engineering operations to backend APIs and data storage.",
          "Package the supporting tool in a containerized delivery workflow."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "I2C",
          "Serial interfaces",
          "Logic analyzer",
          "Webserver",
          "APIs",
          "MySQL",
          "Docker",
          "CI/CD"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "A software-driven approach to repeatable module operations.",
          "Better correlation between application commands and hardware diagnostics.",
          "A maintainable foundation for device configuration and engineering support."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "smart-audio-device-test-automation",
    "heroImage": caseStudyImage("smart-audio-device-test-automation"),
    "heroImageAlt": "Connected television, soundbar and speaker system with automated audio validation",
    "heroImageAspectRatio": "16 / 9",
    "title": "Smart Audio Device Test Automation",
    "category": "Smart Audio & Consumer Electronics",
    "metaTitle": "Smart Audio Device Test Automation Case Study | Elevro",
    "metaDescription": "Smart audio products combine wired and wireless inputs, networking, firmware and user control. Optical, HDMI eARC, Aux, Bluetooth, Ethernet and Wi-Fi.",
    "excerpt": "Optical, HDMI eARC, Aux, Bluetooth, Ethernet and Wi-Fi validation; Alexa and Google voice integration workflows; Android kernel, firmware and API validation.",
    "articleSeo": {
      "section": "Smart Audio & Consumer Electronics",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Smart Audio Device Test Automation",
        "item": "https://www.elevro.com/resources/case-studies/smart-audio-device-test-automation"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "continuous-testing-in-devops"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "digital-engineering"
    ],
    "industrySlugs": [
      "consumer-electronics",
      "smart-home-iot-matter"
    ],
    "heroImageCaption": "Representative industry illustration, not a client product photograph.",
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Smart audio products combine wired and wireless inputs, networking, firmware and user control. This portfolio experience focuses on system-level validation across these interacting interfaces.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Audio failures may originate in input selection, connectivity, firmware or control workflows. Interface-by-interface testing can miss defects in mode transitions, reconnection and integrated product behavior."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Optical, HDMI eARC, Aux, Bluetooth, Ethernet and Wi-Fi validation",
          "Alexa and Google voice integration workflows",
          "Android kernel, firmware and API validation"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Physical and connectivity layer — audio inputs, wired networking and wireless connections provide test inputs.",
          "Device layer — firmware and Android kernel behavior govern audio and connectivity state.",
          "Control layer — automation, product APIs and voice interactions exercise scenarios and capture system evidence."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Map input, connectivity and control features into a supported configuration matrix.",
          "Exercise interface transitions and control workflows with explicit device behavior checks.",
          "Correlate firmware, kernel and API evidence when scenarios fail.",
          "Organize repeatable regression scenarios to support product changes."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Optical audio",
          "HDMI eARC",
          "Aux",
          "Bluetooth",
          "Ethernet",
          "Wi-Fi",
          "Alexa",
          "Google voice integration",
          "Android kernel",
          "Firmware APIs"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Structured coverage across audio and connectivity interfaces.",
          "More useful evidence for cross-layer investigations.",
          "Repeatable validation of integrated audio and control behavior."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "android-auto-automation",
    "heroImage": caseStudyImage("android-auto-automation"),
    "heroImageAlt": "Smartphone connected to an in-car infotainment display with automated interface validation",
    "heroImageAspectRatio": "16 / 9",
    "title": "Android Auto Automation",
    "category": "Automotive & Infotainment",
    "metaTitle": "Android Auto Test Automation Case Study | Elevro",
    "metaDescription": "Android Auto connects mobile applications with vehicle infotainment through wired and wireless transports. USB, Bluetooth and Wi-Fi connectivity.",
    "excerpt": "USB, Bluetooth and Wi-Fi connectivity testing; UI automation, media playback and call handling; Jenkins and GitLab CI integration.",
    "articleSeo": {
      "section": "Automotive & Infotainment",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Android Auto Automation",
        "item": "https://www.elevro.com/resources/case-studies/android-auto-automation"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "continuous-testing-in-devops"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "product-enablement"
    ],
    "industrySlugs": [
      "automotive-infotainment"
    ],
    "heroImageCaption": "Representative industry illustration, not a client product photograph.",
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Android Auto connects mobile applications with vehicle infotainment through wired and wireless transports. This portfolio experience covers automated connectivity and user-facing feature validation.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "Projection and infotainment interactions depend on the phone, head unit, transport and application state. A feature can pass in one mode yet fail after reconnection or in another supported environment."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "USB, Bluetooth and Wi-Fi connectivity testing",
          "UI automation, media playback and call handling",
          "Jenkins and GitLab CI integration"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Interaction layer — Android phone and head-unit workflows provide the user-facing test surface.",
          "Connectivity layer — USB, Bluetooth and Wi-Fi establish supported transport paths.",
          "Execution layer — UI automation and CI pipelines coordinate repeatable scenarios and test results."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Define supported connection and reconnection workflows with state checks.",
          "Automate media and call handling scenarios, distinguishing setup errors from feature failures.",
          "Exercise supported combinations and retain relevant diagnostics.",
          "Integrate regression execution into Jenkins or GitLab CI."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Android Auto",
          "USB",
          "Bluetooth",
          "Wi-Fi",
          "UI automation",
          "Jenkins",
          "GitLab CI"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Repeatable infotainment feature and connectivity regression.",
          "Clearer failure context across phone, head-unit and transport interactions.",
          "Continuous validation integrated into delivery workflows."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Automotive & Infotainment",
              "href": "/industries/automotive-infotainment"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "android-automotive-os-automation",
    "heroImage": caseStudyImage("android-automotive-os-automation"),
    "heroImageAlt": "Vehicle cockpit and embedded diagnostics with vehicle interface and system automation",
    "heroImageAspectRatio": "16 / 9",
    "title": "Android Automotive OS Automation",
    "category": "Automotive Software & AAOS",
    "metaTitle": "Android Automotive OS (AAOS) Test Automation | Elevro",
    "metaDescription": "Android Automotive OS runs on the in-vehicle system and combines Android platform behavior with vehicle-specific interfaces. Android instrumentation.",
    "excerpt": "Android instrumentation testing with ADB, Logcat and Fastboot; CAN bus and Vehicle Hardware Abstraction Layer (VHAL) validation; System behavior verification and diagnostic evidence.",
    "articleSeo": {
      "section": "Automotive Software & AAOS",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "Android Automotive OS Automation",
        "item": "https://www.elevro.com/resources/case-studies/android-automotive-os-automation"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "continuous-testing-in-devops"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "digital-engineering",
      "product-enablement"
    ],
    "industrySlugs": [
      "automotive-infotainment"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Android Automotive OS runs on the in-vehicle system and combines Android platform behavior with vehicle-specific interfaces. This portfolio experience focuses on validation beyond application UI.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "A UI result alone cannot establish that vehicle signals and platform services are integrated correctly. AAOS testing requires controlled device state, platform diagnostics and vehicle-interface checks."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Android instrumentation testing with ADB, Logcat and Fastboot",
          "CAN bus and Vehicle Hardware Abstraction Layer (VHAL) validation",
          "System behavior verification and diagnostic evidence"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Vehicle interface — CAN bus and Vehicle HAL connect vehicle properties to the platform in supported configurations.",
          "Android platform — AAOS services, instrumentation and application behavior expose integration points.",
          "Diagnostics — ADB, Logcat and Fastboot support device access, debugging and environment preparation."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Establish a controlled AAOS environment and expected vehicle-property interactions.",
          "Exercise system and application behavior using instrumentation and platform commands.",
          "Validate supported CAN/VHAL interactions and correlate logs with test results.",
          "Organize repeatable checks for regression across system changes."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Android Automotive OS",
          "ADB",
          "Logcat",
          "Fastboot",
          "Android instrumentation",
          "CAN bus",
          "Vehicle HAL"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Structured evidence across Android platform and vehicle interfaces.",
          "Repeatable system-level regression rather than UI-only validation.",
          "Better diagnostic context for platform integration investigations."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Product Enablement & DevOps Engineering",
              "href": "/services/product-enablement"
            }
          ],
          [
            {
              "text": "Automotive & Infotainment",
              "href": "/industries/automotive-infotainment"
            }
          ]
        ]
      }
    ]
  },
  {
    "type": "case-studies",
    "slug": "ble-module-sdk-validation",
    "heroImage": caseStudyImage("ble-module-sdk-validation"),
    "heroImageAlt": "BLE module and connected health devices with repeatable interoperability tests and engineering reports",
    "heroImageAspectRatio": "16 / 9",
    "title": "BLE Module & SDK Validation for Connected Health Devices",
    "category": "BLE & Connected Health",
    "metaTitle": "BLE Module & SDK Validation for Connected Health | Elevro",
    "metaDescription": "Connected health products rely on communication between BLE modules, firmware SDKs and Android or iOS apps. Raspberry Pi GPIO test bed and reusable device.",
    "excerpt": "Raspberry Pi GPIO test bed and reusable device interaction utilities; Unit testing and Android/iOS interoperability; Execution reporting and approval workflows for engineering review.",
    "articleSeo": {
      "section": "BLE & Connected Health",
      "schemaType": "Article",
      "organization": {
        "name": "Elevro",
        "url": "https://www.elevro.com",
        "logo": "/apple-icon.png"
      }
    },
    "publishedAt": "Engineering portfolio",
    "readTime": "3 min read",
    "showBreadcrumbs": true,
    "breadcrumbs": [
      {
        "name": "Home",
        "item": "https://www.elevro.com/"
      },
      {
        "name": "Case Studies",
        "item": "https://www.elevro.com/resources/case-studies"
      },
      {
        "name": "BLE Module & SDK Validation for Connected Health Devices",
        "item": "https://www.elevro.com/resources/case-studies/ble-module-sdk-validation"
      }
    ],
    "relatedPostSlugs": [
      "protocol-automation-for-connected-devices",
      "ai-based-testing-for-modern-product-teams"
    ],
    "serviceSlugs": [
      "intelligent-quality-engineering",
      "digital-engineering",
      "embedded-iot-engineering"
    ],
    "industrySlugs": [
      "healthcare-medtech",
      "consumer-electronics",
      "smart-home-iot-matter"
    ],
    "sections": [
      {
        "type": "text",
        "title": "Product and project overview",
        "paragraphs": [
          "Connected health products rely on communication between BLE modules, firmware SDKs and Android or iOS apps. This portfolio experience covers module and SDK validation, interoperability and test evidence workflows.",
          "This case study describes engineering experience represented in Elevro's portfolio. Client identity, confidential implementation details and unverified quantitative results are intentionally excluded."
        ]
      },
      {
        "type": "text",
        "title": "Engineering challenge",
        "paragraphs": [
          "BLE behavior depends on connection state, supported services and characteristics, mobile platforms and physical-device interactions. Validation needs to establish expected data and responses across supported workflows."
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering scope",
        "items": [
          "Raspberry Pi GPIO test bed and reusable device interaction utilities",
          "Unit testing and Android/iOS interoperability",
          "Execution reporting and approval workflows for engineering review"
        ]
      },
      {
        "type": "steps",
        "title": "Solution architecture",
        "items": [
          "Hardware layer — BLE modules and Raspberry Pi GPIO-controlled equipment provide repeatable interactions.",
          "Protocol and application layer — supported BLE services and characteristics exchange data with Android and iOS.",
          "Validation layer — unit and integration tests collect outcomes for review and approval workflows."
        ]
      },
      {
        "type": "steps",
        "title": "Implementation approach",
        "items": [
          "Identify supported BLE communication and health-profile workflows with expected state and data.",
          "Exercise hardware interactions alongside mobile scenarios using GPIO-based control.",
          "Combine SDK unit checks with device-to-app interoperability regression and capture diagnostics.",
          "Retain traceable results for engineering review; regulatory approval requires separate product-specific evidence."
        ]
      },
      {
        "type": "bullets",
        "title": "Technology stack",
        "items": [
          "Bluetooth Low Energy",
          "BLE services and characteristics",
          "Raspberry Pi GPIO",
          "Embedded SDK",
          "Android",
          "iOS",
          "Unit tests"
        ]
      },
      {
        "type": "bullets",
        "title": "Engineering and business value",
        "items": [
          "Repeatable module and SDK validation across hardware and mobile platforms.",
          "A structured basis for health-device interoperability and review workflows.",
          "Traceable engineering evidence without unverified regulatory or performance claims."
        ]
      },
      {
        "type": "bullets",
        "title": "Related Elevro services and industries",
        "items": [
          [
            {
              "text": "Intelligent Quality Engineering",
              "href": "/services/intelligent-quality-engineering"
            }
          ],
          [
            {
              "text": "Digital Engineering Services",
              "href": "/services/digital-engineering"
            }
          ],
          [
            {
              "text": "Healthcare & MedTech",
              "href": "/industries/healthcare-medtech"
            }
          ],
          [
            {
              "text": "Consumer Electronics",
              "href": "/industries/consumer-electronics"
            }
          ],
          [
            {
              "text": "Smart Home, IoT & Matter",
              "href": "/industries/smart-home-iot-matter"
            }
          ]
        ]
      }
    ]
  }
];
