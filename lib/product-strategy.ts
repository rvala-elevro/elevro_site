import { CircuitBoard, ClipboardList, FlaskConical, Network, PanelsTopLeft, Rocket } from "lucide-react";
import { serviceLinks } from "./service-catalog";

export const strategyServices = [
  {
    icon: ClipboardList, title: "Discovery & MVP scoping",
    text: "Rank user needs and decide which device and app features belong in the first release.",
    href: "/resources/case-studies/cloud-iot-development", link: "See a fleet management example",
  },
  {
    icon: PanelsTopLeft, title: "UX prototyping",
    text: "Walk through pairing, daily use and error recovery with a clickable mobile or web prototype.",
    href: serviceLinks.digital.href, link: "Explore digital engineering",
  },
  {
    icon: Network, title: "IoT solution architecture",
    text: "Define which decisions happen on the device, how data moves and what the cloud stores.",
    href: serviceLinks.cloud.href, link: "Explore cloud engineering",
  },
  {
    icon: CircuitBoard, title: "Technology selection",
    text: "Compare processors, radios and software stacks against power, cost and support requirements.",
    href: serviceLinks.hardware.href, link: "Explore hardware engineering",
  },
  {
    icon: FlaskConical, title: "Feasibility & proof of concept",
    text: "Test a risky assumption on representative hardware and document what passed, failed or needs another trial.",
    href: serviceLinks.embedded.href, link: "Explore device software",
  },
  {
    icon: Rocket, title: "Delivery & release planning",
    text: "Sequence board builds, firmware, apps and APIs around integration tests and release criteria.",
    href: serviceLinks.delivery.href, link: "Explore release engineering services",
  },
];

export const deliverables = [
  ["MVP backlog", "Prioritized user stories and acceptance criteria", "Product owners and engineers"],
  ["Clickable prototype", "Linked screens in Figma", "Designers and user research teams"],
  ["System diagram", "Component boundaries and data flows", "Architects and engineering leads"],
  ["API contracts", "Requests, responses, events and error examples", "App, backend and firmware teams"],
  ["Architecture decision records (ADRs)", "Options, rationale and review triggers", "Technical leads and maintainers"],
  ["Proof of concept (PoC) report", "Test setup, measurements and recommendation", "Engineering and product sponsors"],
  ["Risk register", "Risks, owners and mitigation steps", "Delivery leads and quality engineers"],
  ["Milestone plan", "Dependencies, owners and release criteria", "Product and delivery teams"],
] as const;

export const challenges = [
  ["The MVP keeps growing", "Choose one complete user journey and agree on what can wait for a later release."],
  ["Device and cloud disagree", "Decide which state the app should trust when a device goes offline or reconnects."],
  ["Hardware risks surface late", "Measure peak current and radio range in a representative enclosure before committing to a board."],
  ["The protocol doesn’t fit", "Check range, throughput and gateway requirements where the product will actually run."],
  ["Security comes in too late", "Plan how devices establish identity, change owners and receive trusted updates."],
  ["Nobody owns the release", "Assign an owner and exit criteria to each integration, pilot and rollout milestone."],
];

export const technologyCriteria = [
  ["Latency", "Time a command on the home network with the internet disconnected.", "Measure the round trip to the cloud and back over a weak connection."],
  ["Security", "Test pairing and revoke a lost phone’s access.", "Check account permissions and device ownership transfers."],
  ["Cost", "Include any hub and installation costs.", "Estimate messaging, storage and support costs as the fleet grows."],
  ["Power", "Measure how often local discovery wakes the radio.", "Measure energy use during reconnects and message retries."],
  ["Ecosystem", "Test the phones, hubs and controllers users already own.", "Verify account linking and partner APIs."],
  ["Maintainability", "Check compatibility across firmware and hub versions.", "Test API changes against devices still running older firmware."],
] as const;

export const strategyFaqs = [
  {
    question: "What is IoT product strategy and architecture consulting?",
    answer: "Product strategy defines who the product serves and what the first release must do. Architecture assigns that work to hardware, firmware, apps and cloud services, then defines how those parts communicate.",
  },
  {
    question: "What will our team receive?",
    answer: "We agree on the outputs at the start. A full engagement can include an MVP backlog, prototype, system diagram, API contracts, decision records, feasibility report, risk register and milestone plan.",
  },
  {
    question: "Can you help with hardware as well as software?",
    answer: "Yes. We review processor, sensor, power and radio choices alongside firmware, mobile apps, web tools and cloud APIs. We can also plan board bring-up and production testing.",
  },
  {
    question: "How do you compare technology options?",
    answer: "We use your power budget, response time, security needs, target cost, ecosystem and support horizon. An architecture decision record explains the trade-offs and when the team should revisit its choice.",
  },
  {
    question: "When is a proof of concept worth doing?",
    answer: "Use a PoC when one uncertain result could change the architecture or budget. We define the test and pass criteria first, then estimate the time needed from hardware availability, integration work and the measurement window.",
  },
  {
    question: "How can we get started if we already have a prototype?",
    answer: "Share your current design, the user journey and the decision holding up the next build. We can start with an architecture assessment or a focused feasibility test using your prototype.",
  },
  {
    question: "Does Elevro work with teams in the USA and India?",
    answer: "Yes. Elevro has offices in Austin, Texas, and Ahmedabad, India. We agree on review times and document decisions so both teams can work from the same plan.",
  },
];
