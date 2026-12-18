import { Compass, FlaskConical, LayoutTemplate, Network } from "lucide-react";

export const strategyStages = [
  {
    id: "discover", label: "Discover", title: "Define the first release", icon: Compass,
    scope: ["Map users, workflows and product constraints.", "Prioritize the MVP and agree on acceptance criteria."],
    outcome: "A prioritized MVP backlog with acceptance criteria for the first release.",
    tools: ["User journey maps", "Story mapping", "MVP backlog"],
  },
  {
    id: "prototype", label: "Prototype", title: "Walk through the experience", icon: LayoutTemplate,
    scope: ["Map key flows across screens and touchpoints.", "Prototype interactions and test them against real user tasks."],
    outcome: "A clickable prototype and reusable interface patterns.",
    tools: ["Figma", "Wireframes", "Design systems"],
  },
  {
    id: "architect", label: "Architect", title: "Connect the system", icon: Network,
    scope: ["Define device, app, API and cloud boundaries.", "Compare technology choices against latency, security, cost and maintainability."],
    outcome: "A system diagram, API contracts and architecture decision records.",
    tools: ["System diagrams", "API contracts", "Architecture decision records"],
  },
  {
    id: "validate", label: "Prove & plan", title: "Test feasibility and plan delivery", icon: FlaskConical,
    scope: ["Use a proof of concept to test the riskiest technical assumption.", "Plan integration, verification and release milestones around the findings."],
    outcome: "A proof of concept report, risk register and milestone plan through launch.",
    tools: ["Technical proofs of concept", "Risk register", "Release criteria"],
  },
] as const;

export type StrategyStageId = (typeof strategyStages)[number]["id"];
