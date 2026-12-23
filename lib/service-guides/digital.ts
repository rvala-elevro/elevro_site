import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const digitalGuide: ServiceGuide = {
  headline: ["Digital Engineering Services", "for Web, Mobile & APIs"],
  illustration: "digital-workflow",
  alt: "A SaaS web workspace and a mobile app share backend services and APIs that connect enterprise systems and smart devices.",
  action: "Discuss your digital product",
  scope: "What does digital product engineering cover?",
  example: [
    "From internal tool to SaaS product",
    "A team wants to offer its analytics portal to customers. Each company needs its own sign-in, data and reporting rules. We design separate workspaces on a shared platform so the team can ship one release to every customer.",
  ],
  problemsTitle: "Designing for real operating conditions",
  problems: [
    ["Two systems disagree", "A CRM and a support portal both store customer details. We define which system owns each field and how to reconcile changes when a sync fails."],
    ["A large report slows everyone down", "One tenant’s export competes with live requests. We move exports to background workers and limit concurrency by tenant to keep the application responsive."],
    ["Mobile users lose their work", "A field team edits records without connectivity. We save changes locally, resume uploads after a restart and show people when two edits conflict."],
  ],
  capabilitiesTitle: "Digital product development capabilities",
  deliverables: [
    ["Product architecture", "User journeys, service boundaries, data ownership and integration diagrams", "Product owners and architects"],
    ["Web and mobile applications", "Source code, reusable UI components, app builds and setup instructions", "Design and application teams"],
    ["Backend services and APIs", "Database migrations, API contracts, sample requests and integration tests", "Backend engineers and partners"],
    ["SaaS and integration setup", "Tenant configuration, access policies, connectors and data sync procedures", "Platform engineers and administrators"],
    ["Production handover", "Deployment pipelines, monitoring dashboards, recovery steps and support documentation", "Release and operations teams"],
  ],
  comparison: {
    title: "How we modernize enterprise applications",
    headers: ["Starting point", "First change", "How we check it"],
    rows: [
      ["A desktop-only business tool", "Rebuild a frequent task as a responsive web or mobile workflow.", "Observe users completing it on their own devices, including interrupted sessions."],
      ["A tightly coupled backend", "Move one business capability behind a versioned API.", "Run contract tests against existing and new clients before moving traffic."],
      ["A separate deployment for every customer", "Move configuration, identity and access policies into a shared SaaS platform.", "Verify that each tenant retains its settings and can access only its own records."],
      ["A legacy reporting database", "Replicate a subset of data into a dedicated reporting store.", "Compare totals and freshness with the original reports before switching readers."],
    ],
  },
  walkthrough: {
    title: "How a connected product fits into field service",
    steps: [
      ["Detect a change", "A machine reports rising vibration. A backend service compares the readings with the machine’s operating history and flags a sustained change."],
      ["Add business context", "An API links the machine’s serial number to the customer and service history. The web portal shows the trend alongside earlier repairs."],
      ["Work on site", "A technician connects over Bluetooth, reads live diagnostics and records the repair in a mobile app, even without internet access."],
      ["Sync and verify", "When the phone reconnects, the backend updates the service record. The portal compares new readings with the earlier trend so the team can verify recovery."],
    ],
  },
  operations: {
    title: "What we verify before release",
    checks: [
      ["Usability and accessibility", "Walk through key tasks with a keyboard and screen reader. Check error recovery, touch controls and offline behavior on target devices."],
      ["Performance and scale", "Measure page rendering, API latency and database load while tenants run reports, mobile clients sync and other services send events."],
      ["Security and compatibility", "Check access at the API and data layers. Exercise migrations, older clients and rollback paths before expanding a rollout."],
    ],
  },
  industries: {
    "cloud-saas-platforms": "Give each customer a workspace with its own users, feature settings, usage reports and integrations.",
    "healthcare-medtech": "Connect wearable readings to mobile fitness trends and permission-based web dashboards.",
    "ecommerce-retail": "Keep product catalogs, search indexes and content in sync across regional websites and mobile apps.",
    "consumer-electronics": "Build companion apps for pairing, audio settings, diagnostics and firmware updates.",
    "smart-home-iot-matter": "Let households share access, configure automations and distinguish live device state from the last known reading.",
    "automotive-infotainment": "Connect mobile profiles, vehicle settings and in-car experiences across drivers and devices.",
  },
  engagements: [
    ["Product discovery and prototyping", "Test a critical workflow with users and prove the most uncertain integration before committing to the first release."],
    ["Application or API modernization", "Take on a portal, mobile app, backend service or partner integration and migrate users in stages."],
    ["End-to-end product delivery", "Bring design, development, quality engineering and cloud operations together from the first prototype through production support."],
  ],
  practiceTitle: "Case studies in connected product development",
  practice: { featured: ["wireless-audio-product-engineering-tool", "cloud-iot-development"] },
  strengths: [
    ["One team across the product", "Designers, application developers and backend engineers work with the same user scenarios. For connected products, firmware engineers join those design decisions."],
    ["Independent release cycles", "Versioned contracts let a backend change reach production while earlier mobile apps, partner integrations and devices continue to work."],
    ["Feedback from real use", "We connect task completion and user feedback with application traces, API errors and sync failures to prioritize the next improvement."],
  ],
  faq: [
    { question: "Can Elevro own an entire digital product?", answer: "Yes. We can lead product discovery, UX design, architecture, web and mobile development, backend engineering, testing and release. We also work alongside in-house teams on a single application, service or integration." },
    { question: "Can you modernize our enterprise applications in stages?", answer: "We map how users and systems depend on the existing application. We then isolate one business function, run the new and existing versions side by side and compare results before migrating more users." },
    { question: "How do you choose between native and cross-platform mobile development?", answer: "We look at device access, background processing, offline use, performance and how much of the interface iOS and Android can share. For a demanding feature such as Bluetooth audio control, we prototype it on both platforms before choosing a framework." },
    { question: "How do you design a multi-tenant SaaS platform?", answer: "We define the data, identities, permissions and features that belong to each tenant. We choose shared or dedicated storage based on isolation and workload requirements, then test those boundaries across APIs, background jobs, reports and exports." },
    { question: "How do your backend services integrate with existing systems?", answer: "We agree on data ownership, API contracts and authentication with each system owner. We use direct requests for immediate responses and events or scheduled jobs for longer tasks. Retry rules and reconciliation help teams recover from partial failures." },
    { question: "Can you build a companion app for an existing connected product?", answer: "Yes. We review the firmware interfaces, wireless protocols and cloud APIs, then build onboarding, control and diagnostics around them. We test with physical devices to check pairing, reconnection and compatibility across supported firmware versions." },
  ],
  related: [serviceLinks.strategy, serviceLinks.quality, serviceLinks.cloud],
  articles: ["continuous-testing-in-devops", "ci-cd-pipeline-best-practices", "why-release-engineering-matters"],
  contact: ["What are you building or modernizing?", "Tell us who the product serves, which applications and systems it needs to connect and where you need engineering support. We’ll suggest a first milestone."],
};
