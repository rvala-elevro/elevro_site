import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, AudioLines, CircuitBoard, ClipboardCheck, Cpu, Factory,
  GitBranch, Globe2, Layers3, RefreshCw, RotateCcw,
} from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import {
  firmwareChallenges, firmwareDeliverables, firmwareFaqs, firmwareTools, protocolMatrix,
} from "@/lib/device-software";
import { industries } from "@/lib/elevro-data";
import { getResourceDetail } from "@/lib/resource-details";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";
import {
  CapabilityText, ConnectedServiceHero, ServiceCaseStudies, ServiceContact, ServiceFaq,
  ServiceTable, container, heading, section, split, subheading, textLink,
} from "./ServiceSections";

const detail = serviceDetails[serviceLinks.embedded.slug];
const roadmap = serviceRoadmaps[serviceLinks.embedded.slug];
const studies = caseStudyDetails.filter(study => study.serviceSlugs.includes(serviceLinks.embedded.slug));
const shortcuts = [
  ["firmware-deliverables", "Deliverables"],
  ["firmware-protocols", "Protocols"],
  ["related-case-studies", "Case studies"],
  ["firmware-faq", "FAQs"],
];

function CurrentTrace() {
  return (
    <figure className="mt-5 max-w-md rounded-2xl border border-primary/10 bg-white p-4 sm:p-5">
      <figcaption className="font-semibold text-primary">Example · Radio current over time</figcaption>
      <div className="mt-4 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 text-xs text-muted">
        {["Expected", "With retries"].map((name, index) => (
          <div key={name} className="contents">
            <span>{name}</span>
            <svg viewBox="0 0 240 42" className="w-full" role="img"
              aria-label={index ? "Two extra bursts of current between scheduled transmissions" : "Three evenly spaced transmissions"}>
              <path d="M0 10H240M0 23H240M0 36H240" stroke="#e8dfe7" strokeDasharray="3 3" />
              <path d="M0 36H240" stroke="#c7b9ce" />
              {[18, 112, 206].map(x => (
                <path key={x} d={`M${x} 36v-27h13v27`} fill="#ecdee7" stroke="#70334f" strokeWidth="2" />
              ))}
              {index === 1 && (
                <path d="M44 36v-27h13v27M70 36v-27h13v27" fill="#ffedda" stroke="#aa5419" strokeWidth="2" />
              )}
            </svg>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">A missed acknowledgement can trigger extra transmissions, cutting the time the radio spends asleep.</p>
    </figure>
  );
}

function FirmwareScope() {
  return (
    <>
      <section className={section}>
        <div className={`${container} grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-14`}>
          <div>
            <h2 className={heading}>What Is Embedded &amp; IoT Firmware Engineering?</h2>
            <p className="mt-4">{detail.hero}</p>
            <nav aria-label="On this page" className="mt-3 grid grid-cols-2 gap-x-5 min-[440px]:flex min-[440px]:flex-wrap [@media(scripting:none)]:hidden">
              {shortcuts.map(([id, title]) => (
                <SectionLink key={id} sectionId={id} className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-secondary hover:underline">
                  {title} <ArrowDown size={14} aria-hidden="true" />
                </SectionLink>
              ))}
            </nav>
          </div>
          <div className="brand-panel rounded-2xl p-5 sm:p-6">
            <h3 className={`${subheading} flex items-center gap-3`}>
              <CircuitBoard size={24} className="shrink-0 text-secondary" aria-hidden="true" />
              Where hardware and firmware meet
            </h3>
            <p className="mt-2">If a sensor stays silent, the hardware team checks power and signal integrity. The firmware team checks the pin configuration, bus timing and driver sequence.</p>
            <Link className={`${textLink} mt-2 text-xs`} href={serviceLinks.hardware.href}>
              Explore {serviceLinks.hardware.label} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className={`${section} bg-surface`}>
        <div className={`${container} ${split}`}>
          <div>
            <h2 className={heading}>Where Device Software &amp; Firmware Projects Go Wrong</h2>
            <p className="mt-4 max-w-md">When battery life drops after a firmware change, we line up the current trace with radio logs to see what kept the device awake.</p>
            <CurrentTrace />
          </div>
          <ul role="list" className="grid gap-3">
            {firmwareChallenges.map(([symptom, check]) => (
              <li key={symptom} className="grid gap-1 rounded-xl bg-white p-4 sm:grid-cols-[1fr_2fr] sm:gap-5">
                <h3 className="font-semibold text-primary">{symptom}</h3>
                <p>{check}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Core Device Software &amp; Firmware Capabilities</h2>
          <ul role="list" className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {detail.capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-primary/15 pt-5">
                <Icon size={26} className="mb-3 text-secondary" strokeWidth={1.7} aria-hidden="true" />
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2"><CapabilityText text={text} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const releaseGates = [
  { icon: GitBranch, title: "Check the change", text: "Run unit tests, Coverity analysis and MISRA C:2012 checks in GitLab CI. Review findings before merging." },
  { icon: Cpu, title: "Build for each target", text: "Package the SDK for each board and radio configuration. Record the build ID and flash that exact image to the test unit." },
  { icon: RotateCcw, title: "Exercise real hardware", text: "Use a GPIO test fixture to trigger inputs and resets. Capture UART boot logs and compare the device response with the expected result." },
  { icon: ClipboardCheck, title: "Verify recovery", text: "Interrupt an update, then test a failed first boot. Check the active version after recovery and attach the logs to the release decision." },
];

const productionSteps = [
  ["Identify", "Read the unit ID and board revision to select the correct image."],
  ["Flash", "Program the firmware and verify the image on the device."],
  ["Provision", "Apply the product configuration and read back the settings."],
  ["Test and record", "Run functional checks and save the result, build ID and diagnostics for each unit."],
];

function FirmwareRelease() {
  return (
    <>
      <section className={`${section} bg-surface`}>
        <div className={container}>
          <h2 className={heading}>Hardware-in-the-Loop Validation &amp; Release Gates</h2>
          <p className="mt-4 max-w-3xl">Firmware CI/CD connects a code change to the board that ran it. Hardware-in-the-loop (HIL) testing checks how the physical device responds before the team approves a release.</p>
          <ol role="list" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {releaseGates.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white p-5">
                <Icon size={25} className="mb-3 text-secondary" strokeWidth={1.65} aria-hidden="true" />
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Flashing, Provisioning &amp; Line Readiness</h2>
          <ol role="list" className="mt-7 grid gap-y-6 border-secondary/25 max-lg:ml-2 max-lg:border-l lg:grid-cols-4 lg:border-t">
            {productionSteps.map(([title, text]) => (
              <li key={title} className="relative pl-6 lg:pl-0 lg:pr-6 lg:pt-6">
                <span className="absolute -left-1.5 top-2 size-3 rounded-full bg-secondary ring-4 ring-white lg:left-0 lg:-top-1.5" aria-hidden="true" />
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-muted">We can also help plan pre-compliance checks and the diagnostic data to collect during a pilot run.</p>
        </div>
      </section>
    </>
  );
}

const productNeeds: Record<string, string> = {
  "consumer-electronics": "Bring up sensors, power modes and companion app controls.",
  "smart-home-iot-matter": "Commission devices and check control across hubs, phones and voice assistants.",
  "healthcare-medtech": "Record workout data offline and sync it to the app when BLE reconnects.",
  "cloud-saas-platforms": "Reconcile device status, commands and firmware versions across a fleet.",
};
const productAreas = [
  ...industries.filter(({ slug }) => productNeeds[slug]).map(({ slug, icon, title, href }) =>
    ({ icon, title, href, text: productNeeds[slug] })
  ),
  { icon: AudioLines, title: "Audio & Wearables", href: "/industries/consumer-electronics", text: "Check playback after reconnection and battery use during continuous sensing." },
  { icon: Factory, title: "Industrial IoT", href: `${studiesPath}/cloud-iot-development`, text: "Connect equipment to gateways and track field updates. See how we handle offline sensors." },
];

const engagements = [
  ["Assessment and roadmap", "Share a board revision, firmware build and symptoms. We review the design and identify which risks to test first."],
  ["Pilot or defined project", "Choose a target such as first boot, Matter commissioning or FOTA recovery. Agree on the acceptance test and handoff before work begins."],
  ["Ongoing engineering support", "Keep firmware, integration and validation engineers involved as hardware revisions, SDKs and field requirements change."],
];

function FirmwareEngagements() {
  return (
    <>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Connected Products &amp; Industries We Support</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productAreas.map(({ icon: Icon, title, href, text }) => (
              <Link key={title} href={href} prefetch={false} className="group rounded-xl bg-surface p-5 hover:ring-1 hover:ring-secondary/30">
                <h3 className="flex items-center gap-3 font-semibold text-primary group-hover:text-secondary">
                  <Icon size={23} strokeWidth={1.7} className="shrink-0 text-secondary" aria-hidden="true" />
                  {title} <ArrowUpRight size={17} className="ml-auto shrink-0 text-secondary" aria-hidden="true" />
                </h3>
                <p className="mt-2">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <div className={container}>
          <h2 className={heading}>Flexible Ways to Engage</h2>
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
        <div className={`${container} ${split} items-center`}>
          <h2 className={heading}>RTOS, Debuggers &amp; Engineering Tooling</h2>
          <ul role="list" className="flex flex-wrap gap-2">
            {firmwareTools.map(tool => (
              <li key={tool} className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-secondary">{tool}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const strengths = [
  { icon: Layers3, title: "One team traces the issue", text: "Hardware, firmware and cloud engineers compare the signal on the board with the event in the app to find where a reading changed or went missing." },
  { icon: RefreshCw, title: "Recovery starts in the design", text: "We review bootloader and storage constraints before choosing a FOTA strategy. The release test includes a failed update and a working recovery path." },
  { icon: Globe2, title: "Shared reviews across time zones", text: "Teams in Austin and Ahmedabad use overlapping hours to review issues together. The next engineer gets the board revision, build ID and steps to reproduce the fault." },
];

const relatedLinks = [
  serviceLinks.hardware, serviceLinks.strategy, serviceLinks.quality,
  { label: "Case Studies", href: studiesPath },
  ...["building-cicd-quality-gates-for-embedded-sdks", "protocol-automation-for-connected-devices"].flatMap(slug => {
    const post = getResourceDetail("blogs", slug);
    return post ? [{ label: post.title, href: `/resources/blogs/${slug}` }] : [];
  }),
];

function WhyElevro() {
  return (
    <section className={`${section} bg-surface`}>
      <div className={container}>
        <h2 className={heading}>Why Engineering Teams Choose Elevro</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {strengths.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-white p-5">
              <Icon size={24} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedEngineering() {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={heading}>Related Services &amp; Engineering Insights</h2>
        <div className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {relatedLinks.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} className={`${textLink} justify-between border-t border-primary/15 py-4`}>
              {label} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DeviceSoftware() {
  return (
    <>
      <ConnectedServiceHero
        title="IoT Firmware &"
        accent="Device Software Engineering Services"
        description={detail.short}
        contactLabel="Discuss your product"
        processLabel="Explore the roadmap"
        roadmapId={roadmap.id}
        image="/services/firmware-recovery.svg"
        alt="Illustrative device boot log showing the previous firmware restored after a failed startup check."
      />
      <FirmwareScope />
      <ServiceRoadmap roadmap={roadmap} />
      <ServiceTable id="firmware-deliverables" title="What You Receive"
        headers={["Deliverable", "Format", "Used by"]} rows={firmwareDeliverables} />
      <ServiceTable id="firmware-protocols" title="Wireless Stacks, Industrial Buses & Matter Integration"
        headers={["Interface or protocol", "Device function", "What we check"]} rows={protocolMatrix}
        note="For Matter, Bluetooth Low Energy (BLE) can handle initial setup. The device then uses Wi-Fi or Thread for normal operation. We check that transition separately from everyday control." />
      <FirmwareRelease />
      <FirmwareEngagements />
      <ServiceCaseStudies title="Firmware & Validation Work in Practice" studies={studies} />
      <WhyElevro />
      <ServiceFaq id="firmware-faq" title="FAQs About IoT & Embedded Firmware Engineering" items={firmwareFaqs} />
      <RelatedEngineering />
      <ServiceContact
        id="firmware-contact"
        title="Ready to Ship Reliable Device Software?"
        description="Tell us which board you’re using, what the device should do and where it falls short. We’ll review the issue with you and suggest a focused test, a firmware assessment or a delivery plan."
        subject="IoT firmware and device software engineering enquiry"
      />
    </>
  );
}
