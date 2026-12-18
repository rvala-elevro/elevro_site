import Image from "next/image";
import Link from "next/link";
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown,
  CircleCheck, CircuitBoard, Compass, Factory, Headphones, MapPin, RefreshCw,
} from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { industries } from "@/lib/elevro-data";
import { hardwareDeliverables, hardwareDetail, hardwareFaqs, hardwareTools } from "@/lib/hardware-engineering";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";

const roadmap = serviceRoadmaps[serviceLinks.hardware.slug];
const section = "px-4 py-9 sm:px-6 lg:px-8 lg:py-12";
const container = "mx-auto max-w-7xl";
const split = "grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14";
const heading = "text-2xl font-semibold tracking-tight text-primary sm:text-3xl";
const subheading = "text-lg font-semibold leading-snug tracking-tight text-primary";
const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-secondary underline-offset-4 hover:underline";
const locations = "Austin, TX · Ahmedabad, India";

function HardwareHero() {
  return (
    <section className="hero-soft-bg border-b border-primary/10 px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pb-14 lg:pt-32">
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10`}>
        <div>
          <SectionLink href="/services" sectionId="core-services" className={`${textLink} text-xs`}>
            <ArrowLeft size={16} aria-hidden="true" /> All engineering services
          </SectionLink>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.045em] text-primary">
            Hardware &amp; System Engineering Services <span className="soft-gradient-text">for Connected Products</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-body sm:text-lg">{hardwareDetail.short}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/contact-us" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-on-brand hover:bg-primary max-[360px]:px-4 max-[360px]:text-xs">
              Discuss Your Hardware Project <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Link>
            <SectionLink sectionId={roadmap.id} className={textLink}>
              Explore 4-Stage Process <ArrowDown size={17} aria-hidden="true" />
            </SectionLink>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted">
            <MapPin size={16} className="shrink-0 text-secondary" aria-hidden="true" /> {locations}
          </p>
        </div>
        <Image src="/services/connected-board.svg" alt="Illustrative PCB showing the antenna, processor, power supply and production test points."
          width={600} height={416} unoptimized loading="eager" className="mx-auto h-auto w-full max-w-md lg:max-w-none" />
      </div>
    </section>
  );
}

const challenges = [
  { icon: Compass, title: "Feasibility & Architecture", text: "Will the battery last? Measure current in a proof of concept and check it against the power budget." },
  { icon: CircuitBoard, title: "New PCB Design", text: "Moving beyond a development kit? Fit the electronics to your enclosure, cost target and assembly process." },
  { icon: Activity, title: "Board Bring-Up", text: "Does the prototype reset when the radio starts? Compare power and timing traces with firmware logs to isolate the cause." },
  { icon: RefreshCw, title: "Sustenance & Obsolescence", text: "Is a part going out of production? Compare alternatives, update the bill of materials (BOM) and test the replacement." },
];

function HardwareScope() {
  return (
    <>
      <section className={section}>
        <div className={`${container} ${split}`}>
          <h2 className={heading}>End-to-End Electronic Hardware Engineering — From Concept to Production Readiness</h2>
          <div className="space-y-3 leading-relaxed">
            <p>{hardwareDetail.hero}</p>
            <p>
              A sensor can lose radio range when the housing closes. With our <Link className="font-semibold text-secondary underline underline-offset-4 hover:text-primary" href={serviceLinks.embedded.href}>Device Software Engineering</Link> team,
              we compare signal strength and packet loss before and after assembly using the same firmware.
            </p>
          </div>
        </div>
      </section>

      <section className={`${section} bg-surface`}>
        <div className={container}>
          <h2 className={heading}>Common Hardware Bottlenecks We Help You Solve</h2>
          <ul role="list" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {challenges.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white p-5">
                <Icon className="mb-4 text-secondary" size={26} strokeWidth={1.7} aria-hidden="true" />
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2 text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Core Hardware &amp; System Engineering Capabilities</h2>
          <div className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {hardwareDetail.capabilities.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <Icon className="mt-0.5 shrink-0 text-secondary" size={24} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className={subheading}>{title}</h3>
                  <p className="mt-1.5">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const readinessChecks = [
  "Check the board outline, component heights and enclosure tolerances against the assembly process.",
  "Review BOM cost, lead times and alternate parts with procurement.",
  "Confirm fixture clearance, probe access and programming steps with the manufacturer.",
  "Plan RF, electromagnetic compatibility (EMC), electrical safety and battery pre-compliance checks for the target markets.",
];

function ProductionReadiness() {
  return (
    <>
      <section className={`${section} bg-surface`}>
        <div className={`${container} ${split}`}>
          <div>
            <h2 className={heading}>DFM &amp; Certification Readiness Planning</h2>
            <p className="mt-4">In a design for manufacturing (DFM) review, we work with your supplier to identify changes before the pilot run.</p>
            <p className="mt-3 font-medium text-secondary">Elevro helps plan pre-compliance work. External accredited laboratories perform final testing.</p>
          </div>
          <ul role="list" className="space-y-4">
            {readinessChecks.map(check => (
              <li key={check} className="flex gap-3">
                <CircleCheck className="mt-1 shrink-0 text-[#32665a]" size={19} aria-hidden="true" /> {check}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={`${container} ${split}`}>
          <div>
            <h2 className={heading}>Typical Hardware &amp; System Deliverables</h2>
            <p className="mt-4 max-w-md">Whether you need hardware prototyping services or full product development, we agree on the files, units and test evidence for each handoff.</p>
          </div>
          <ol className="list-decimal divide-y divide-primary/10 border-y border-primary/10 pl-6 marker:font-semibold marker:text-secondary">
            {hardwareDeliverables.map(({ stage, files }) => (
              <li key={stage} className="py-3 pl-2">
                <h3 className="font-semibold text-primary">{stage}</h3>
                <p className="mt-1">{files}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Lab Tools, Wireless Protocols &amp; Hardware Interfaces</h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hardwareTools.map(({ group, items }) => (
              <div key={group}>
                <dt className="font-semibold text-primary">{group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {items.map(item => <span key={item} className="rounded-lg bg-surface px-3 py-1.5 text-xs text-secondary">{item}</span>)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted">Technology references describe engineering scope only and imply no vendor partnerships or endorsements.</p>
        </div>
      </section>
    </>
  );
}

const applications: Record<string, string> = {
  "consumer-electronics": "Balance battery life, connector access and board size in compact devices.",
  "smart-home-iot-matter": "Check antenna placement and test Matter commissioning over Wi-Fi or Thread.",
  "automotive-infotainment": "Trace wake-up, CAN messages and audio routing across vehicle power states.",
  "healthcare-medtech": "Compare sensor readings with the measurements a BLE device sends to a mobile app.",
};

const products = [
  ...industries.filter(({ slug }) => applications[slug]).map(({ slug, icon, title, href }) => ({
    icon, title, href, text: applications[slug],
  })),
  {
    icon: Headphones, title: "Wearables & Audio", href: "/industries/consumer-electronics",
    text: "Check strap and enclosure fit, antenna clearance and acoustic openings in the assembled product.",
  },
  {
    icon: Factory, title: "Industrial IoT", href: "/resources/blogs/protocol-automation-for-connected-devices",
    text: "Verify how gateways handle Modbus timeouts and CAN traffic on the factory floor.",
  },
];

const engagements = [
  {
    title: "Assessment & Roadmap",
    need: "Decide whether to fund the next build.",
    work: "We review feasibility, the BOM and the power budget, then recommend a prototype plan with the main risks and trade-offs.",
  },
  {
    title: "Prototype or Bring-Up Pilot",
    need: "Get a working board or isolate a fault.",
    work: "We agree on acceptance tests, build or debug the prototype and hand over measurements and open issues.",
  },
  {
    title: "Ongoing Engineering & Sustenance",
    need: "Keep production running as parts change.",
    work: "We evaluate alternatives, update the design and repeat the affected hardware and firmware tests for each release.",
  },
];

function ProductsAndEngagements() {
  return (
    <>
      <section className={`${section} bg-surface`}>
        <div className={container}>
          <h2 className={heading}>Connected Products &amp; Industries We Engineer For</h2>
          <ul role="list" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(({ icon: Icon, title, href, text }) => (
              <li key={title}>
                <Link href={href} prefetch={false} className="group block h-full rounded-xl bg-white p-5 hover:ring-1 hover:ring-secondary/30">
                  <h3 className="flex items-center gap-3 font-semibold text-primary group-hover:text-secondary">
                    <Icon size={21} className="shrink-0 text-secondary" aria-hidden="true" />
                    {title}
                    <ArrowUpRight size={17} className="ml-auto shrink-0 text-secondary" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 text-body">{text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Flexible Hardware Engagement Models</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3 lg:gap-10">
            {engagements.map(({ title, need, work }) => (
              <div key={title} className="border-t-2 border-secondary/30 pt-4">
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2 font-medium text-secondary">{need}</p>
                <p className="mt-2">{work}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const examples: Record<string, string> = {
  "boardfarm-hardware-automation": "See how Jenkins and LSF schedule tests on real boards and help engineers distinguish a fixture fault from a firmware regression.",
  "wireless-audio-product-engineering-tool": "Follow an audio module through channel assignment, license programming, eFuse locking and a Wi-Fi playback check on the production line.",
};

function HardwareStudies() {
  const studies = caseStudyDetails.filter(({ slug }) => examples[slug]);
  return (
    <section className={section} aria-labelledby="related-case-studies">
      <div className={container}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
          <h2 className={heading} id="related-case-studies">Hardware Engineering in Action — Related Case Studies</h2>
          <Link href={studiesPath} className={textLink}>All case studies <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          {studies.map(({ slug, heroImage, photoAlt, title }) => (
            <Link key={slug} href={`${studiesPath}/${slug}`} prefetch={false} className="group block rounded-2xl">
              <Image src={heroImage} width={960} height={480} alt={photoAlt} loading="lazy"
                sizes="(min-width: 1344px) 626px, (min-width: 768px) 48vw, 100vw"
                className="aspect-[2/1] w-full rounded-2xl object-cover" />
              <h3 className={`${subheading} mt-4 flex justify-between gap-3 group-hover:text-secondary`}>
                {title} <ArrowUpRight size={21} className="mt-1 shrink-0" aria-hidden="true" />
              </h3>
              <p className="mt-2">{examples[slug]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const principles = [
  { title: "Hardware, firmware and cloud co-design", text: "We follow a sensor reading through firmware and the cloud API to check what the user sees in the app." },
  { title: "Production testing from the first schematic", text: "We decide how an operator will program, identify and test a unit while there is still room to change the layout." },
  { title: "Clear ownership at each review", text: "An engineering lead reviews measurements, unresolved risks and the next decision with your team before you commit to another build." },
];

function HardwareTeam() {
  return (
    <section className={`${section} bg-surface`}>
      <div className={container}>
        <div className={split}>
          <h2 className={heading}>Why Product Teams Choose Elevro for Hardware Engineering</h2>
          <dl className="space-y-5">
            {principles.map(({ title, text }) => (
              <div key={title}>
                <dt className="font-semibold text-primary">{title}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 border-t border-primary/10 pt-4">
          <p>Our architects and engineering leads schedule joint reviews during overlapping working hours across Austin and Ahmedabad.</p>
          <Link className={textLink} href="/about-us">Meet Elevro <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function HardwareFaq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hardwareFaqs.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <section className={section} aria-labelledby="hardware-faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={`${container} ${split}`}>
        <h2 className={heading} id="hardware-faq">Frequently Asked Questions</h2>
        <div className="divide-y divide-primary/10 border-y border-primary/10">
          {hardwareFaqs.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-semibold text-primary [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown size={18} className="shrink-0 text-secondary group-open:rotate-180 motion-safe:transition-transform" aria-hidden="true" />
              </summary>
              <p className="pb-4 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConnectedServices() {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={heading}>Explore Connected Services</h2>
        <nav aria-label="Connected services" className="mt-4 flex flex-wrap gap-x-9 gap-y-1">
          {[serviceLinks.strategy, serviceLinks.embedded, serviceLinks.quality].map(({ href, label }) => (
            <Link key={href} href={href} className={textLink}>{label} <ArrowRight size={17} className="shrink-0" aria-hidden="true" /></Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-primary p-6 text-white sm:p-9">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Ready to Build Reliable Hardware?</h2>
            <p className="mt-2 text-soft">{locations}</p>
          </div>
          <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-primary hover:bg-surface focus-visible:outline-white">
            Talk to an Engineer <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HardwareEngineering() {
  return (
    <>
      <HardwareHero />
      <HardwareScope />
      <ServiceRoadmap roadmap={roadmap} />
      <ProductionReadiness />
      <ProductsAndEngagements />
      <HardwareStudies />
      <HardwareTeam />
      <HardwareFaq />
      <ConnectedServices />
    </>
  );
}
