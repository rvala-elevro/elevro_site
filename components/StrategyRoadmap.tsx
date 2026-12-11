import { Fragment, type CSSProperties } from "react";
import { CheckCircle2 } from "lucide-react";
import { strategyStages } from "@/lib/strategy-roadmap";
import StrategyArtwork from "./StrategyArtwork";
import styles from "./StrategyRoadmap.module.css";

export default function StrategyRoadmap() {
  return (
    <section id="strategy-roadmap" aria-labelledby="capabilities-heading" className="scroll-mt-28 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <h2 id="capabilities-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">From product idea to build plan</h2>
        <p className="mt-2 text-base text-muted">Select a stage to explore its technical scope, tools and outcome.</p>
        <fieldset className={styles.roadmap}>
          <legend className="sr-only">Strategy roadmap stages</legend>
          {strategyStages.map(({ id, label, title, icon: Icon, scope, outcome, tools }, index) => (
            <Fragment key={id}>
              <input className={`sr-only ${styles.choice}`} type="radio" name="strategy-stage" id={`choose-${id}`} aria-controls={`stage-${id}`} defaultChecked={index === 0} />
              <label className={styles.stop} htmlFor={`choose-${id}`} style={{ "--row": index + 1 } as CSSProperties}>
                <span className={styles.station} aria-hidden="true">{index + 1}</span>
                <span>{label}</span>
              </label>
              <section id={`stage-${id}`} aria-labelledby={`title-${id}`} className={styles.panel}>
                <div className={`${styles.art} ${styles[id]}`}>
                  <StrategyArtwork stage={id} />
                </div>
                <div className={styles.detail}>
                  <h3 id={`title-${id}`} className="text-xl font-semibold leading-tight tracking-tight text-primary sm:text-2xl">{title}</h3>
                  <dl className="mt-4 space-y-4">
                    <div>
                      <dt className="flex items-center gap-2 font-semibold text-primary"><Icon size={17} className="text-secondary" aria-hidden="true" />Technical scope</dt>
                      <dd className="mt-1"><ul className="list-disc space-y-1 pl-5 text-base leading-snug text-body marker:text-secondary/60">{scope.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-primary">Tools &amp; practices</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted">{tools.join(" · ")}</dd>
                    </div>
                  </dl>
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
