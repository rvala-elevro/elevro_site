// components/PageBlocks.tsx

"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import ContentDetails from "./ContentDetails";
import { fadeUp, staggerParent, smoothEase } from "@/lib/animation-variants";

export function PageHero({
  eyebrow,
  title,
  text,
  stats,
  summary,
}: {
  eyebrow: string;
  title: string;
  text: string;
  stats?: string[][];
  summary?: string;
}) {
  return (
    <motion.section
      className="hero-soft-bg clean-page-hero relative overflow-hidden px-4 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36"
      initial={false}
      animate="visible"
      variants={staggerParent}
    >
                  
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.p
          variants={fadeUp}
          transition={{ duration: 1.1, ease: smoothEase }}
          className="mb-5 text-sm font-medium uppercase tracking-[0.28em] text-secondary"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 1.1, ease: smoothEase }}
          className="max-w-5xl text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.12] tracking-[-0.04em] text-primary"
        >
          {title}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 1.1, ease: smoothEase }}
          className="mt-5 max-w-3xl text-base font-normal leading-relaxed text-body md:text-lg"
        >
          {summary ?? text}
        </motion.p>
        {summary && summary !== text && <div className="max-w-3xl"><ContentDetails label="Full overview"><p>{text}</p></ContentDetails></div>}

        {stats ? (
          <motion.div
            variants={staggerParent}
            className="mt-10 grid gap-4 md:grid-cols-4"
          >
            {stats.map(([value, label]) => (
              <motion.div
                key={label}
                variants={fadeUp}
                transition={{ duration: 0.75, ease: smoothEase }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="surface-panel rounded-3xl border border-primary/10 p-5 shadow-soft"
              >
                <p className="text-3xl font-medium text-primary">{value}</p>
                <p className="mt-2 text-sm font-normal leading-6 text-body">
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        ) : null}
      </div>
    </motion.section>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: smoothEase }}
      className="max-w-3xl clean-section-title"
    >
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-secondary">
        {eyebrow}
      </p>

      <h2 className="text-xl font-semibold tracking-[-0.025em] text-primary sm:text-2xl md:text-3xl">
        {title}
      </h2>

      {text ? (
        <ContentDetails label="Overview"><p>{text}</p></ContentDetails>
      ) : null}
    </motion.div>
  );
}

export function FeatureGrid({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <motion.div
      variants={staggerParent}
      initial={false}
      whileInView="visible"
      viewport={{ once: true }}
      className="grid gap-5 md:grid-cols-2"
    >
      {items.map((item) => (
        <motion.div
          key={item.title}
          variants={fadeUp}
          // transition={{ duration: 0.8, ease: smoothEase }}
          whileHover={{ y: -3 }}
          className="clean-card group relative min-w-0 rounded-2xl border border-primary/10 bg-white p-5 sm:p-6"
        >
          

          <div className="relative z-10">
            <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-secondary/[0.14]">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </span>

            <h3 className="text-xl font-semibold tracking-[-0.02em] text-primary">
              {item.title}
            </h3>

            <p className="mt-2 text-sm font-normal leading-relaxed text-body">
              {item.text}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function PageCTA() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="brand-panel mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-7">
        <h2 className="text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl">
          What are you building next?
        </h2>
        <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-primary">
          Contact Us <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
