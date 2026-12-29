import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Bluetooth, Check, Headphones, House, Speaker, Watch,
} from "lucide-react";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";
import { SectionLink } from "@/components/SectionNavigation";
import { ServiceFaq, container, heading, section, subheading, textLink } from "@/components/ServiceContent";
import { serviceLinks } from "@/lib/service-catalog";
import { seoPages, siteConfig } from "@/lib/site-config";
import { profiles } from "./profiles";

const slug = "consumer-electronics";
const inlineLink = "font-medium text-secondary underline underline-offset-4 hover:text-primary";

const devices = [
  { icon: Speaker, name: "Wireless audio products", detail: "Speakers and soundbars" },
  { icon: Headphones, name: "Headphones and earbuds", detail: "Bluetooth playback and controls" },
  { icon: Watch, name: "Wearables", detail: "Fitness trackers and smartwatches" },
  { icon: House, name: "Smart home devices", detail: "Matter, Thread, Zigbee or Wi-Fi", href: "/industries/smart-home-iot-matter" },
  { icon: Bluetooth, name: "Connected accessories", detail: "Bluetooth Low Energy (BLE) or NFC" },
];

const audioChecks = [
  "Compare the input selected by the firmware with the one shown in the app.",
  "Confirm that the phone or other source started an audio stream.",
  "Check the output route and mute state.",
  "Switch back to HDMI eARC and check playback again.",
];

const hardwareChecks = [
  ["Device stays silent after reset", "Fixture, serial port, power transition and firmware log"],
  ["BLE connects but the app shows wrong data", "Service discovery, subscription, payload and app decoding"],
  ["App shows “On” but the device does not respond", "Reported state against physical output"],
  ["Update stops partway", "Whether the device recovers to a working version"],
];

const stages = [
  ["Define the system", "Agree on what the device must do and set power, connectivity, size and component limits before layout begins."],
  ["Design the board", "Select components and lay out the PCB with space for the antenna and access for testing."],
  ["Bring up and integrate", "Check power and interfaces on the first board, then integrate firmware, radios and the companion app."],
  ["Prepare production", "Build test fixtures and define how to program each unit, check its operation and record the results."],
];

const deliverables = [
  "Schematics, PCB layout files and bill of materials",
  "Board bring-up notes and power measurements",
  "Firmware, drivers and SDKs with interface documentation",
  "iOS and Android app code",
  "Automated test suites and test reports",
  "Production test fixtures and programming steps",
];

const summaries = {
  "embedded-sdk-ci-cd-wifi-ble": "GitLab CI runs static analysis and MISRA C:2012 checks on the SDK.",
  "boardfarm-hardware-automation": "Jenkins and LSF schedule tests on shared physical boards.",
  "matter-iot-test-automation-framework": "Tests trace commands from an app or voice assistant to the physical device.",
  "wireless-audio-product-engineering-tool": "A browser tool handles firmware flashing, channel assignment and playback checks.",
  "smart-audio-device-test-automation": "Tests verify playback after input switching and reconnection.",
  "ble-module-sdk-validation": "Prior work by Elevro’s engineering leadership connected SDK pull requests to BLE module flashing and automated Android and iOS tests.",
};

const faqs = [
  {
    question: "What do consumer electronics product engineering services include?",
    answer: [
      { text: "They cover the work needed to turn a device idea into a tested product. At Elevro, this includes component selection, PCB design, board bring-up, firmware, SDKs, " },
      { text: "iOS and Android apps", href: serviceLinks.digital.href },
      { text: ", OTA updates and hardware-in-the-loop testing. You can discuss the full scope or one specific problem." },
    ],
  },
  {
    question: "Can you take over an existing device or codebase?",
    answer: "Yes. Share your schematics, firmware, test results and a description of the problem. We review what exists, identify missing information and propose a next step. That may be debugging one fault, improving test coverage or preparing the next hardware or firmware revision.",
  },
  {
    question: "How do you test OTA updates?",
    answer: "We check that a device can return to a working version when an update does not complete. A test plan can interrupt power or the connection at different stages, then check boot behaviour, firmware version and device settings. We agree on the cases for your hardware.",
  },
  {
    question: "Do you test with both Android and iOS?",
    answer: "Yes. We build and test companion apps for both platforms. Hardware and app behaviour can be checked together, including setup, preferences and updates. For Bluetooth products, we compare how each platform connects to the device and reads its data. Phone models and OS versions are agreed per project.",
  },
  {
    question: "Does Elevro certify consumer electronics?",
    answer: "No. Elevro helps with pre-compliance planning, and accredited external laboratories perform the formal testing. Elevro does not issue certifications. Planning early helps your team consider radio, safety and battery requirements while board, component and enclosure choices can still be changed.",
  },
  {
    question: "How is the project cost estimated?",
    answer: "Cost depends on the device, project stage, hardware availability and test needs. We start by reviewing your requirements and existing files, then define the scope, assumptions and deliverables. A smaller first step, such as a feasibility review, can reduce uncertainty before a larger commitment.",
  },
];

export function EngineerLink() {
  return (
    <Link href="/contact-us" prefetch={false}
      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-on-brand hover:bg-primary motion-safe:transition-colors">
      Talk to an Engineer <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
    </Link>
  );
}

function Devices() {
  return (
    <section className={section} aria-labelledby="devices">
      <div className={container}>
        <h2 className={heading} id="devices">Devices we engineer</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">
          A speaker and a fitness tracker can share a chipset. We tailor our consumer electronics engineering services to each product’s power budget, radio requirements and test setup.
        </p>
        <ul role="list" className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {devices.map(({ name, icon: Icon, detail, href }) => (
            <li key={name} className="flex items-start gap-4 lg:block">
              <Icon className="size-8 shrink-0 text-secondary lg:mb-3" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3 className={`${subheading} text-balance lg:max-xl:min-h-[2.75em]`}>
                  {href ? (
                    <Link href={href} prefetch={false} className="text-secondary underline-offset-4 hover:underline">
                      {name} <ArrowUpRight className="inline size-4" aria-hidden="true" />
                    </Link>
                  ) : name}
                </h3>
                <p className="mt-1 text-balance text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WirelessAudio() {
  const { workTitle, examples: [example] } = profiles[slug];
  return (
    <section className={section} aria-labelledby="industry-capabilities">
      <div className={`${container} grid items-center gap-7 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2 id="industry-capabilities" className={heading}>{workTitle}</h2>
          <p className="mt-3">Wireless audio product engineering covers both the production bench and the living room.</p>
          <figure className="mt-5">
            <Image src={example.image} alt={example.alt} width={1440} height={480}
              sizes="(min-width: 1344px) 608px, (min-width: 1024px) 46vw, 100vw"
              className="aspect-[2.35/1] w-full rounded-2xl bg-surface object-cover" />
            <figcaption className="mt-4 leading-relaxed">{example.text}</figcaption>
          </figure>
        </div>
        <div>
          <h3 className={subheading}>How we trace the missing audio</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-secondary">
            {audioChecks.map(check => <li key={check} className="pl-1">{check}</li>)}
          </ol>
          <p className="mt-4 leading-relaxed">
            These checks separate command handling, streaming and audio routing faults. We test playback across HDMI eARC, Bluetooth, optical and auxiliary inputs.
          </p>
          <h3 className={`mt-6 ${subheading}`}>Channel checks in production</h3>
          <p className="mt-2 leading-relaxed">
            A module can accept its settings and still play the wrong channel. We program the module, map the channels and verify playback at each speaker.
          </p>
        </div>
      </div>
    </section>
  );
}

function HardwareTesting() {
  return (
    <section className={`${section} bg-surface`} aria-labelledby="hardware-testing">
      <div className={`${container} grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-14`}>
        <div className="space-y-4 leading-relaxed">
          <h2 className={heading} id="hardware-testing">How we test firmware on real hardware</h2>
          <p>A successful build tells us the code compiles. We still need to see the device boot, pair and recover.</p>
          <p>
            Our test automation for consumer electronics uses{" "}
            <Link href={serviceLinks.quality.href} prefetch={false} className={inlineLink}>hardware-in-the-loop (HIL) testing</Link>.
            Raspberry Pi GPIO, USB, serial and Ethernet connections control and observe the device under test. Mobile automation covers the app side, and both run in CI/CD.
          </p>
          <p>Comparing device logs with physical output helps engineers distinguish a firmware fault from a fixture, network or app fault.</p>
        </div>
        <table className="w-full table-fixed text-left [overflow-wrap:anywhere]" aria-labelledby="hardware-testing">
          <thead className="text-primary">
            <tr>
              <th scope="col" className="w-[44%] pb-3 pr-4 align-bottom">What can go wrong</th>
              <th scope="col" className="pb-3 align-bottom">What the test checks</th>
            </tr>
          </thead>
          <tbody>
            {hardwareChecks.map(([symptom, check]) => (
              <tr key={symptom} className="border-t border-primary/15 align-top">
                <th scope="row" className="py-4 pr-4 font-semibold text-primary">{symptom}</th>
                <td className="py-4">{check}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Delivery() {
  return (
    <div className={section}>
      <div className={`${container} grid gap-9 lg:grid-cols-2 lg:gap-16`}>
        <section aria-labelledby="prototype-to-production">
          <h2 className={heading} id="prototype-to-production">From prototype to production</h2>
          <p className="mt-3">You can start at any of these stages.</p>
          <ol className="mt-6 list-decimal space-y-5 pl-6 marker:font-semibold marker:text-secondary">
            {stages.map(([stage, detail]) => (
              <li key={stage} className="pl-2">
                <h3 className={subheading}>{stage}</h3>
                <p className="mt-1 leading-relaxed">{detail}</p>
              </li>
            ))}
          </ol>
          <SectionLink href="/services" sectionId="lifecycle" className={`mt-3 ${textLink}`}>
            See the product lifecycle <ArrowRight size={17} aria-hidden="true" />
          </SectionLink>
        </section>
        <div className="space-y-9">
          <section aria-labelledby="deliverables">
            <h2 className={heading} id="deliverables">What you receive</h2>
            <p className="mt-3">Deliverables depend on the scope. We agree on acceptance criteria before work starts.</p>
            <ul role="list" className="mt-4 space-y-2">
              {deliverables.map(item => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-secondary" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="certification-readiness">
            <h2 id="certification-readiness" className={heading}>Standards and certification readiness</h2>
            <p className="mt-3 leading-relaxed">
              Elevro helps plan pre-compliance checks for radio, electromagnetic compatibility, electrical safety and batteries while the board and enclosure can still change.
            </p>
            <p className="mt-3 leading-relaxed">Accredited external laboratories perform formal testing. Elevro does not issue certifications.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ConsumerElectronics({ href, designChoices, disciplines }: {
  href: string;
  designChoices: ReactNode;
  disciplines: ReactNode;
}) {
  const { h1, metaDescription } = seoPages.industries[slug];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: h1,
    serviceType: h1,
    description: metaDescription,
    url: new URL(href, siteConfig.url).href,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <Devices />
      {designChoices}
      <WirelessAudio />
      <HardwareTesting />
      <Delivery />
      <section className={section} aria-labelledby="disciplines">
        <div className={container}>
          <h2 className={heading} id="disciplines">Engineering disciplines</h2>
          {disciplines}
        </div>
      </section>
      <RelatedCaseStudies industrySlug={slug} summaries={summaries} />
      <ServiceFaq id="consumer-electronics-faq" title="Frequently asked questions" items={faqs} />
      <section className={section} aria-labelledby="contact-engineer">
        <div className={`brand-panel ${container} flex flex-wrap items-center justify-between gap-6 rounded-2xl p-5 sm:p-8`}>
          <div className="max-w-3xl">
            <h2 className={heading} id="contact-engineer">What are you building next?</h2>
            <p className="mt-3 leading-relaxed">
              Looking for a consumer electronics design and development company, or help with one stubborn fault? Tell us your device type, current stage and the problem you need to solve.
            </p>
          </div>
          <EngineerLink />
        </div>
      </section>
    </>
  );
}
