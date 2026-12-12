"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./ServiceRoadmap.module.css";

type RoadmapPlayerProps = {
  id: string;
  title: string;
  headingId: string;
  stages: { id: string; label: string; panel: ReactNode }[];
};

export default function RoadmapPlayer({ id, title, headingId, stages }: RoadmapPlayerProps) {
  const roadmap = useRef<HTMLFieldSetElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState<boolean | null>(null);

  useEffect(() => {
    if (!roadmap.current || !("IntersectionObserver" in window)) return;
    // On phones the diagram sits above the text in a much taller roadmap.
    const threshold = 0.25;
    let visible = false;
    const syncVisibility = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= threshold;
      syncVisibility();
    }, { threshold });

    observer.observe(roadmap.current);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const gridStyle = { "--panel-row": Math.ceil(stages.length / 2) + 1, "--stage-count": stages.length } as CSSProperties;
  const action = paused ? "Play" : "Pause";
  const Icon = paused ? Play : Pause;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h2 id={headingId} className="scroll-mt-28 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{title}</h2>
        <button
          type="button"
          className={styles.playback}
          data-ready={inView !== null}
          aria-label={`${action} roadmap`}
          aria-controls={`${id}-stages`}
          onClick={() => setPaused(value => !value)}
        >
          <Icon size={16} fill="currentColor" aria-hidden="true" />
          <span className="hidden sm:inline">{action}</span>
        </button>
      </div>
      <fieldset
        ref={roadmap}
        id={`${id}-stages`}
        className={styles.roadmap}
        style={gridStyle}
        onFocus={() => setPaused(true)}
      >
        <legend className="sr-only">{title} stages</legend>
        {stages.map(({ id: stageId, label, panel }, index) => (
          <Fragment key={stageId}>
            <input
              className={`sr-only ${styles.choice}`}
              type="radio"
              name={`${id}-stage`}
              id={`choose-${stageId}`}
              aria-controls={`stage-${stageId}`}
              checked={active === index}
              onChange={() => { setActive(index); setPaused(true); }}
            />
            <label className={styles.stop} htmlFor={`choose-${stageId}`} style={{ "--row": index + 1 } as CSSProperties}>
              {inView && !paused && active === index && (
                <span
                  aria-hidden="true"
                  className={styles.progress}
                  onAnimationEnd={() => setActive((index + 1) % stages.length)}
                />
              )}
              <span className={styles.station} aria-hidden="true">{index + 1}</span>
              <span>{label}</span>
            </label>
            {panel}
          </Fragment>
        ))}
      </fieldset>
    </>
  );
}
