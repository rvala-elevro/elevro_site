import { Activity, CheckCircle2, CloudCog, Gauge, GitBranch, Package, Rocket, ServerCog, ShieldCheck } from "lucide-react";
import type { EngineeringStep } from "@/components/EngineeringFlow";
import { serviceLinks, type ServiceSlug } from "@/lib/service-catalog";

export const serviceWorkflows: Partial<Record<ServiceSlug, { title: string; steps: EngineeringStep[] }>> = {
  [serviceLinks.delivery.slug]: {
    title: "DevOps Delivery Pipeline",
    steps: [
      { title: "Commit", icon: GitBranch, caption: "Review · Trigger CI" },
      { title: "Build & Package", icon: Package, caption: "Versioned builds · Artifacts" },
      { title: "Verify & Approve", icon: ShieldCheck, caption: "Test, security & release gates", links: [{ label: "Quality engineering", href: serviceLinks.quality.href }] },
      { title: "Deploy", icon: Rocket, caption: "Staged rollout · Environments" },
      { title: "Confirm or Roll Back", icon: CheckCircle2, caption: "Health checks · Recovery plan", links: [{ label: "CloudOps", href: serviceLinks.cloud.href }] },
    ],
  },
  [serviceLinks.cloud.slug]: {
    title: "CloudOps Operating Cycle",
    steps: [
      { title: "Provision", icon: ServerCog, caption: "IaC · Environments · Access" },
      { title: "Operate", icon: CloudCog, caption: "Runbooks · Backup · Recovery" },
      { title: "Observe & Respond", icon: Activity, caption: "Metrics · Logs · Incident response" },
      { title: "Optimize & Scale", icon: Gauge, caption: "Performance · Capacity · Cost" },
    ],
  },
};
