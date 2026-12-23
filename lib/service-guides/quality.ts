import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const qualityGuide: ServiceGuide = {
  headline: ["Intelligent Quality Engineering", "& Test Automation Services"],
  illustration: "quality-evidence",
  alt: "A release check ties a successful checkout and a duplicate order record to the same build, placing the release on hold.",
  action: "Discuss your test strategy",
  scope: "What is intelligent quality engineering?",
  example: [
    "A checkout passes, but two orders exist",
    "The customer sees one confirmation after retrying a timed-out request. A browser test passes. Checking the API, order history and warehouse events exposes the duplicate before the build ships.",
  ],
  problemsTitle: "Where test coverage misses product risk",
  problems: [
    ["High pass rates hide gaps", "Map each critical journey to its integration points, likely failure modes and the checks that would detect them."],
    ["Intermittent failures slow delivery", "Keep the original trace, test data and environment details. Separate fixture and timing issues from defects that affect customers."],
    ["The lab cannot reproduce a field issue", "Record device variants, firmware, app versions and network conditions alongside the test steps."],
  ],
  capabilitiesTitle: "Quality engineering and software testing capabilities",
  deliverables: [
    ["Risk and coverage map", "Critical journeys, failure modes, test levels and remaining gaps", "Product and quality leads"],
    ["Reusable test automation", "Versioned suites, fixtures, adapters and execution instructions", "Developers and test engineers"],
    ["Lab and environment setup", "Device matrix, configuration profiles and reset procedures", "Lab and platform teams"],
    ["CI/CD quality gates", "Required checks, reports and rules for handling failures", "Release engineers"],
    ["Release evidence", "Build-linked results, defect records, exceptions and open risks", "Release owners"],
  ],
  walkthrough: {
    title: "How a retry test catches a duplicate order",
    steps: [
      ["Create the condition", "Delay the response after the service saves an order, then retry from the original client."],
      ["Follow the request", "Collect the browser trace, request identifier and both API responses under the same build."],
      ["Verify the result", "Confirm that the customer, order service and fulfillment system agree on a single order."],
      ["Gate the build", "If a second order exists, hold the release and attach the reproduction steps and records to the defect."],
    ],
  },
  industries: {
    "healthcare-medtech": "Compare readings from connected sensors with what the fitness app stores and displays.",
    "ecommerce-retail": "Exercise payment retries, stock reservations and refunds across customer and operations portals.",
    "smart-home-iot-matter": "Verify commissioning and control against the physical state of the device.",
    "automotive-infotainment": "Exercise phone projection, audio routing and recovery during connection changes.",
    "consumer-electronics": "Test pairing, firmware upgrades and playback across supported hardware variants.",
    "cloud-saas-platforms": "Check role boundaries, API contracts and performance under concurrent tenant workloads.",
  },
  engagements: [
    ["Coverage assessment", "Review a recent field defect or delayed release and identify which checks would have caught the issue earlier."],
    ["Automation pilot", "Automate a high-risk journey, integrate it into CI and show the evidence a failing run produces."],
    ["Ongoing quality engineering", "Maintain suites, lab environments and release reporting as products, devices and supported platforms evolve."],
  ],
  practiceTitle: "Test automation and validation in practice",
  practice: { featured: ["boardfarm-hardware-automation", "matter-iot-test-automation-framework"] },
  strengths: [
    ["Coverage tied to customer impact", "We prioritize faults that affect a purchase, a measurement, a device action or another outcome users rely on."],
    ["Reusable engineering assets", "A product variant can reuse the original scenario and swap the adapter that talks to the hardware, API or interface."],
    ["An explainable release decision", "Each build review shows the checks that ran, the evidence behind failures and the risks still awaiting a decision."],
  ],
  faq: [
    { question: "Can we keep our existing automation framework?", answer: "Yes. We review existing suites, fixtures, reporting and CI jobs. If the core framework fits the product, we extend it and focus on gaps such as flaky setup, missing data checks or device support." },
    { question: "What should we automate first?", answer: "Prioritize journeys with high customer impact, frequent changes and a result that can be verified reliably. Start at the API or component level where possible and add end-to-end checks for the critical integrations." },
    { question: "How do you use AI in software testing?", answer: "AI can propose test scenarios, rank regression tests or group similar failures. Engineers review generated cases and compare prioritization with full regression results. Required checks stay in the pipeline." },
    { question: "Can you test a connected product on real hardware?", answer: "Yes. We combine mobile and API tests with hardware-in-the-loop setups, protocol traces and device controls. A sensor reading, GPIO signal or other independent observation can verify the physical outcome." },
    { question: "How do you handle flaky tests?", answer: "We preserve the first failure and compare repeat runs with the same data and environment. A test removed temporarily from a release gate needs an owner, a repair plan and a record of the coverage gap." },
    { question: "What evidence does a release owner receive?", answer: "A review includes the build and environment, critical scenarios, pass and failure details, unresolved defects and accepted exceptions. This gives the owner a basis for deciding whether to proceed, pause or retest." },
  ],
  related: [serviceLinks.ai, serviceLinks.embedded, serviceLinks.delivery],
  articles: ["ai-based-testing-for-modern-product-teams", "continuous-testing-in-devops", "protocol-automation-for-connected-devices"],
  contact: ["Where does your test coverage fall short?", "Tell us about the product, the platforms you support and a defect or release delay you want to prevent. We’ll identify a starting point for assessment or automation."],
};
