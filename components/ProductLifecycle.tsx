import EngineeringFlow from "@/components/EngineeringFlow";
import { lifecyclePhases } from "@/lib/product-lifecycle";

const steps = lifecyclePhases.map(({ label, icon, caption, links }) => ({ title: label, icon, caption, links }));

export default function ProductLifecycle({ showNumbers }: { showNumbers?: boolean }) {
  return <EngineeringFlow steps={steps} showNumbers={showNumbers} />;
}
