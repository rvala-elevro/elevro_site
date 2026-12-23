import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { ciCdPipelineBestPractices } from "@/lib/ci-cd-pipeline-best-practices";
import { releaseEngineering } from "@/lib/release-engineering";
import { serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";
import {
  CapabilityText, ConnectedServiceHero, ServiceCaseStudies, ServiceContact, ServiceFaq,
  ServiceTable, container, heading, section, subheading, textLink,
} from "./ServiceSections";

const { slug } = serviceLinks.delivery;
const detail = serviceDetails[slug];
const roadmap = serviceRoadmaps[slug];
const studies = caseStudyDetails.filter(study => study.serviceSlugs.includes(slug));
const featured = new Set(["embedded-sdk-ci-cd-wifi-ble", "cloud-iot-development"]);

const releasePlans = [
  [
    "Cloud services and APIs",
    "Compare error rates and latency between the canary and the stable version. Check that both versions can read the updated data.",
    "A canary deployment policy with thresholds for pausing the rollout, routing traffic back and verifying recovery.",
  ],
  [
    "Mobile applications",
    "Test the new app against the current API and the new API against older apps that customers still use.",
    "A compatibility matrix and a phased store release plan, including how to disable a feature while a corrected build awaits review.",
  ],
  [
    "Firmware and SDKs",
    "Match each image to its board revision. Test interrupted updates on hardware and confirm the running version after restart.",
    "A package manifest for each target, hardware test reports and a recovery procedure for devices that fail to update.",
  ],
] as const;

const questions = [
  {
    question: "Can we start with a review of our current release process?",
    answer: "Yes. Choose one recent release and walk us through the pipeline, test results and deployment record. We identify manual steps, missing checks and recovery risks, then recommend which changes to make first.",
  },
  {
    question: "Can you work with our existing CI/CD tools?",
    answer: "We can extend pipelines in GitHub Actions, GitLab CI, Jenkins, Azure DevOps, TeamCity or Bitbucket Pipelines. We review your runners, artifact storage and deployment permissions before proposing any changes to the tools.",
  },
  {
    question: "Who approves a production release?",
    answer: "Your team sets the approval policy and names the people who can authorize a rollout or an exception. We configure those controls in the pipeline and attach the test results and approval history to each release candidate.",
  },
  {
    question: "Can Elevro support releases after the initial implementation?",
    answer: "We can hand over the pipeline and run a release rehearsal with your engineers, or stay involved across release cycles to maintain automation, investigate failed builds and coordinate deployments.",
  },
  {
    question: "What determines the cost of a release engineering engagement?",
    answer: "Scope depends on the number of applications, hardware variants and environments, the checks already in place and the support you need during rollout. We can estimate a single pipeline first, then scope the remaining products separately.",
  },
];

function ReleaseScope() {
  return (
    <section className={section} aria-labelledby="release-scope">
      <div className={container}>
        <h2 className={heading} id="release-scope">What our release engineers deliver</h2>
        <p className="mt-3 max-w-4xl">{detail.hero}</p>
        <ul role="list" className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {detail.capabilities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-primary/15 pt-5">
              <Icon size={25} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2"><CapabilityText text={text} /></p>
            </li>
          ))}
        </ul>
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
      <ReleaseScope />
      <ServiceRoadmap roadmap={roadmap} headingId="delivery-flow-heading" legacyAnchor="capabilities-heading" />
      <ServiceTable id="release-plans" title="Product enablement and release readiness services"
        headers={["Product", "What we verify", "What your team receives"]} rows={releasePlans} />
      <ReleaseProjects />
      <ServiceFaq id="release-faq" title="Working with Elevro’s release engineers" items={questions} />
      <nav aria-label="Release engineering guides" className={`${section} bg-surface`}>
        <div className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1.5fr] lg:gap-10`}>
          <h2 className={`${heading} sm:max-lg:col-span-2`}>Engineering guides</h2>
          {[releaseEngineering, ciCdPipelineBestPractices].map(({ slug, title }) => (
            <Link key={slug} href={`/resources/blogs/${slug}`} prefetch={false}
              className={`${textLink} justify-between border-t border-primary/15 pt-3 sm:pt-4 lg:border-none lg:pt-0`}>
              {title} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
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
