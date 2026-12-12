import type { CSSProperties } from "react";
import { SectionLink } from "./SectionNavigation";
import { ArrowDown, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import styles from "./EngineeringFlow.module.css";

export type EngineeringStep = {
  title: string;
  icon: LucideIcon;
  caption: string;
  links?: { label: string; href: string; sectionId?: string }[];
};

export default function EngineeringFlow({
  steps,
  showNumbers = true,
}: {
  steps: readonly EngineeringStep[];
  showNumbers?: boolean;
}) {
  return (
    <ol className={styles.flow} role="list" style={{ "--step-count": steps.length } as CSSProperties}>
      {steps.map(({ title, icon: Icon, caption, links }, index) => (
        <li key={title} className={styles.step}>
          <span className={styles.marker} aria-hidden="true">
            <Icon size={25} strokeWidth={1.65} />
            {showNumbers && <span className={styles.number}>{index + 1}</span>}
          </span>
          {index < steps.length - 1 && (
            <span className={styles.connector} aria-hidden="true">
              <ArrowDown className={styles.down} size={15} />
              <ArrowRight className={styles.right} size={15} />
            </span>
          )}
          <div className={styles.content}>
            <h3 className="text-base font-semibold leading-tight tracking-tight text-primary">{title}</h3>
            <p className="mt-1.5 text-sm leading-snug text-muted">{caption}</p>
            {links && (
              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                {links.map(({ href, sectionId, label }) => (
                  <SectionLink key={href} href={href} sectionId={sectionId} className="inline-flex items-center gap-1 rounded-sm py-1 text-sm font-semibold text-secondary underline-offset-4 hover:underline">
                    {label} <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
                  </SectionLink>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
