// components/AboutOverviewContent.tsx

"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  CloudCog,
  Cpu,
  HeartHandshake,
  Rocket,
  Sparkles,
  Target,
  TestTubeDiagonal,
  Users,
} from "lucide-react";
import Card from "./Card";
import { fadeUp, staggerParent } from "@/lib/animation-variants";
import PageCard from "./PageCard";
import ContentDetails from "./ContentDetails";
import DescriptionIndex from "./DescriptionIndex";
import { founderProfile } from "@/lib/founder-profile";

const services = [
  {
    title: "Intelligent Quality Engineering",
    icon: TestTubeDiagonal,
    text: "AI-assisted testing, automation frameworks, QAOps, observability, release dashboards, test strategy, and full product validation.",
  },
  {
    title: "Product Enablement",
    icon: Rocket,
    text: "CI/CD integration, release engineering, product lifecycle automation, workflow optimization, and engineering productivity improvement.",
  },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    text: "AI systems that classify, predict, recommend, automate decisions, and improve product intelligence with measurable business value.",
  },
  {
    title: "Cloud Engineering and CloudOps",
    icon: CloudCog,
    text: "Secure cloud foundations, DevOps pipelines, infrastructure automation, monitoring, platform reliability, and cost-aware operations.",
  },
  {
    title: "Digital Engineering",
    icon: Cpu,
    text: "Resilient web, mobile, backend, API, data, and cloud-native platforms built to scale across users, teams, and markets.",
  },
];

const outcomes = [
  "Faster release cycles",
  "Higher test coverage",
  "Reduced manual regression effort",
  "Better defect detection",
  "Scalable automation architecture",
  "Reliable cloud and DevOps operations",
  "Clear release visibility",
  "Long-term engineering confidence",
];
const important = [
  {
    title: "Deep Domain Expertise",
    text: "Specialized knowledge across embedded, IoT, cloud, and mobile platforms",
  },
  {
    title: "Agile and Scalable Teams",
    text: "Flexible engagement models for rapid scaling  and adaptability",
  },
  {
    title: "Technology-First Approach",
    text: "Leveraging cutting-edge tools and frameworks for otpimal results",
  },
  {
    title: "End to End Ownership",
    text: "Comprehensive solutions from initial strategy to flawless deployment.",
  },
  {
    title: "Proven Track Record",
    text: "Delivering success for global clients on complex, mission, critical projects.",
  },
  {
    title: "Customer-Centric Delivery",
    text: "Collabrative partnerships built on transparency and shared goals.",
  },
];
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

export default function AboutOverviewContent() {
  return (
    <main className="min-h-screen overflow-hidden text-body">
      <AboutHero />
      <FounderSection />
      <StorySection />
      <WhyStartedSection />
      <WhatWeDoSection />
      <WhyChoose />
      <ApproachSection />
      <ValuesSection />
      <WhoWeAreSection />
      <PromiseSection />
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
            className="max-w-5xl text-[2.7rem] font-medium leading-tight tracking-[-0.04em] text-primary md:text-6xl "
          >
            Engineering confidence for products that cannot afford uncertainty.
          </motion.h1>

          <p className="mt-4 text-base leading-relaxed text-body">Product engineering. Quality by design.</p><ContentDetails label="Our story"><p>
            Elevro was built on the belief that great products need complete engineering ownership from concept and architecture through development, integration, validation and production, with AI and quality built in from the start.
          </p></ContentDetails>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-on-brand shadow-soft transition hover:-translate-y-0.5 hover:bg-primary"
            >
              Talk to Elevro <ArrowRight className="h-4 w-4" />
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
              ["AI-led", "Product engineering and quality systems"],
              ["Automation-first", "Scalable validation from day one"],
              ["Cloud-ready", "DevOps, CloudOps and release confidence"],
              ["Product-focused", "Built for teams that need reliability"],
            ].map(([title, text], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + index * 0.1 }}
                className="rounded-xl border border-primary/10 bg-white p-4"
              >
                <p className="text-xl font-medium text-primary">{title}</p>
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

function StorySection() {
  return (
    <section className="soft-section px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <ScrollTitle
          eyebrow="Company Story"
          title="We help teams move fast without losing reliability."
        />

        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6 text-base leading-8 text-body md:text-lg"
        >
          <div className="clean-overview-grid">
            <div><Users className="h-6 w-6 text-secondary" aria-hidden="true" /><p className="mt-3 text-sm font-semibold text-primary">Cross-functional teams</p></div>
            <div><Cpu className="h-6 w-6 text-secondary" aria-hidden="true" /><p className="mt-3 text-sm font-semibold text-primary">Complex product ecosystems</p></div>
            <div><Rocket className="h-6 w-6 text-secondary" aria-hidden="true" /><p className="mt-3 text-sm font-semibold text-primary">Release confidence</p></div>
          </div>
          <ContentDetails label="Read our full company story"><p>
            We are an AI-powered product engineering company taking end-to-end ownership of conceptualization, architecture, development, validation, release and scaling across embedded, IoT, mobile, web and cloud products.
          </p>
            <p>
            Our work brings together product architects, embedded and software engineers, quality architects, DevOps engineers, cloud specialists, automation experts and AI engineers to deliver complete products without compromising reliability.
          </p>
            <p>
            Elevro’s foundation comes from years of hands-on experience in
            complex product environments: embedded systems, IoT platforms,
            mobile applications, cloud systems, enterprise web products,
            firmware validation, CI/CD pipelines, hardware-in-the-loop
            automation, and end-to-end product quality.
          </p>
            <p>
            We have seen how product teams struggle when quality is treated as a
            phase, automation is added too late, or releases depend on manual
            confidence. Elevro exists to change that.
          </p>
          </ContentDetails>
        </motion.div>
      </div>
    </section>
  );
}

function WhyStartedSection() {
  return (
    <section className="soft-section-alt relative overflow-hidden px-4 py-12 md:px-8 md:py-16">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="surface-panel clean-card rounded-2xl border border-primary/10 p-6 md:p-8"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-secondary"
          >
            Why We Started Elevro
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-2xl font-semibold tracking-[-0.035em] text-primary md:text-4xl"
          >
            Elevro is personal.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-body"
          >
            It comes from the experience of working deep inside real engineering
            programs where every release mattered, every defect had a cost, and
            every delay affected customers, teams, and business outcomes.
          </motion.p>

          <ContentDetails label="Why this matters to product teams">
            <p>
            After years of designing automation frameworks, building CI/CD
            pipelines, validating IoT and embedded products, supporting
            pre-sales PoCs, leading engineering teams, and working directly with
            customers on go/no-go decisions, one thing became clear: companies
            do not just need more testers or more tools.
          </p>
            <p>
            They need a partner who understands product risk, engineering
            pressure, delivery timelines, and the responsibility of shipping
            with confidence.
          </p>
          </ContentDetails>
        </motion.div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center clean-card rounded-2xl border border-primary/10 bg-white p-6 md:p-8"
        >
          <Sparkles className="h-10 w-10 text-secondary" />

          <h3 className="mt-8 text-3xl font-medium text-primary">
            We do not just provide services. We engineer complete products.
          </h3>

          <div className="mt-8 space-y-4">
            {[
              "We design solutions around the product, not just individual tasks.",
              "We build in quality, intelligence and automation from the start.",
              "We take ownership of integration, production readiness and delivery.",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-2xl bg-primary/[0.05] p-4 text-body"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhatWeDoSection() {
  return (
    <section className="soft-section px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <ScrollTitle
          eyebrow="What We Do"
          title="Five connected areas for modern product teams."
          text="Elevro helps product and technology teams build, validate, automate, release, and scale with confidence."
        />

        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="clean-card rounded-xl border border-primary/10 bg-white p-4"
              >
                

                <div className="relative">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-secondary/[0.14] text-primary">
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="text-lg font-medium leading-tight text-primary">
                    {service.title}
                  </h3>


                </div>
              </motion.div>
            );
          })}
        </motion.div>
      <DescriptionIndex items={services} label="Our service expertise" />
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section className="soft-section-alt px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <ScrollTitle
          eyebrow="Our Approach"
          title="Engineer the complete product lifecycle with quality built in."
          text="We start with product vision, architecture, business workflows and engineering constraints. We design and develop integrated products, supported by automation frameworks, CI/CD, AI-assisted validation and release readiness."
        />

        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {outcomes.map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              className="rounded-3xl border border-primary/10 bg-primary/[0.05] p-5 shadow-soft"
            >
              <CheckCircle2 className="mb-5 h-6 w-6 text-secondary" />
              <p className="font-medium text-primary">{item}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
function WhyChoose() {
  return (
    <section className="soft-section-alt px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 grid-cols-1">
        <ScrollTitle
          eyebrow=""
          title="Why Choose Elevro?"
          text="Your trusted partner for end-to-end product engineering."
        />

        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {important.map((item, index) => (
            <Card isNotHover index={index} key={index}>
              <Target className="mb-3 h-6 w-6 text-secondary" />

              <h3 className="text-lg font-semibold text-primary">
                {item.title}
              </h3>

              
            </Card>
          ))}
        </motion.div>
      <DescriptionIndex items={important} label="Why Elevro" />
      </div>
    </section>
  );
}
function ValuesSection() {
  return (
    <section className="soft-section px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <ScrollTitle
          eyebrow="Our Values"
          title="The principles behind how we work."
        />

        <motion.div
          variants={staggerParent}
          initial={false}
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {values.map((value, index) => {
            return index === 0 ? (
              <motion.div
                key={value.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className={`rounded-4xl border border-primary/10 p-7 shadow-soft ${
                  index === 0
                    ? "bg-secondary/[0.14] md:col-span-2 xl:col-span-2"
                    : "bg-primary/[0.05]"
                }`}
              >
                <HeartHandshake className="mb-3 h-6 w-6 text-secondary" />

                <h3 className="text-lg font-semibold text-primary">
                  {value.title}
                </h3>

                
              </motion.div>
            ) : (
              <Card index={index} key={index}>
                <HeartHandshake className="mb-3 h-6 w-6 text-secondary" />

                <h3 className="text-lg font-semibold text-primary">
                  {value.title}
                </h3>

                
              </Card>
            );
          })}
        </motion.div>
      <DescriptionIndex items={values} label="Our principles in detail" />
      </div>
    </section>
  );
}

function WhoWeAreSection() {
  return (
    <section className="soft-section-alt px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="surface-panel clean-card rounded-2xl border border-primary/10 p-6 md:p-8"
        >
          <Users className="h-10 w-10 text-secondary" />

          <h2 className="mt-8 text-2xl font-semibold tracking-[-0.035em] text-primary md:text-4xl">
            We are engineers first.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-body">
            Our team understands product architecture, embedded and IoT systems, firmware, web and mobile applications, cloud platforms, APIs, AI, automation frameworks, product validation, CI/CD, performance, observability and release operations.
          </p>

          <p className="mt-4 text-base leading-relaxed text-body">
            But more importantly, we understand the pressure behind delivery.
          </p>
        </motion.div>

        <PageCard
          page="about"
          cards={[
            {
              title: "Quality Architects",
              text: "Design scalable validation systems and release confidence frameworks.",
            },
            {
              title: "DevOps and Cloud Engineers",
              text: "Build reliable pipelines, cloud foundations, and operational visibility.",
            },
            {
              title: "Product Enablers",
              text: "Modernize how teams build, release, automate, and scale products.",
            },
          ]}
        />
      </div>
    </section>
  );
}

function PromiseSection() {
  return (
    <section className="soft-section px-4 py-12 md:px-8 md:py-16">
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl brand-panel p-6 md:p-9"
      >
        <div className="relative z-10  max-w-4xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Our Promise
          </p>

          <h2 className="text-2xl font-semibold tracking-[-0.035em] leading-tight text-primary md:text-4xl">
            We help you build reliable products faster.
          </h2>

          <p className="mt-6 text-base leading-8 text-primary md:text-lg">
            Not by adding noise. Not by adding unnecessary process. But by
            creating intelligent systems that validate, automate, monitor, and
            improve your product delivery lifecycle.
          </p>

          <p className="mt-6 text-xl font-medium text-primary">
            Elevro exists for teams that want more than delivery. We help teams
            deliver with confidence.
          </p>

          <motion.div variants={fadeUp} className="inline-block">
            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <motion.div
                className="mt-8 inline-block"
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <motion.a
                  href="/contact-us"
                  className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-primary via-secondary to-primary px-8 py-4.5 font-medium text-on-brand shadow-xl backdrop-blur-sm"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0px 20px 40px rgba(255, 255, 255, 0.25)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  {/* Shimmer linear highlights sliding across the background */}
                  <motion.span
                    className="absolute inset-0 hidden w-[200%] -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ["0%", "100%"] }}
                    transition={{
                      repeat: Infinity,
                      ease: "linear",
                      duration: 2.5,
                    }}
                  />

                  <span className="relative z-10 flex items-center gap-2">
                    Contact Us
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="h-4 w-4 stroke-[3px]" />
                    </motion.span>
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function ScrollTitle({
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
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-3xl"
    >
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-secondary">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-primary md:text-5xl">
        {title}
      </h2>

      {text ? (
        <ContentDetails label="Overview"><p>{text}</p></ContentDetails>
      ) : null}
    </motion.div>
  );
}
