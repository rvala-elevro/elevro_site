import { serviceLinks } from "../service-catalog";
import type { ServiceGuide } from "./types";

export const qualityGuide: ServiceGuide = {
  headline: ["Intelligent Quality Engineering", "& Test Automation Services"],
  illustration: "quality-evidence",
  alt: "A single end-to-end test connects edge hardware, a gateway, cloud APIs and mobile and web apps, linking evidence from each layer to the release.",
  action: "Discuss your test strategy",
  scope: "How do you know the whole product works?",
  example: [
    "One release, several versions in the field",
    "The cloud service updates overnight. Gateways upgrade in batches, and some users keep an older app. We test the combinations that coexist during rollout and verify that devices remain controllable after a rollback.",
  ],
  problemsTitle: "Where failures cross system boundaries",
  problems: [
    ["A command succeeds on screen", "A cloud API accepts a command, but the actuator never moves. We compare the request, gateway delivery, firmware logs and measured output to locate the break."],
    ["An edge model misses events", "A model performs well offline but misses events on a device. We replay identical inputs and compare preprocessing, model outputs and decision thresholds on each target."],
    ["A role changes mid-session", "An administrator removes access in a web portal. We check the active mobile session, cached views, API calls and scheduled exports against the new permissions."],
  ],
  capabilitiesTitle: "End-to-end product testing capabilities",
  deliverables: [
    ["Test strategy and coverage map", "Requirements, risks and acceptance criteria mapped to component, integration and system tests", "Product owners and architects"],
    ["Compatibility matrix", "Supported hardware, firmware, gateway, cloud API, OS and app versions", "Engineering and support teams"],
    ["Reusable automation and lab setup", "Versioned suites, device drivers, simulators, fixtures and reset procedures", "Developers and quality engineers"],
    ["Failure analysis", "Steps to reproduce, synchronized traces and the first point where actual behavior diverged", "Teams investigating a defect"],
    ["Release evidence", "CI/CD results by build and variant, quality gates, known limitations and remaining risks", "Release owners"],
  ],
  walkthrough: {
    title: "Inside an end-to-end test of gateway recovery",
    steps: [
      ["Drive a real sensor input", "Apply a known signal on a test rig. Record the value, timestamp and sequence number that the device sends to the gateway."],
      ["Interrupt the uplink", "Disconnect the gateway from the cloud while readings continue. Send a time-limited command from the mobile app and let it expire."],
      ["Trace the reconnect", "Restore connectivity. Follow buffered and live readings through MQTT, cloud processing and storage. Check for gaps, duplicates and stale values."],
      ["Verify the physical result", "Verify that the device ignores the expired command. Send a fresh command, measure the output and compare it with both the app and web dashboard."],
    ],
  },
  industries: {
    "healthcare-medtech": "Trace a wearable’s BLE measurements through mobile sync, cloud storage and fitness trends.",
    "ecommerce-retail": "Check catalog updates, search indexing and role-based access across enterprise portals and mobile apps.",
    "smart-home-iot-matter": "Verify commissioning, multi-controller operation and device recovery after a hub restart.",
    "automotive-infotainment": "Correlate vehicle signals, phone projection and audio focus during calls and navigation prompts.",
    "consumer-electronics": "Confirm that audio routing and playback recover when users switch inputs or reconnect a speaker.",
    "cloud-saas-platforms": "Test tenant isolation, background processing and API compatibility during a rolling deployment.",
  },
  engagements: [
    ["Quality engineering assessment", "Map critical journeys to the tests you already run. Identify untested interfaces, missing device variants and gaps in release criteria."],
    ["Automation and lab engineering", "Build a repeatable test environment for one product line or integration. Connect hardware, simulators and application tests to your pipeline."],
    ["End-to-end quality ownership", "Work alongside product teams from architecture reviews through system validation, release and field support. Turn field failures into regression tests."],
  ],
  practiceTitle: "How Elevro validates connected products",
  practice: { featured: ["boardfarm-hardware-automation", "matter-iot-test-automation-framework"] },
  strengths: [
    ["One investigation across teams", "Firmware, cloud and application engineers work from the same timeline. A shared trace shows which component first departed from the expected behavior."],
    ["A lab that reflects the field", "We reproduce hardware revisions, network conditions and software combinations from real deployments, then repeat the failure after a fix."],
    ["Release decisions by product variant", "A passing result on one board or phone can hide a failure on another. We show which combinations passed, which failed and which remain untested."],
  ],
  faq: [
    { question: "What does end-to-end quality engineering cover?", answer: "We map the intended user outcome to the hardware, firmware, gateways, cloud services, APIs and applications involved. We test each interface and then run the complete journey, including failure and recovery. You can engage us for a specific layer or for quality across the product lifecycle." },
    { question: "How do you combine real devices with simulated tests?", answer: "Simulators let us repeat rare conditions and generate traffic at scale. Hardware-in-the-loop tests use real boards, lab instruments and device controls to verify timing, radio behavior and physical outputs. We run shared scenarios against both where the interfaces allow it." },
    { question: "Can you test enterprise software without any connected hardware?", answer: "Yes. We test SaaS platforms, enterprise web and mobile applications, backend services and third-party integrations. For example, we can trace a change in an enterprise system through a background sync job and verify that the right users see it across web and mobile." },
    { question: "How do you reproduce intermittent field failures?", answer: "We capture the versions, device state and network conditions, then align device logs, protocol traces and application events. Replaying the timing of a disconnect, restart or delayed message helps distinguish a product defect from an unstable test environment." },
    { question: "How do you use AI in test automation?", answer: "We use code changes and defect history to prioritize regression tests, group related failures and suggest missing scenarios. Engineers review the suggestions. Required checks still run, and full regression runs reveal what the selection missed." },
    { question: "Can you extend our automation framework and CI/CD pipeline?", answer: "Yes. We review your existing suites, fixtures and reports, then add the adapters, lab controls or integration checks you need. We link results to the exact build and configuration so release owners can see failed checks, coverage gaps and exceptions." },
  ],
  related: [serviceLinks.ai, serviceLinks.embedded, serviceLinks.delivery],
  articles: ["ai-based-testing-for-modern-product-teams", "continuous-testing-in-devops", "protocol-automation-for-connected-devices"],
  contact: ["Which product journey needs stronger coverage?", "Share the systems involved and the behavior your customers rely on. We’ll map the critical interfaces, test environments and evidence your team needs for release."],
};
