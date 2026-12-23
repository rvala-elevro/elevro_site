import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const digitalGuide: ServiceGuide = {
  headline: ["Digital Engineering Services", "for Web, Mobile & APIs"],
  illustration: "digital-workflow",
  alt: "An order approved on a phone appears with the same reference and status in a web portal.",
  action: "Discuss your application",
  scope: "What does digital product engineering cover?",
  example: [
    "One order across two screens",
    "A buyer submits a purchase order on the web. A manager approves it on a phone. The warehouse needs one confirmed order, even if the phone loses its connection and retries.",
  ],
  problemsTitle: "Where digital products lose consistency",
  problems: [
    ["Different rules on each screen", "Keep business rules in the service that owns the transaction. Test both clients against the same decisions."],
    ["An integration breaks older apps", "Record the responses each supported version expects. Check those contracts before changing an API."],
    ["A slow portal hides the bottleneck", "Trace a user action through rendering, network calls and database queries to find where the time goes."],
  ],
  capabilitiesTitle: "Web, mobile and backend development capabilities",
  deliverables: [
    ["User journeys and prototypes", "Role maps, interaction designs and acceptance criteria", "Product owners and designers"],
    ["Web and mobile applications", "Versioned builds, reusable UI components and setup instructions", "Application developers"],
    ["Backend services and APIs", "Data models, API contracts, integration examples and error responses", "Backend and partner teams"],
    ["Integration and test results", "Supported client versions, journey tests and accessibility findings", "Quality and release leads"],
    ["Launch and support plan", "Rollout steps, monitoring views and recovery procedures", "Operations and support teams"],
  ],
  comparison: {
    title: "Choosing how to modernize an application",
    headers: ["Starting point", "Approach", "What to verify"],
    rows: [
      ["A hard-to-use portal", "Replace the busiest screens while retaining proven business services.", "Can users finish the task with the same permissions and fewer steps?"],
      ["A tightly coupled backend", "Move one business function behind a versioned API.", "Can existing consumers and the new client run side by side?"],
      ["A legacy data store", "Rehearse the migration on a representative sample and reconcile records.", "Do totals, ownership and transaction histories match before cutover?"],
      ["A desktop-only workflow", "Design the mobile journey around short sessions and interruptions.", "Can users resume safely on another device?"],
    ],
  },
  walkthrough: {
    title: "How an approval travels from mobile to the warehouse",
    steps: [
      ["Submit", "The web portal creates an order and returns a reference both clients can use."],
      ["Approve", "The mobile app sends the reference and order version. The API checks the manager’s permissions."],
      ["Reconcile", "The backend records the decision once. A retry returns the existing result."],
      ["Fulfill", "The warehouse receives the approved order. The portal displays the latest fulfillment state."],
    ],
  },
  operations: {
    title: "What we check before a web or mobile launch",
    checks: [
      ["Accessibility", "Complete the main journey with a keyboard and screen reader, including validation errors and recovery."],
      ["Performance", "Measure rendering and API latency on target devices with realistic data volumes and network conditions."],
      ["Compatibility", "Run old and new clients against the release candidate and exercise the fallback path for a failed dependency."],
    ],
  },
  industries: {
    "ecommerce-retail": "Keep carts, payments, inventory and returns consistent across channels.",
    "healthcare-medtech": "Connect fitness apps and portals to wearable data, with clear account permissions.",
    "cloud-saas-platforms": "Build tenant administration, account provisioning and reporting workflows.",
    "consumer-electronics": "Pair products, change settings and explain device state in a companion app.",
  },
  engagements: [
    ["Product discovery", "Prototype a difficult journey and agree on scope, dependencies and acceptance criteria."],
    ["A feature or modernization project", "Own one application, API integration or migration through a staged launch."],
    ["Ongoing product development", "Extend the platform as your users, data volumes and integration needs grow."],
  ],
  practiceTitle: "Digital engineering in practice",
  practice: { featured: ["wireless-audio-product-engineering-tool", "cloud-iot-development"] },
  strengths: [
    ["One owner for the full journey", "Designers, frontend developers and backend engineers work from the same acceptance criteria."],
    ["A measured migration", "We compare results from the existing and replacement systems before moving traffic."],
    ["Feedback from real use", "Application errors and incomplete tasks guide which improvements the team makes next."],
  ],
  faq: [
    { question: "Can Elevro build an entire digital product?", answer: "Yes. We can take a product from discovery and UX design through web or mobile development, backend integration, validation and release. We can also own a defined part of an existing platform." },
    { question: "Can you modernize our application in stages?", answer: "Yes. We start with the dependencies and usage of a single workflow. A versioned interface lets the current application keep working as the team introduces and verifies its replacement." },
    { question: "How do you choose between native and cross-platform mobile development?", answer: "We look at the device features, offline behavior, performance and release cadence you need. For a difficult integration such as Bluetooth pairing, a prototype on both iOS and Android can settle the choice." },
    { question: "Can you integrate with existing enterprise systems?", answer: "We review the available APIs, data ownership and access rules for each system. We then define how to handle timeouts, retries and conflicting updates before building the integration." },
    { question: "How do you verify a multi-tenant SaaS product?", answer: "We test the same journey with users from different organizations and roles. Checks cover visible controls, API permissions, exported records and the data returned by background jobs." },
    { question: "What helps you scope a digital engineering project?", answer: "A description of the users, one important workflow and the systems it touches are enough to begin. Existing screens, API documentation or support issues help identify the first milestone." },
  ],
  related: [serviceLinks.strategy, serviceLinks.quality, serviceLinks.cloud],
  articles: ["continuous-testing-in-devops", "ci-cd-pipeline-best-practices", "why-release-engineering-matters"],
  contact: ["What should your users be able to do?", "Tell us where a journey starts, where it breaks down and which systems are involved. We’ll identify a practical first milestone and what it will take to verify it."],
};
