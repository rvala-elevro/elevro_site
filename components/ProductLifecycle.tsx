import { Blocks, CloudCog, DraftingCompass, Lightbulb, Rocket, ShieldCheck } from "lucide-react";
import EngineeringFlow, { type EngineeringStep } from "@/components/EngineeringFlow";
import { serviceLinks } from "@/lib/service-catalog";

const phases: EngineeringStep[] = [
  {
    title: "Discover & Define",
    icon: Lightbulb,
    caption: "Product scope · MVP roadmap",
    links: [{ label: "Product strategy", href: serviceLinks.strategy.href }],
  },
  {
    title: "Design & Architect",
    icon: DraftingCompass,
    caption: "UX · Architecture · Prototype",
    links: [{ label: "Strategy roadmap", href: `${serviceLinks.strategy.href}#strategy-roadmap` }, { label: "Hardware & systems", href: serviceLinks.hardware.href }],
  },
  {
    title: "Build & Integrate",
    icon: Blocks,
    caption: "Apps · Devices · Cloud · AI",
    links: [
      { label: "Web, mobile & APIs", href: serviceLinks.digital.href },
      { label: "Device software", href: serviceLinks.embedded.href },
      { label: "AI & ML", href: serviceLinks.ai.href },
    ],
  },
  {
    title: "Validate & Verify",
    icon: ShieldCheck,
    caption: "QA · Test automation · Evidence",
    links: [{ label: "Quality engineering", href: serviceLinks.quality.href }],
  },
  {
    title: "Release & Launch",
    icon: Rocket,
    caption: "CI/CD · Deployments · Rollback",
    links: [{ label: "DevOps", href: serviceLinks.delivery.href }],
  },
  {
    title: "Operate & Evolve",
    icon: CloudCog,
    caption: "Reliability · Observability · Scale",
    links: [{ label: "CloudOps", href: serviceLinks.cloud.href }],
  },
];

export default function ProductLifecycle() {
  return <EngineeringFlow steps={phases} />;
}
