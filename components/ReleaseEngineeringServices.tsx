import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, CircleCheck, CirclePause, ClipboardCheck, Globe2, Layers3, Pause,
} from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { ciCdPipelineBestPractices } from "@/lib/ci-cd-pipeline-best-practices";
import { industries } from "@/lib/elevro-data";
import { releaseEngineering } from "@/lib/release-engineering";
import {
  engagementModels, firmwareChecks, industryChecks, releaseChallenges, releaseFaqs, releasePlans,
} from "@/lib/release-engineering-services";
import { getResourceDetail } from "@/lib/resource-details";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";
import {
  CapabilityText, ConnectedServiceHero, ServiceCaseStudies, ServiceContact, ServiceFaq,
  ServiceTable, container, heading, label, section, split, subheading, textLink,
} from "./ServiceSections";

const { slug } = serviceLinks.delivery;
const detail = serviceDetails[slug];
const roadmap = serviceRoadmaps[slug];
const studies = caseStudyDetails.filter(study => study.serviceSlugs.includes(slug));
const sdkStudy = "embedded-sdk-ci-cd-wifi-ble";
const featured = new Set([sdkStudy, "cloud-iot-development"]);
const sdkGuide = getResourceDetail("blogs", "building-cicd-quality-gates-for-embedded-sdks");
const guides = [releaseEngineering, ciCdPipelineBestPractices, ...(sdkGuide ? [sdkGuide] : [])];

const shortcuts = [
  ["release-plans", "Deliverables"],
  ["firmware-release", "Firmware"],
  ["release-engagements", "Engagements"],
  ["related-case-studies", "Case studies"],
  ["release-faq", "FAQs"],
];

function ReadinessReview() {
  return (
    <section className={section} aria-labelledby="release-review">
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-14`}>
        <div>
          <h2 className={heading} id="release-review">What a release readiness review covers</h2>
          <p className="mt-4">{detail.hero}</p>
          <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-x-5 [@media(scripting:none)]:hidden">
            {shortcuts.map(([sectionId, title]) => (
              <SectionLink key={sectionId} sectionId={sectionId} className={`${textLink} text-xs`}>
                {title} <ArrowDown size={14} aria-hidden="true" />
              </SectionLink>
            ))}
          </nav>
        </div>
        <aside className="brand-panel rounded-2xl p-5 sm:p-6">
          <h3 className={`${subheading} flex items-center gap-3`}>
            <Pause size={20} className="shrink-0 text-secondary" aria-hidden="true" />
            Example · Why the rollout paused
          </h3>
          <p className="mt-2">
            The new version serves 5% of traffic. Its error rate crosses the agreed 1% limit while the stable
            version stays healthy. We stop the rollout, route traffic back and check that errors return to baseline.
          </p>
        </aside>
      </div>
    </section>
  );
}

function ReleaseChallenges() {
  return (
    <section className={`${section} bg-surface`} aria-labelledby="release-challenges">
      <div className={container}>
        <h2 className={heading} id="release-challenges">Where release engineering goes wrong</h2>
        <ul role="list" className="mt-6 grid gap-4 md:grid-cols-3">
          {releaseChallenges.map(({ title, text }) => (
            <li key={title} className="rounded-xl bg-white p-5">
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReleaseScope() {
  return (
    <section className={section} aria-labelledby="release-scope">
      <div className={container}>
        <h2 className={heading} id="release-scope">What our release engineers deliver</h2>
        <ul role="list" className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {detail.capabilities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-primary/15 pt-5">
              <Icon size={25} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2"><CapabilityText text={text} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FirmwareRelease() {
  return (
    <section className={`${section} bg-surface`} aria-labelledby="firmware-release">
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-14`}>
        <div>
          <h2 id="firmware-release" tabIndex={-1} className={`${heading} scroll-mt-28`}>
            Embedded and firmware release engineering
          </h2>
          <ol role="list" className="mt-6 space-y-5">
            {firmwareChecks.map(({ title, text }, index) => (
              <li key={title} className="flex items-start gap-3 sm:gap-4">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-white font-semibold text-secondary">
                  {index + 1}
                </span>
                <div>
                  <h3 className={subheading}>{title}</h3>
                  <p className="mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className={`${textLink} mt-3`} href={serviceLinks.embedded.href} prefetch={false}>
            Explore device software engineering <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <figure className="rounded-2xl border border-primary/10 bg-white p-5 sm:p-7">
          <figcaption className={label}>Example · Firmware release record</figcaption>
          <p className={`${subheading} mt-2`}>One candidate, two board revisions</p>
          <dl className="mt-5 divide-y divide-primary/10 border-y border-primary/10">
            <div className="py-4">
              <dt className="flex items-center gap-2 font-semibold text-[#28604e]">
                <CircleCheck size={19} aria-hidden="true" /> Revision A · Ready
              </dt>
              <dd className="mt-1">The device resumes the update, boots the candidate and reconnects with its saved settings.</dd>
            </div>
            <div className="py-4">
              <dt className="flex items-center gap-2 font-semibold text-[#854410]">
                <CirclePause size={19} aria-hidden="true" /> Revision B · Hold
              </dt>
              <dd className="mt-1">The download completes, but the boot log shows the previous version running after restart.</dd>
            </div>
          </dl>
          <p className="mt-4 text-muted">
            Limit the pilot to revision A. Attach the boot log to the issue for revision B and repeat the recovery test after the fix.
          </p>
        </figure>
      </div>
    </section>
  );
}

function ReleaseTools() {
  return (
    <section className={section} aria-labelledby="release-tools">
      <div className={`${container} ${split} items-center`}>
        <div>
          <h2 className={heading} id="release-tools">CI/CD tools and engineering practices</h2>
          <p className="mt-4">
            We can extend your existing pipeline, isolate build environments with Docker and automate packaging
            with Python or Bash. Your engineers can rerun a failed job with the original inputs.
          </p>
        </div>
        <div>
          <ul role="list" className="flex flex-wrap gap-2">
            {detail.tools.map(tool => (
              <li key={tool} className="rounded-lg bg-surface px-3 py-1.5 text-xs font-medium text-secondary">{tool}</li>
            ))}
          </ul>
          <p className="mt-4">
            For a Wi-Fi and BLE SDK, GitLab CI built each target and Pytest ran checks on the matching module.
            The team could retrieve the tested package from S3 or Nexus and review the results in Xray.
          </p>
          <Link className={`${textLink} mt-1 text-xs`} href={`${studiesPath}/${sdkStudy}`} prefetch={false}>
            See the SDK pipeline <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ReleaseIndustries() {
  return (
    <section className={section} aria-labelledby="release-industries">
      <div className={container}>
        <h2 className={heading} id="release-industries">Release checks for the industries we support</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ slug, icon: Icon, title, href }) => (
            <Link key={slug} href={href} prefetch={false}
              className="group rounded-xl bg-surface p-5 hover:ring-1 hover:ring-secondary/30">
              <h3 className="flex items-center gap-3 font-semibold text-primary group-hover:text-secondary">
                <Icon size={23} strokeWidth={1.7} className="shrink-0 text-secondary" aria-hidden="true" />
                {title} <ArrowUpRight size={17} className="ml-auto shrink-0 text-secondary" aria-hidden="true" />
              </h3>
              <p className="mt-2">{industryChecks[slug]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReleaseEngagements() {
  return (
    <section className={section} aria-labelledby="release-engagements">
      <div className={container}>
        <h2 className={`${heading} scroll-mt-28`} id="release-engagements" tabIndex={-1}>
          Flexible engagement models
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {engagementModels.map(({ title, text, outcome }) => (
            <div key={title} className="flex flex-col border-t-2 border-secondary/30 pt-4">
              <h3 className={subheading}>{title}</h3>
              <p className="mb-4 mt-2">{text}</p>
              <p className="mt-auto rounded-xl bg-surface p-4">
                <strong className={`${label} mb-1 block`}>What you receive</strong>
                {outcome}
              </p>
            </div>
          ))}
        </div>
        <SectionLink sectionId="release-contact" className={`${textLink} mt-4`}>
          Request a release readiness review <ArrowDown size={16} aria-hidden="true" />
        </SectionLink>
      </div>
    </section>
  );
}

function ReleaseProjects() {
  return (
    <>
      <ServiceCaseStudies title="Release engineering in practice"
        studies={studies.filter(study => featured.has(study.slug))} />
      <nav aria-label="More release engineering case studies" className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className={`${container} border-t border-primary/15 pt-4`}>
          <h3 className={subheading}>More projects</h3>
          <ul role="list" className="mt-2 flex flex-wrap gap-x-6">
            {studies.filter(study => !featured.has(study.slug)).map(({ slug, title }) => (
              <li key={slug}>
                <Link className={`${textLink} text-xs`} href={`${studiesPath}/${slug}`} prefetch={false}>
                  {title} <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

const strengths = [
  {
    icon: Layers3, title: "One plan across device, app and cloud",
    text: "Firmware, application and cloud engineers agree on the versions that must work together. We use that list to plan deployment order and flag incompatible changes before rollout.",
    href: serviceLinks.strategy.href, link: "Product strategy and architecture",
  },
  {
    icon: ClipboardCheck, title: "Evidence behind each decision",
    text: "A failed test on a shared board can hold up a release. We rerun a known working build on the same fixture to help distinguish a hardware setup issue from a software regression.",
    href: `${studiesPath}/boardfarm-hardware-automation`, link: "Boardfarm automation case study",
  },
  {
    icon: Globe2, title: "Handover across time zones",
    text: "Our Austin and Ahmedabad teams plan joint release reviews. The next engineer can see the current build, which groups received it and who can authorize the next step.",
    href: "/about-us", link: "Meet the Elevro team",
  },
];

function WhyElevro() {
  return (
    <section className={`${section} bg-surface`} aria-labelledby="why-elevro">
      <div className={container}>
        <h2 className={heading} id="why-elevro">Why teams choose Elevro for release engineering</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {strengths.map(({ icon: Icon, title, text, href, link }) => (
            <div key={title} className="flex flex-col items-start rounded-xl bg-white p-5">
              <Icon size={24} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mb-3 mt-2">{text}</p>
              <Link className={`${textLink} mt-auto text-xs`} href={href} prefetch={false}>
                {link} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ReleaseEngineeringServices() {
  return (
    <>
      <ConnectedServiceHero
        title="DevOps &"
        accent="Release Engineering Services"
        description={detail.short}
        contactLabel="Discuss your release"
        processLabel="Explore the pipeline"
        roadmapId={roadmap.id}
        image="/services/release-rollout.svg"
        alt="Example canary deployment paused when the new version’s error rate exceeds the 1% limit. The stable version still serves 95% of traffic."
      />
      <ReadinessReview />
      <ReleaseChallenges />
      <ReleaseScope />
      <ServiceRoadmap roadmap={roadmap} headingId="delivery-flow-heading" legacyAnchor="capabilities-heading" />
      <ServiceTable id="release-plans" title="Product enablement and release readiness services"
        headers={["Product", "What we verify", "What your team receives"]} rows={releasePlans} />
      <FirmwareRelease />
      <ReleaseTools />
      <ReleaseIndustries />
      <ReleaseEngagements />
      <ReleaseProjects />
      <WhyElevro />
      <ServiceFaq id="release-faq" title="Release engineering services FAQs" items={releaseFaqs} />
      <nav aria-label="Release engineering guides" className={`${section} bg-surface`}>
        <div className={container}>
          <h2 className={heading}>Engineering guides</h2>
          <div className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-3">
            {guides.map(({ slug, title }) => (
              <Link key={slug} href={`/resources/blogs/${slug}`} prefetch={false}
                className={`${textLink} justify-between border-t border-primary/15 pt-3`}>
                {title} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <div id="release-contact" tabIndex={-1} className="scroll-mt-24">
        <ServiceContact
          id="release-contact-heading"
          title="Plan your next release"
          description="Tell us what you ship, how you deploy it and where the last release stalled. We’ll help you choose a starting point, from a readiness review to building a pipeline or supporting a rollout."
          subject="Release engineering services enquiry"
        />
      </div>
    </>
  );
}
