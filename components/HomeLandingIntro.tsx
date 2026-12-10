"use client";

import { useLayoutEffect, useRef } from "react";
import LogoPreloader from "@/components/LogoPreloader";
import styles from "./HomeLandingIntro.module.css";

// Replay on a new document load, but not when navigating back to the home
// route in the same client-side session.
let hasPlayed = false;

export default function HomeLandingIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const ownsIntro = useRef(false);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (!ownsIntro.current && hasPlayed) {
      overlay.hidden = true;
      return;
    }
    ownsIntro.current = true;
    hasPlayed = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      overlay.hidden = true;
      return;
    }

    const dismiss = () => { overlay.hidden = true; };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab" || event.key === "Escape") dismiss();
    };
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", dismiss, { passive: true });
    reduceMotion.addEventListener("change", onMotionChange);
    // CSS also dismisses the overlay if hydration or a timer is delayed.
    const fallback = window.setTimeout(dismiss, 3350);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", dismiss);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className={styles.intro}
      aria-hidden="true"
      onPointerDown={() => { if (overlayRef.current) overlayRef.current.hidden = true; }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.hidden = true;
      }}
    >
      <div className={styles.content}>
        <div className={styles.logo}><LogoPreloader /></div>
        <div className={styles.track}><div className={styles.progress} /></div>
        <p className={styles.tagline}>Complete Product Engineering</p>
      </div>
    </div>
  );
}
