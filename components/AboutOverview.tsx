"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Blocks, CheckCircle2, CloudCog, Compass, Cpu, ShieldCheck } from "lucide-react";
import ContentDetails from "./ContentDetails";
import { PageCTA } from "./PageBlocks";
import { fadeUp, staggerParent } from "@/lib/animation-variants";
import { founderProfile } from "@/lib/founder-profile";

const values = [
  {
    title: "Beyond Services",
    text: "We do not want to be another vendor. We want to be a product engineering partner who understands the problem, anticipates the risk, and contributes to the outcome.",
  },
  {
    title: "Customer Delight",
    text: "Delivery is complete when the customer feels confident, informed, and supported.",
  },
  {
    title: "Employee Growth",
    text: "Elevro is built on continuous learning, ownership, curiosity, technical depth, and real-world problem solving.",
  },
  {
    title: "Confident Delivery",
    text: "We value precision, discipline, and quality so every customer can release with clarity instead of uncertainty.",
  },
  {
    title: "Enriching Environment",
    text: "We want to build a workplace with purpose, respect, and personal growth.",
  },
  {
    title: "Delivery Excellence",
    text: "Excellence is a habit built through learning, feedback, improvement, and accountability.",
  },
  {
    title: "Graceful Challenges",
    text: "We see complex product problems as opportunities to grow and engineer better systems.",
  },
];

const teams = [
  { title: "Product architects", icon: Compass },
  { title: "Software, embedded & AI engineers", icon: Cpu },
  { title: "Quality & automation engineers", icon: ShieldCheck },
  { title: "DevOps & CloudOps engineers", icon: CloudCog },
];

export default function AboutOverviewContent({ offerings, lifecycle }: { offerings: ReactNode; lifecycle: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden text-body">
      <AboutHero />
      <FounderSection />

      <section className="bg-surface px-4 py-8 sm:px-6 lg:px-8 lg:py-10" aria-labelledby="about-delivery-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="about-delivery-heading" className="mb-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">How we deliver</h2>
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
          <ContentDetails label="Company story and values">
            <p>Elevro’s foundation comes from hands-on work across embedded systems, IoT platforms, mobile apps, enterprise web products and cloud systems.</p>
            <p>Our architects, engineers and quality specialists work together on discovery, proofs of concept, system integration, validation, CI/CD and production readiness.</p>
            <p>We bring the same approach to a specific engineering workstream or complete product delivery.</p>
            <dl className="description-index">
              {values.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
          </ContentDetails>
        </div>
      </section>

      <PageCTA />
    </main>
  );
}

function AboutHero() {
  return (
    <section className="hero-soft-bg relative overflow-hidden px-4 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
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

          <p className="mt-4 text-base leading-relaxed text-body">
            One engineering team from discovery to ongoing operations.
          </p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand shadow-soft transition hover:-translate-y-0.5 hover:bg-primary"
            >
              Talk to Elevro <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.05] px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-primary/[0.1]"
            >
              Explore Services
            </Link>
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
          className="surface-panel rounded-4xl border border-primary/10 p-6 shadow-soft md:p-8"
        >
          <div className="grid gap-3 sm:grid-cols-2">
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
                className="rounded-xl border border-primary/10 bg-white p-4"
              >
                <Icon size={24} strokeWidth={1.7} className="mb-2 text-secondary" aria-hidden="true" />
                <p className="text-base font-semibold text-primary">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-body">{text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section id="founder" aria-labelledby="founder-heading" className="scroll-mt-28 bg-white px-4 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <header className="mb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Founder & Engineering Leadership</p>
          <h2 id="founder-heading" className="text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-3xl md:text-4xl">Built on hands-on engineering experience.</h2>
        </header>
        <div className="grid min-w-0 overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-soft lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative min-w-0 overflow-hidden bg-surface p-6 sm:p-8 md:p-10">
            <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-secondary/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full border border-secondary/10" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">{founderProfile.role}</p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl">{founderProfile.name}</h3>
              <p className="mt-2 max-w-sm text-base font-medium leading-snug text-primary">{founderProfile.title}</p>
              <div className="mt-7 border-t border-primary/10 pt-6">
                <p className="text-4xl font-semibold leading-none tracking-tight text-secondary sm:text-5xl">{founderProfile.experience}</p>
                <p className="mt-2 text-sm text-body">Industry experience</p>
              </div>
              <a href={founderProfile.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/[0.05]">
                LinkedIn profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="min-w-0 p-6 sm:p-8 md:p-10">
            <h4 className="text-xl font-semibold leading-tight tracking-tight text-primary sm:text-2xl">From product vision to real-world delivery.</h4>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body sm:text-base">{founderProfile.bio}</p>
            <div className="mt-6 space-y-3">
              {founderProfile.strengths.map(strength => (
                <div key={strength} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <p className="text-sm font-medium text-primary">{strength}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-primary/10 pt-5">
              <Link href="/resources/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">Explore engineering experience <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact-us" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline">Discuss your product roadmap <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
