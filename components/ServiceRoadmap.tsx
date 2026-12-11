import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { EngineeringRoadmap } from "@/lib/roadmap-types";
import RoadmapArtwork from "./RoadmapArtwork";
import styles from "./ServiceRoadmap.module.css";

const colors = [styles.rose, styles.violet, styles.green, styles.blue];

export default function ServiceRoadmap({ roadmap, headingId = "capabilities-heading", legacyAnchor }: {
  roadmap: EngineeringRoadmap;
  headingId?: string;
  legacyAnchor?: string;
}) {
  const { id, title, stages } = roadmap;
  const gridStyle = { "--panel-row": Math.ceil(stages.length / 2) + 1, "--stage-count": stages.length } as CSSProperties;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-28 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div id={legacyAnchor} className="mx-auto max-w-7xl scroll-mt-28">
        <h2 id={headingId} className="scroll-mt-28 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{title}</h2>
        <p className="mt-2 text-base text-muted">Select a stage to explore its technical scope, tools and outcome.</p>
        <fieldset className={styles.roadmap} style={gridStyle}>
          <legend className="sr-only">{title} stages</legend>
          {stages.map(({ id: stageId, label, title: stageTitle, icon: Icon, scope, tools, outcome, diagram, links }, index) => (
            <Fragment key={stageId}>
              <input className={`sr-only ${styles.choice}`} type="radio" name={`${id}-stage`} id={`choose-${stageId}`} aria-controls={`stage-${stageId}`} defaultChecked={index === 0} />
              <label className={styles.stop} htmlFor={`choose-${stageId}`} style={{ "--row": index + 1 } as CSSProperties}>
                <span className={styles.station} aria-hidden="true">{index + 1}</span>
                <span>{label}</span>
              </label>
              <section id={`stage-${stageId}`} aria-labelledby={`title-${stageId}`} className={styles.panel}>
                <div className={`${styles.art} ${colors[index % colors.length]}`}>
                  <RoadmapArtwork diagram={diagram} />
                </div>
                <div className={styles.detail}>
                  <h3 id={`title-${stageId}`} className="text-xl font-semibold leading-tight tracking-tight text-primary sm:text-2xl">{stageTitle}</h3>
                  <dl className="mt-4 space-y-4">
                    <div>
                      <dt className="flex items-center gap-2 font-semibold text-primary"><Icon size={17} className="text-secondary" aria-hidden="true" />Technical scope</dt>
                      <dd className="mt-1"><ul className="list-disc space-y-1 pl-5 text-base leading-snug text-body marker:text-secondary/60">{scope.map(item => <li key={item}>{item}</li>)}</ul></dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-primary">Tools &amp; practices</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted">{tools.join(" · ")}</dd>
                    </div>
                  </dl>
                  {links && (
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                      {links.map(({ label, href }) => (
                        <Link key={href} href={href} prefetch={false} className="inline-flex items-center gap-1 rounded-sm py-1 text-sm font-semibold text-secondary underline-offset-4 hover:underline">
                          {label} <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <p className={styles.outcome}><CheckCircle2 size={20} className="shrink-0 text-[#28604e]" aria-hidden="true" /><span><strong>Outcome</strong> {outcome}</span></p>
              </section>
            </Fragment>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
