import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, CircleCheck, GitBranch, Layers3, type LucideIcon,
} from "lucide-react";
import { caseStudyDetails, studiesPath } from "@/lib/case-studies";
import { industries } from "@/lib/elevro-data";
import { getResourceDetail } from "@/lib/resource-details";
import { reusableAccelerators } from "@/lib/resource-navigation";
import { automationSections, serviceLinks } from "@/lib/service-catalog";
import { serviceDetails } from "@/lib/service-details";
import { serviceGuides } from "@/lib/service-guides";
import type { ServiceGuide } from "@/lib/service-guides/types";
import { serviceRoadmaps } from "@/lib/service-roadmaps";
import ProductAutomation from "./ProductAutomation";
import { SectionLink } from "./SectionNavigation";
import ServiceRoadmap from "./ServiceRoadmap";
import {
  CapabilityText, ConnectedServiceHero, ServiceCaseStudies, ServiceContact, ServiceFaq, ServiceTable,
  container, heading, label, section, split, subheading, textLink,
} from "./ServiceSections";

type Props = { slug: keyof typeof serviceGuides };
const columns = "mt-6 grid gap-x-8 gap-y-5 md:grid-cols-3";
const focusHeading = `${heading} scroll-mt-28`;

function Scope({ slug }: Props) {
  const guide = serviceGuides[slug];
  const detail = serviceDetails[slug];
  const shortcuts = [
    ["service-capabilities", "Capabilities"],
    ["deliverables", "Deliverables"],
    ["related-case-studies", "examples" in guide.practice ? "Examples" : "Case studies"],
    ["service-faq", "FAQs"],
  ];

  return (
    <section className={section}>
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-14`}>
        <div>
          <h2 className={heading}>{guide.scope}</h2>
          <p className="mt-4">{detail.hero}</p>
          <nav aria-label="On this page" className="mt-3 grid grid-cols-2 gap-x-3 min-[480px]:flex min-[480px]:flex-wrap min-[480px]:gap-x-5 [@media(scripting:none)]:hidden">
            {shortcuts.map(([id, title]) => (
              <SectionLink key={id} sectionId={id} className={`${textLink} text-xs`}>
                {title} <ArrowDown size={14} aria-hidden="true" />
              </SectionLink>
            ))}
          </nav>
        </div>
        <aside className="brand-panel rounded-2xl p-5 sm:p-6">
          <p className={label}>Example</p>
          <h3 className={`${subheading} mt-1`}>{guide.example[0]}</h3>
          <p className="mt-2">{guide.example[1]}</p>
        </aside>
      </div>
    </section>
  );
}

function Points({ title, items, icons, shaded = false }: {
  title: string;
  items: ServiceGuide["problems"];
  icons?: LucideIcon[];
  shaded?: boolean;
}) {
  return (
    <section className={shaded ? `${section} bg-surface` : section}>
      <div className={container}>
        <h2 className={heading}>{title}</h2>
        <div className={columns}>
          {items.map(([name, text], index) => {
            const Icon = icons?.[index];
            return (
              <div key={name} className={shaded ? "rounded-xl bg-white p-5" : "border-t-2 border-secondary/25 pt-4"}>
                {Icon && <Icon size={24} strokeWidth={1.7} className="mb-3 text-secondary" aria-hidden="true" />}
                <h3 className={subheading}>{name}</h3>
                <p className="mt-2">{text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Capabilities({ slug }: Props) {
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={focusHeading} id="service-capabilities" tabIndex={-1}>{serviceGuides[slug].capabilitiesTitle}</h2>
        <ul role="list" className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceDetails[slug].capabilities.map(({ id, icon: Icon, title, text }) => (
            <li key={title} id={id} tabIndex={id ? -1 : undefined} className="scroll-mt-28 border-t border-primary/15 pt-5">
              <Icon size={25} className="mb-3 text-secondary" strokeWidth={1.7} aria-hidden="true" />
              <h3 className={subheading}>{title}</h3>
              <p className="mt-2"><CapabilityText text={text} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Walkthrough({ title, steps }: ServiceGuide["walkthrough"]) {
  return (
    <section className={`${section} bg-surface`}>
      <div className={container}>
        <h2 className={heading}>{title}</h2>
        <ol role="list" className="mt-7 grid gap-y-5 border-secondary/30 max-lg:ml-2 max-lg:border-l lg:grid-cols-4 lg:border-t">
          {steps.map(([name, text]) => (
            <li key={name} className="relative pl-6 lg:pl-0 lg:pr-6 lg:pt-6">
              <span className="absolute -left-1.5 top-2 size-3 rounded-full bg-secondary ring-4 ring-surface lg:left-0 lg:-top-1.5" aria-hidden="true" />
              <h3 className={subheading}>{name}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function IndustryLinks({ slug }: Props) {
  const needs = serviceGuides[slug].industries;
  const areas = industries.filter(industry => needs[industry.slug]);
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={heading}>{serviceGuides[slug].headline[0]} across industries</h2>
        <div className={`mt-6 grid gap-4 sm:grid-cols-2 ${areas.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {areas.map(({ slug: area, title, icon: Icon, href }) => (
            <Link key={area} href={href} prefetch={false} className="group rounded-xl bg-surface p-5 hover:ring-1 hover:ring-secondary/30">
              <h3 className="flex items-start gap-2 font-semibold text-primary group-hover:text-secondary">
                <Icon size={21} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
                {title} <ArrowUpRight size={16} className="ml-auto mt-1 shrink-0" aria-hidden="true" />
              </h3>
              <p className="mt-2">{needs[area]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Practice({ slug }: Props) {
  const { practice, practiceTitle } = serviceGuides[slug];
  if ("examples" in practice) {
    return (
      <section className={section}>
        <div className={container}>
          <h2 className={focusHeading} tabIndex={-1} id="related-case-studies">{practiceTitle}</h2>
          <div className={columns}>
            {practice.examples.map(([title, text]) => (
              <div key={title} className="border-t border-primary/15 pt-4">
                <h3 className={subheading}>{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            ))}
          </div>
          <Link className={`${textLink} mt-3`} href={reusableAccelerators.href}>
            Explore reusable accelerators <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }
  const projects = caseStudyDetails.filter(study => study.serviceSlugs.includes(slug));
  const featured = projects.filter(study => practice.featured.includes(study.slug));
  const remaining = projects.filter(study => !practice.featured.includes(study.slug));
  return (
    <>
      <ServiceCaseStudies title={practiceTitle} studies={featured} />
      {remaining.length > 0 && (
        <nav aria-label="More project examples" className="px-4 pb-9 sm:px-6 lg:px-8">
          <div className={`${container} grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3`}>
            {remaining.map(study => (
              <Link key={study.slug} href={`${studiesPath}/${study.slug}`} prefetch={false}
                className={`${textLink} justify-between border-t border-primary/15 py-3 text-sm`}>
                {study.title} <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}

function Related({ slug }: Props) {
  const { related, articles } = serviceGuides[slug];
  const posts = articles.flatMap(slug => {
    const post = getResourceDetail("blogs", slug);
    return post ? [{ label: post.title, href: `/resources/blogs/${slug}` }] : [];
  });
  return (
    <section className={section}>
      <div className={container}>
        <h2 className={heading}>Related services and engineering guides</h2>
        <div className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {[...related, ...posts].map(({ label, href }) => (
            <Link key={href} href={href} prefetch={false} className={`${textLink} justify-between border-t border-primary/15 py-4`}>
              {label} <ArrowUpRight size={17} className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EngineeringService({ slug }: Props) {
  const guide = serviceGuides[slug];
  const detail = serviceDetails[slug];
  const roadmap = serviceRoadmaps[slug];
  const cloud = slug === serviceLinks.cloud.slug;
  const quality = slug === serviceLinks.quality.slug;
  return (
    <>
      <ConnectedServiceHero
        title={guide.headline[0]}
        accent={guide.headline[1]}
        description={detail.short}
        contactLabel={guide.action}
        processLabel="Explore the roadmap"
        roadmapId={roadmap.id}
        image={`/services/${guide.illustration}.svg`}
        alt={guide.alt}
      >
        {quality && (
          <nav aria-label="Automation topics" className="mt-2 flex flex-wrap gap-x-5 [@media(scripting:none)]:hidden">
            <SectionLink sectionId={automationSections.framework} className={`${textLink} text-xs`}>Reusable framework</SectionLink>
            <SectionLink sectionId={automationSections.coverage} className={`${textLink} text-xs`}>Automation coverage</SectionLink>
          </nav>
        )}
      </ConnectedServiceHero>
      <Scope slug={slug} />
      <Points title={guide.problemsTitle} items={guide.problems} shaded />
      <Capabilities slug={slug} />
      <ServiceRoadmap key={slug} roadmap={roadmap}
        headingId={cloud ? "delivery-flow-heading" : "capabilities-heading"}
        legacyAnchor={cloud ? "capabilities-heading" : undefined} />
      <ServiceTable id="deliverables" title="What your team receives"
        headers={["Deliverable", "Format", "Used by"]} rows={guide.deliverables} />
      {quality && <ProductAutomation />}
      {guide.comparison && <ServiceTable id="technical-choices" {...guide.comparison} />}
      <Walkthrough {...guide.walkthrough} />
      {guide.operations && <Points title={guide.operations.title} items={guide.operations.checks} />}
      <IndustryLinks slug={slug} />
      <Points title="Ways to work with Elevro" items={guide.engagements} />
      <section className={`${section} bg-surface`}>
        <div className={`${container} ${split} items-center`}>
          <h2 className={heading}>Tools and engineering practices</h2>
          <ul role="list" className="flex flex-wrap gap-2">
            {detail.tools.map(tool => <li key={tool} className={`${label} rounded-lg bg-white px-3 py-1.5`}>{tool}</li>)}
          </ul>
        </div>
      </section>
      <Practice slug={slug} />
      <Points title="Why engineering teams choose Elevro" items={guide.strengths} icons={[Layers3, GitBranch, CircleCheck]} shaded />
      <ServiceFaq id="service-faq" title={`${guide.headline[0]} FAQs`} items={guide.faq} />
      <Related slug={slug} />
      <ServiceContact id="service-contact" title={guide.contact[0]} description={guide.contact[1]}
        subject={`${guide.headline[0]} enquiry`} />
    </>
  );
}
