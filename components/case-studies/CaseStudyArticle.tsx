import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, MoveHorizontal } from "lucide-react";
import { SectionLink } from "@/components/SectionNavigation";
import { caseStudyDetails, studiesPath, type CaseStudyDetail } from "@/lib/case-studies";
import { getResourceDetail } from "@/lib/resource-details";
import { serviceOfferings } from "@/lib/service-catalog";
import { industries } from "@/lib/elevro-data";
import BleValidation from "./BleValidation";

const outline = [
  ["challenge", "The challenge"],
  ["implementation", "Engineering approach"],
  ["scenario", "Worked example"],
  ["outcome", "Engineering outcome"],
  ["related", "Related work"],
] as const;

const heading = "text-[1.7rem] font-semibold leading-tight tracking-[-.035em] text-primary sm:text-[2rem]";
const body = "mt-4 text-[1.0625rem] leading-[1.75] text-body sm:text-[1.125rem]";
const eyebrow = "text-xs font-semibold text-secondary";

function TechnicalFigure({ study }: { study: CaseStudyDetail }) {
  // On small screens separate the photo and vector workflow so labels stay readable.
  return (
    <figure className="mt-8 sm:mt-10">
      <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white">
        <picture>
          <source media="(max-width: 959px)" srcSet={study.artwork.photo} width={960} height={480} />
          <Image
            src={study.artwork.illustration} alt={study.photoAlt}
            width={1664} height={936} unoptimized loading="eager" fetchPriority="high"
            className="h-auto w-full"
          />
        </picture>
        <div className="min-[960px]:hidden">
          <div className="flex items-center justify-between gap-2 px-4 pt-4 text-xs text-muted" aria-hidden="true">
            Engineering workflow <span className="inline-flex items-center gap-1.5">Scroll <MoveHorizontal size={18} /></span>
          </div>
          <div role="region" aria-label="Scrollable engineering workflow" tabIndex={0}
            className="overflow-x-auto overscroll-x-contain focus-visible:outline-offset-[-3px]">
            <Image src={study.artwork.diagram} alt="" width={1920} height={440} unoptimized className="h-auto w-[960px] max-w-none" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted">
        <span className="sr-only">{study.diagramAlt} </span>
        <span className="font-semibold">AI-generated illustration.</span> {study.illustrationNote}
      </figcaption>
    </figure>
  );
}

function WorkedExample({ study }: { study: CaseStudyDetail }) {
  const { caption, headers, rows } = study.sections[2];
  return (
    <section className="scroll-mt-28" id="scenario" tabIndex={-1}>
      <p className={eyebrow}>Worked example</p>
      <h2 className={`mt-2 ${heading}`}>{caption}</h2>
      <p className={body}>{study.scenario.setup}</p>
      <div className="mt-6 overflow-hidden rounded-2xl border border-primary/15">
        <table className="w-full table-fixed text-left text-base leading-relaxed max-md:block">
          <caption className="sr-only">Diagnostic checks for this example</caption>
          <thead className="bg-surface text-primary max-md:sr-only">
            <tr>{headers.map((title) => <th scope="col" key={title} className="px-4 py-4 font-semibold first:w-1/4">{title}</th>)}</tr>
          </thead>
          <tbody className="max-md:block">
            {rows.map(([observation, ...checks]) => (
              <tr key={observation} className="border-primary/10 align-top max-md:block max-md:p-5 max-md:even:bg-surface max-md:[&+tr]:border-t md:border-t">
                <th scope="row" className="font-semibold leading-snug text-primary max-md:block max-md:text-lg md:px-4 md:py-5">{observation}</th>
                {checks.map((check, index) => (
                  <td key={headers[index + 1]} className="text-body max-md:mt-3 max-md:block md:px-4 md:py-5">
                    <span className="block text-xs font-semibold text-secondary md:hidden" aria-hidden="true">{headers[index + 1]}</span>
                    {check}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={body}>{study.scenario.conclusion}</p>
    </section>
  );
}

function RelatedWork({ study }: { study: CaseStudyDetail }) {
  const next = caseStudyDetails.find(({ slug }) => slug === study.relatedCase);
  const services = serviceOfferings.filter(({ slug }) => study.serviceSlugs.includes(slug));
  const sectors = industries.filter(({ slug }) => study.industrySlugs.includes(slug));
  const posts = study.relatedPostSlugs.flatMap((slug) => {
    const post = getResourceDetail("blogs", slug);
    return post ? [{ href: `/resources/blogs/${slug}`, label: post.title }] : [];
  });
  const collections = [
    { label: "Services", links: services },
    { label: "Industries", links: sectors.map(({ title, href }) => ({ label: title, href })) },
    { label: "Further reading", links: posts },
  ];
  return (
    <section id="related" className="mt-14 scroll-mt-28 border-t border-primary/10 pt-10 sm:mt-20" tabIndex={-1}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={heading}>Related work</h2>
        <Link href={studiesPath} className="inline-flex items-center gap-2 font-semibold text-secondary hover:underline">
          All case studies <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      {next && (
        <Link href={`${studiesPath}/${next.slug}`} prefetch={false}
          className="group mt-7 grid items-center overflow-hidden rounded-2xl border border-primary/10 transition hover:border-secondary/40 sm:grid-cols-[34%_1fr]">
          <Image src={next.heroImage} width={960} height={480} alt={next.photoAlt} sizes="(max-width: 639px) 94vw, 385px" className="h-full w-full object-cover" />
          <div className="min-w-0 p-5 sm:p-7">
            <p className={eyebrow}>{next.topic} · {next.category}</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-primary group-hover:text-secondary sm:text-2xl">
              {next.title} <ArrowUpRight className="inline size-5" aria-hidden="true" />
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{next.summary}</p>
          </div>
        </Link>
      )}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map(({ label, links }) => links.length ? (
          <div key={label}>
            <h3 className="text-lg font-semibold text-primary">{label}</h3>
            <ul className="mt-3 space-y-3">
              {links.map(({ href, label }) => (
                <li key={href}><Link href={href} prefetch={false} className="font-medium leading-relaxed text-secondary underline-offset-4 hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ) : null)}
      </div>
    </section>
  );
}

export default function CaseStudyArticle({ study }: { study: CaseStudyDetail }) {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
        <Link className="hover:underline" href="/">Home</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <Link className="hover:underline" href={studiesPath}>Case studies</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">{study.category}</span>
      </nav>
      {study.slug === "ble-module-sdk-validation" ? (
        <BleValidation study={study} />
      ) : (
        <StandardArticle study={study} />
      )}
      <RelatedWork study={study} />
    </main>
  );
}

function StandardArticle({ study }: { study: CaseStudyDetail }) {
  const [challenge, implementation, , outcome] = study.sections;
  return (
    <article>
      <header className="mt-6 sm:mt-8">
        <p className="text-xs font-semibold text-secondary">{study.topic} &nbsp;·&nbsp; {study.readTime}</p>
        <h1 className="mt-3 max-w-5xl text-[2.3rem] font-semibold leading-[1.08] tracking-[-.045em] text-primary sm:text-5xl lg:text-[3.65rem]">
          {study.title}
        </h1>
        <p className="mt-4 max-w-[76ch] text-[1.0625rem] leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{study.excerpt}</p>
      </header>

      <TechnicalFigure study={study} />

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="In this case study" className="sticky top-28 border-l border-primary/15 pl-5">
            <p className="mb-2 font-semibold text-primary">In this case study</p>
            {outline.map(([id, label]) => (
              <SectionLink sectionId={id} key={id} className="block py-2 text-sm text-muted transition hover:text-secondary hover:underline">
                {label}
              </SectionLink>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 space-y-12">
          <section id="challenge" className="scroll-mt-28" tabIndex={-1}>
            <p className={eyebrow}>The challenge</p>
            <h2 className={`mt-2 ${heading}`}>{challenge.title}</h2>
            <p className={body}>{challenge.paragraphs[0]}</p>
          </section>
          <section className="scroll-mt-28" id="implementation" tabIndex={-1}>
            <h2 className={heading}>{implementation.title}</h2>
            {implementation.items.map(({ title, text }) => (
              <div key={title} className="mt-7">
                <h3 className="text-xl font-semibold leading-snug tracking-tight text-primary sm:text-[1.35rem]">{title}</h3>
                <p className="mt-2 text-[1.0625rem] leading-[1.75] text-body sm:text-[1.125rem]">{text}</p>
              </div>
            ))}
            <div className="mt-7 border-y border-primary/10 py-5">
              <h3 className="font-semibold text-primary">Technology stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {study.tools.map((tool) => <li key={tool} className="rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-secondary">{tool}</li>)}
              </ul>
            </div>
          </section>
          <WorkedExample study={study} />
          <section className="scroll-mt-28 rounded-2xl bg-surface p-6 sm:p-8" id="outcome" tabIndex={-1}>
            <h2 className={heading}>{outcome.title}</h2>
            <p className={body}>{outcome.paragraphs[0]}</p>
            <Link href="/contact-us" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary">
              Discuss your project <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
