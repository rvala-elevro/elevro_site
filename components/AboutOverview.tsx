"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Blocks, CloudCog, Compass, Cpu, ShieldCheck } from "lucide-react";
import { SectionLink } from "./SectionNavigation";
import { PageCTA } from "./PageBlocks";
import { fadeUp, staggerParent } from "@/lib/animation-variants";

const teams = [
  { title: "Product architects", icon: Compass },
  { title: "Software, embedded & AI engineers", icon: Cpu },
  { title: "Quality & automation engineers", icon: ShieldCheck },
  { title: "DevOps & CloudOps engineers", icon: CloudCog },
];

type AboutOverviewProps = {
  leadership: ReactNode;
  story: ReactNode;
  lifecycle: ReactNode;
  offerings: ReactNode;
};

export default function AboutOverviewContent({ leadership, story, lifecycle, offerings }: AboutOverviewProps) {
  return (
    <main className="min-h-screen overflow-hidden text-body">
      <AboutHero />
      {leadership}
      {story}

      <section className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="about-delivery-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="about-delivery-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">How we deliver</h2>
          <p className="mb-6 max-w-3xl text-base leading-relaxed">
            Our project managers and engineers agree on milestones and acceptance criteria with you.
            When a risk emerges, we explain the options early. Before release, you see what passed,
            which issues remain and how they could affect your customers.
          </p>
          {lifecycle}
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="about-services-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="about-services-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Engineering services</h2>
          {offerings}
        </div>
      </section>

      <section className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="about-team-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="about-team-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Our engineering team</h2>
          <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {teams.map(({ title, icon: Icon }) => (
              <li key={title} className="flex min-w-0 items-center gap-3 rounded-xl border border-primary/10 bg-white p-4">
                <Icon size={23} strokeWidth={1.7} className="shrink-0 text-secondary" aria-hidden="true" />
                <h3 className="text-sm font-semibold leading-snug text-primary">{title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}

function AboutHero() {
  const profileLink = "whitespace-nowrap font-semibold text-secondary underline underline-offset-4";
  const staticHero = "motion-reduce:transform-none! motion-reduce:opacity-100! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:transform-none!";

  return (
    <section className="hero-soft-bg relative overflow-hidden px-4 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          variants={staggerParent}
          initial={false}
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 text-sm font-medium uppercase tracking-[0.28em] text-secondary"
          >
            About Elevro
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="max-w-5xl text-[clamp(2.1rem,5vw,3.75rem)] font-medium leading-tight tracking-[-0.04em] text-primary"
          >
            Architect-led product engineering
          </motion.h1>

          <p className="mt-4 text-pretty text-base leading-relaxed text-body">
            Founder &amp; CEO&nbsp;<a href="#founder" className={profileLink}>Rahul Vala</a>
            {" "}and COO&nbsp;<a href="#coo" className={profileLink}>Santosh Vaswani</a>
            {" "}lead Elevro’s AI-powered product engineering teams from concept through launch and ongoing operations.
          </p>

          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-3.5 text-sm font-semibold text-on-brand shadow-soft transition hover:bg-primary motion-safe:hover:-translate-y-0.5 sm:px-6"
            >
              Talk to Elevro <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <SectionLink
              href="/services"
              sectionId="core-services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.05] px-4 py-3.5 text-sm font-semibold text-primary transition hover:bg-primary/[0.1] sm:px-6"
            >
              Explore Services
            </SectionLink>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1.1,
            delay: 0.35,
            type: "spring",
            stiffness: 90,
            damping: 14,
          }}
          className={`surface-panel rounded-4xl border border-primary/10 p-3 shadow-soft sm:p-6 md:p-8 ${staticHero}`}
        >
          <div className="grid gap-2 min-[360px]:grid-cols-2 sm:gap-3">
            {[
              { title: "Discover & design", icon: Compass, text: "Product scope · UX · Architecture" },
              { title: "Build & integrate", icon: Blocks, text: "Devices · Apps · Cloud · AI" },
              { title: "Validate & release", icon: ShieldCheck, text: "Quality engineering · DevOps" },
              { title: "Operate & evolve", icon: CloudCog, text: "CloudOps · Reliability · Scale" },
            ].map(({ title, icon: Icon, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + index * 0.1 }}
                className={`rounded-xl border border-primary/10 bg-white p-3 sm:p-4 ${staticHero}`}
              >
                <Icon size={24} strokeWidth={1.7} className="mb-2 text-secondary" aria-hidden="true" />
                <p className="text-base font-semibold leading-snug text-primary">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-body">{text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
