import {
  Activity, AppWindow, Blocks, CheckCheck, CloudCog, Code2, Compass,
  DraftingCompass, Lightbulb, ListChecks, Network, Rocket,
  ShieldCheck, SlidersHorizontal, UsersRound,
} from "lucide-react";
import { serviceLinks } from "./service-catalog";
import type { EngineeringRoadmap, RoadmapStage } from "./roadmap-types";

export const lifecyclePhases = [
  {
    id: "discover", label: "Discover & Define", icon: Lightbulb, caption: "Product scope · MVP roadmap",
    title: "Agree on the problem and the first release",
    scope: ["Map users, constraints and the workflows the product must support.", "Prioritize the first release and agree on how success will be measured."],
    tools: ["Discovery workshops", "Journey maps", "MVP backlog"],
    outcome: "A product brief with a scoped MVP and acceptance criteria.",
    diagram: { kind: "merge", nodes: [["User needs", UsersRound], ["Constraints", Compass], ["MVP scope", ListChecks]], alt: "User needs and engineering constraints come together in the scope for the first release." },
    links: [{ label: "Product strategy", href: serviceLinks.strategy.href }],
  },
  {
    id: "design", label: "Design & Architect", icon: DraftingCompass, caption: "UX · Architecture · Prototype",
    title: "Prove how the product will fit together",
    scope: ["Prototype key interactions and define the system boundaries.", "Test the riskiest hardware, software or platform choice before committing to the build."],
    tools: ["Figma", "System diagrams", "Proofs of concept"],
    outcome: "A usable prototype and an architecture the delivery team can implement.",
    diagram: { kind: "layers", nodes: [["User experience", AppWindow], ["Interfaces & data", Network], ["Product architecture", Blocks]], alt: "The user experience, interfaces and product architecture define what the team will build." },
    links: [{ label: "Strategy roadmap", href: serviceLinks.strategy.href, sectionId: "strategy-roadmap" }, { label: "Hardware & systems", href: serviceLinks.hardware.href }],
  },
  {
    id: "build", label: "Build & Integrate", icon: Blocks, caption: "Apps · Devices · Cloud · AI",
    title: "Build a working slice of the product",
    scope: ["Implement the interfaces, application features or device functions the release needs.", "Integrate components early and verify a complete user workflow."],
    tools: ["Version control", "API contracts", "Integration builds"],
    outcome: "A working product increment that can be validated end to end.",
    diagram: { kind: "merge", nodes: [["Features", Code2], ["Interfaces", Network], ["Product", Blocks]], alt: "Implemented features and interfaces are integrated into a working product." },
    links: [{ label: "Web, mobile & APIs", href: serviceLinks.digital.href }, { label: "Device software", href: serviceLinks.embedded.href }, { label: "AI & ML", href: serviceLinks.ai.href }],
  },
  {
    id: "validate", label: "Validate & Verify", icon: ShieldCheck, caption: "QA · Test automation · Evidence",
    title: "Verify the release against product risks",
    scope: ["Exercise critical journeys, interfaces and failure modes on representative targets.", "Collect evidence from functional, performance and regression checks."],
    tools: ["Risk-based coverage", "Reusable test frameworks", "Device and application labs"],
    outcome: "A clear view of release readiness, open issues and residual risk.",
    diagram: { kind: "gate", input: "Build", check: "Tests", pass: "Ready", retry: "Fix", alt: "The integrated build passes through testing before release or another engineering iteration." },
    links: [{ label: "Quality engineering", href: serviceLinks.quality.href }],
  },
  {
    id: "release", label: "Release & Launch", icon: Rocket, caption: "CI/CD · Deployments · Rollback",
    title: "Put the verified version into users’ hands",
    scope: ["Package and promote the approved version through the release environments.", "Check production health and keep the recovery path ready."],
    tools: ["CI/CD", "Staged deployments", "Rollback plans"],
    outcome: "A traceable release with health checks and operational ownership.",
    diagram: { kind: "rollout", groups: ["Staging", "Pilot", "Launch"], alt: "Exposure increases from staging to a pilot release and then to launch." },
    links: [{ label: "DevOps", href: serviceLinks.delivery.href }],
  },
  {
    id: "evolve", label: "Operate & Evolve", icon: CloudCog, caption: "Reliability · Observability · Scale",
    title: "Use production signals to plan the next change",
    scope: ["Monitor user experience, reliability, capacity and operating cost.", "Use incidents and feedback to prioritize and verify improvements."],
    tools: ["Telemetry", "Operational runbooks", "Capacity reviews"],
    outcome: "An operating product and a prioritized backlog informed by real use.",
    diagram: { kind: "loop", nodes: [["Observe", Activity], ["Improve", SlidersHorizontal], ["Verify", CheckCheck]], alt: "Operational observations lead to improvements that are verified against real product behavior." },
    links: [{ label: "CloudOps", href: serviceLinks.cloud.href }],
  },
] satisfies (RoadmapStage & { caption: string })[];

export const lifecycleRoadmap: EngineeringRoadmap = {
  id: "lifecycle", title: "From discovery to production and scale", stages: lifecyclePhases,
};
