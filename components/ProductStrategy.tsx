import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowUpDown, Braces,
  Cloud, Cpu, Layers, MapPin, MonitorSmartphone, ShieldCheck, Users,
} from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { industries } from "@/lib/elevro-data";
import { founderProfile } from "@/lib/founder-profile";
import { challenges, deliverables, strategyFaqs, strategyServices, technologyCriteria } from "@/lib/product-strategy";
import { getResourceDetail } from "@/lib/resource-details";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import ContactForm from "./ContactForm";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";
import {
  ConnectedServiceHero, ServiceFaq, container, heading, locations, section, split, subheading, textLink,
} from "./ServiceSections";

const detail = serviceDetails[serviceLinks.strategy.slug];
const roadmap = serviceRoadmaps[serviceLinks.strategy.slug];
const label = "text-xs font-semibold text-secondary";
const threeColumns = "mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3";
const quickLinks = [
  ["strategy-deliverables", "Deliverables"],
  ["related-case-studies", "Case studies"],
  ["strategy-faq", "FAQs"],
];
const thermostatExample = [
  ["User need", "Set the room temperature from a phone."],
  ["MVP scope", "Change the target and see the device confirm it."],
  ["Feasibility test", "Disconnect Wi-Fi and check local control."],
];

function StrategyScope() {
  return (
    <>
      <section className={section}>
        <div className={`${container} ${split} items-center`}>
          <div>
            <h2 className={heading}>What Is Product Strategy and Architecture Consulting for IoT?</h2>
            <p className="mt-4">{detail.hero}</p>
            <p className="mt-3">
              Start before you commit to a board, protocol or cloud platform. A proof of concept tests the decision
              most likely to change your build plan.
            </p>
            <p className="mt-4 text-xs text-muted">
              By <a href={founderProfile.linkedin} rel="author" className="font-semibold text-secondary hover:underline">{founderProfile.name}</a>, {founderProfile.role}
            </p>
            <nav aria-label="On this page" className="mt-2 flex flex-wrap gap-x-4 [@media(scripting:none)]:hidden">
              {quickLinks.map(([id, title]) => (
                <SectionLink key={id} sectionId={id} className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-secondary hover:underline">
                  {title} <ArrowDown size={14} aria-hidden="true" />
                </SectionLink>
              ))}
            </nav>
          </div>
          <figure className="brand-panel rounded-2xl p-5 sm:p-6">
            <figcaption className="mb-4 font-semibold text-primary">Example · A connected thermostat</figcaption>
            <ol role="list" className="flex flex-col items-center gap-2 sm:flex-row sm:items-stretch">
              {thermostatExample.map(([title, text], index) => (
                <li key={title} className="flex w-full flex-col items-center gap-2 sm:flex-row">
                  {index > 0 && <ArrowDown size={18} className="shrink-0 text-secondary sm:-rotate-90" aria-hidden="true" />}
                  <div className="h-full w-full rounded-xl bg-white p-3.5">
                    <p className={label}>{title}</p>
                    <p className="mt-1.5 leading-snug">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>
      <section className={`${section} bg-surface`}>
        <div className={container}>
          <h2 className={heading}>Where Connected Product Projects Go Wrong</h2>
          <ul role="list" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map(([problem, solution]) => (
              <li key={problem} className="rounded-xl bg-white p-5">
                <h3 className={subheading}>{problem}</h3>
                <p className="mt-2">{solution}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Our Product Strategy and Architecture Services</h2>
          <div className={threeColumns}>
            {strategyServices.map(({ icon: Icon, title, text, href, link }) => (
              <div key={title} className="flex flex-col items-start border-t border-primary/15 pt-5">
                <Icon size={25} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
                <h3 className={subheading}>{title}</h3>
                <p className="mb-1 mt-1.5">{text}</p>
                <Link href={href} prefetch={false} className={`${textLink} mt-auto text-xs`}>
                  {link} <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function StrategyTable({ id, title, headers, rows, note }: {
  id: string;
  title: string;
  headers: [string, string, string];
  rows: readonly (readonly [string, string, string])[];
  note?: string;
}) {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={`${heading} scroll-mt-28`} tabIndex={-1} id={id}>{title}</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-primary/15">
          <table aria-labelledby={id} className="w-full table-fixed text-left max-md:block">
            <thead className="bg-surface text-primary max-md:sr-only">
              <tr>
                {headers.map(header => (
                  <th key={header} scope="col" className="px-5 py-3 font-semibold first:w-1/4">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {rows.map(([name, ...cells]) => (
                <tr key={name} className="border-primary/10 align-top max-md:block max-md:p-4 max-md:even:bg-surface md:border-t">
                  <th scope="row" className="font-semibold text-primary max-md:block md:px-5 md:py-3">{name}</th>
                  {cells.map((cell, i) => (
                    <td key={headers[i + 1]} className="max-md:mt-2 max-md:block md:px-5 md:py-3">
                      <span aria-hidden="true" className={`${label} mr-2 md:hidden`}>{headers[i + 1]}</span>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="mt-4 max-w-4xl text-muted">{note}</p>}
      </div>
    </section>
  );
}

const layers = [
  { icon: MonitorSmartphone, title: "Mobile & web app", text: "Show the requested temperature as pending until the thermostat confirms it." },
  { icon: Braces, title: "Service API", text: "Check access, validate the target and return a command ID the app can track." },
  { icon: Cloud, title: "Cloud messaging", text: "Send the command over MQTT and match the device reply to the original request." },
  { icon: Cpu, title: "Device firmware", text: "Apply the setting, report the active target and continue local control if Wi-Fi drops." },
];

function Architecture() {
  return (
    <section className={`${section} bg-surface`}>
      <div className={`${container} ${split} items-center`}>
        <div>
          <h2 className={heading}>Connected Product Architecture — Device, App, API and Cloud</h2>
          <p className="mt-4">When a cloud API accepts a thermostat command, the app still needs confirmation from the device. We design the device-to-cloud architecture so the user can tell whether the change took effect.</p>
          <h3 className="mt-5 font-semibold text-primary">Connectivity</h3>
          <p className="mt-1">A product might use BLE for setup and Matter over Wi-Fi or Thread for local control. For a remote sensor sending small, infrequent readings, we also evaluate LoRaWAN coverage and gateway access.</p>
          <h3 className="mt-5 font-semibold text-primary">Security and updates</h3>
          <p className="mt-1">We define device identity, permissions and over-the-air (OTA) update policies. For firmware updates (FOTA), we plan signature checks, staged rollout, version reporting and recovery.</p>
        </div>
        <figure>
          <figcaption className="mb-4 font-semibold text-primary">Example · Changing a thermostat setting remotely</figcaption>
          <ol role="list">
            {layers.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                {index > 0 && <ArrowUpDown size={19} className="my-1 ml-6 text-secondary" aria-hidden="true" />}
                <div className="flex items-center gap-4 rounded-xl bg-white px-5 py-3.5">
                  <Icon size={26} strokeWidth={1.6} className="shrink-0 text-secondary" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-primary">{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}

const trials = [
  {
    question: "Will a delayed command undo a newer setting?",
    test: "Change a thermostat locally while it is offline. Reconnect it with an older command still queued.",
    result: "Use the event order to set expiry and conflict rules.",
  },
  {
    question: "Can a tap survive a coverage gap?",
    test: "Read an NFC tag on a stock bin, interrupt the LoRaWAN uplink and replay the queued scan when coverage returns.",
    result: "Compare the scan log with stored events to detect loss or duplicates.",
  },
];

function ProofOfConcept() {
  return (
    <section className={`${section} bg-surface`}>
      <div className={`${container} grid gap-5 lg:grid-cols-3`}>
        <div className="lg:pr-6">
          <h2 className={heading}>Prove the Riskiest Assumption First</h2>
          <p className="mt-4">An IoT proof of concept should settle one decision. We agree on the pass criteria, duration and test setup before the trial. The report records the evidence and the recommended next step.</p>
        </div>
        {trials.map(({ question, test, result }) => (
          <article key={question} className="rounded-2xl bg-white p-5 sm:p-6">
            <p className={label}>Example feasibility test</p>
            <h3 className={`${subheading} mt-2`}>{question}</h3>
            <p className="mt-3">{test}</p>
            <p className="mt-3 font-medium text-secondary">{result}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const industryNeeds: Record<string, string> = {
  "smart-home-iot-matter": "Plan setup and control across phones, hubs and smart home ecosystems.",
  "consumer-electronics": "Balance battery life and enclosure constraints with the companion app experience.",
  "cloud-saas-platforms": "Define fleet APIs, tenant boundaries and device management workflows.",
  "ecommerce-retail": "Connect device activation, account ownership, returns and replacement flows.",
};

const engagements = [
  ["Assessment & roadmap", "Bring an idea or an existing design. A feasibility study identifies open decisions, dependencies and the next build milestone."],
  ["Pilot or defined project", "Choose one workflow or engineering risk. We build a prototype or PoC and review it against agreed acceptance criteria."],
  ["Ongoing support", "Keep an architect involved as your team integrates hardware, firmware and cloud services and prepares for release."],
];

function TeamsAndPractices() {
  const teams = industries.filter(({ slug }) => industryNeeds[slug]);
  return (
    <>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Product Teams We Work With</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {teams.map(({ slug, icon: Icon, title, href }) => (
              <Link key={slug} href={href} prefetch={false} className="group rounded-2xl bg-surface p-5 hover:ring-1 hover:ring-secondary/30">
                <Icon size={24} className="mb-3 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="flex items-start justify-between gap-2 font-semibold text-primary group-hover:text-secondary">
                  {title} <ArrowUpRight className="mt-1 shrink-0" size={16} aria-hidden="true" />
                </h3>
                <p className="mt-2">{industryNeeds[slug]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Flexible Ways to Start</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {engagements.map(([title, text]) => (
              <div key={title} className="border-t-2 border-secondary/30 pt-4">
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${section} bg-surface`}>
        <div className={`${container} ${split}`}>
          <h2 className={heading}>Tools and Practices We Use</h2>
          <ul role="list" className="flex flex-wrap gap-2">
            {detail.tools.map(tool => (
              <li key={tool} className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-secondary">{tool}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const studies = caseStudyDetails.filter(({ slug }) =>
  slug === "cloud-iot-development" || slug === "matter-iot-test-automation-framework"
);

function StrategyCases() {
  return (
    <section className={section} aria-labelledby="related-case-studies">
      <div className={container}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
          <h2 className={`${heading} scroll-mt-28`} tabIndex={-1} id="related-case-studies">Product Strategy and Architecture in Practice</h2>
          <Link href={studiesPath} className={textLink}>All case studies <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          {studies.map(({ slug, heroImage, photoAlt, title, excerpt, tools }) => (
            <article key={slug} className="group relative flex flex-col">
              <Image src={heroImage} width={960} height={480} alt={photoAlt} loading="lazy"
                sizes="(min-width: 1344px) 626px, (min-width: 768px) 48vw, 100vw"
                className="aspect-[2/1] w-full rounded-2xl object-cover" />
              <h3 className={`${subheading} mt-4 flex justify-between gap-3 group-hover:text-secondary`}>
                <Link href={`${studiesPath}/${slug}`} prefetch={false}
                  className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-0 focus-visible:after:outline-2 focus-visible:after:outline-secondary">
                  {title}
                </Link>
                <ArrowUpRight size={21} className="mt-1 shrink-0" aria-hidden="true" />
              </h3>
              <p className="mb-4 mt-2">{excerpt}</p>
              <p className={`${label} mt-auto`}>{tools.slice(0, 3).join(" · ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const strengths = [
  { icon: Layers, title: "One team across the product", text: "The architects who define the interfaces work with firmware, app and cloud engineers to prove them on real hardware." },
  { icon: ShieldCheck, title: "Quality and release planning from day one", text: "Every critical journey has acceptance criteria. We use them to plan automated tests, release checks and recovery scenarios." },
  { icon: Users, title: "Shared decisions across time zones", text: "Our US and India teams record decisions, owners and open risks so the next engineering review can focus on what changed." },
];

const insights = [
  "protocol-automation-for-connected-devices",
  "ci-cd-pipeline-best-practices",
  "why-release-engineering-matters",
].flatMap(slug => {
  const post = getResourceDetail("blogs", slug);
  return post ? [post] : [];
});

function WhyElevro() {
  return (
    <section className={`${section} bg-surface`}>
      <div className={container}>
        <h2 className={heading}>Why Elevro for Connected Product Strategy</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {strengths.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-white p-5">
              <Icon size={23} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={heading}>Insights for Connected Product Teams</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {insights.map(({ slug, title, category, author }) => (
            <article key={slug} className="border-t border-primary/15 pt-4">
              <p className={label}>{category}</p>
              <h3 className={`${subheading} mt-2`}>
                <Link href={`/resources/blogs/${slug}`} prefetch={false} className="hover:text-secondary">
                  {title} <ArrowUpRight className="inline text-secondary" size={17} aria-hidden="true" />
                </Link>
              </h3>
              {author && <a className={`${textLink} text-xs`} href={author.url}>By {author.name}</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StrategyContact() {
  return (
    <section className={section} aria-labelledby="strategy-contact">
      <div className={`${container} grid items-center gap-6 rounded-2xl bg-primary p-4 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10`}>
        <div className="px-1 py-3 text-on-brand">
          <h2 id="strategy-contact" className="text-3xl font-semibold tracking-tight sm:text-4xl">What Are You Building Next?</h2>
          <p className="mt-4 max-w-lg text-soft">Tell us what your users need and what you’ve tried. We’ll review the constraints with you and suggest a starting point, such as a feasibility study, prototype or architecture review.</p>
          <p className="mt-5 flex items-center gap-2 text-xs"><MapPin size={16} aria-hidden="true" /> {locations}</p>
          <Link href="/contact-us" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline focus-visible:outline-white">
            Contact us <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="min-w-0 [@media(scripting:none)]:hidden">
          <ContactForm presetSubject="Product strategy and architecture enquiry" />
        </div>
      </div>
    </section>
  );
}

export default function ProductStrategy() {
  return (
    <>
      <ConnectedServiceHero
        title="Product Strategy & Architecture"
        description={detail.short}
        contactLabel="Discuss your product"
        processLabel="Explore the roadmap"
        roadmapId={roadmap.id}
        image="/services/connected-product-strategy.svg"
        alt="A connected thermostat shares its settings with a mobile app and web dashboard through a cloud API."
      />
      <StrategyScope />
      <ServiceRoadmap roadmap={roadmap} />
      <StrategyTable id="strategy-deliverables" title="What You Receive"
        headers={["Deliverable", "Format", "Used by"]} rows={deliverables} />
      <Architecture />
      <StrategyTable id="technology-selection" title="How We Compare Technology Choices"
        headers={["Decision factor", "Local control", "Cloud control"]} rows={technologyCriteria}
        note="For the thermostat, we’d keep temperature regulation on the device and use the cloud for remote access. An architecture decision record (ADR) captures the alternatives, supporting evidence and when to revisit the choice." />
      <ProofOfConcept />
      <TeamsAndPractices />
      <StrategyCases />
      <WhyElevro />
      <ServiceFaq id="strategy-faq" title="FAQs About IoT Product Strategy and Architecture" items={strategyFaqs} />
      <Insights />
      <StrategyContact />
    </>
  );
}
