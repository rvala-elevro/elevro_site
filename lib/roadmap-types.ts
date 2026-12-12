import type { SectionDestination } from "./service-catalog";
import type { LucideIcon } from "lucide-react";
import type { StrategyStageId } from "./strategy-roadmap";

export type DiagramNode = readonly [label: string, icon: LucideIcon];
type ThreeNodes = readonly [DiagramNode, DiagramNode, DiagramNode];

export type EngineeringDiagram = { alt: string } & (
  | { kind: "path" | "loop" | "layers" | "merge"; nodes: ThreeNodes }
  | { kind: "board" | "network"; left: readonly [string, string]; center: string; right: readonly [string, string] }
  | { kind: "gate"; input: string; check: string; pass: string; retry: string }
  | { kind: "instrument"; source: DiagramNode; channels: readonly [string, string] }
  | { kind: "screens"; source: string }
  | { kind: "rollout"; groups: readonly [string, string, string] }
);

export type RoadmapStage = {
  id: string;
  label: string;
  title: string;
  icon: LucideIcon;
  scope: readonly [string, string];
  tools: readonly string[];
  outcome: string;
  diagram: EngineeringDiagram | { kind: "strategy"; stage: StrategyStageId };
  links?: readonly ({ label: string } & SectionDestination)[];
};

export type EngineeringRoadmap = {
  id: string;
  title: string;
  stages: readonly RoadmapStage[];
};
