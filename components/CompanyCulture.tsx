import Link from "next/link";
import {
  ArrowRight, AudioWaveform, BadgeCheck, BookOpen, CheckCheck, CircuitBoard,
  Cloud, Code2, Compass, HeartHandshake, Lightbulb, MessagesSquare, Microscope,
  PanelsTopLeft, Rocket, Route, UsersRound, Wrench, type LucideIcon,
} from "lucide-react";

const story = [
  {
    title: "Hands-on beginnings",
    caption: "Our roots are in embedded systems, connected devices, applications and cloud platforms.",
    nodes: [{ icon: CircuitBoard, label: "Devices" }, { icon: PanelsTopLeft, label: "Apps" }, { icon: Cloud, label: "Cloud" }],
    color: "bg-[#f1e7ef] text-[#743454]",
  },
  {
    title: "One engineering team",
    caption: "Architects, developers and quality engineers make design and integration decisions together.",
    nodes: [{ icon: Compass, label: "Design" }, { icon: Code2, label: "Build" }, { icon: Microscope, label: "Verify" }],
    color: "bg-[#e6f1ed] text-[#28604e]",
  },
  {
    title: "Ownership through release",
    caption: "We carry product decisions from the first proof of concept into production and ongoing operations.",
    nodes: [{ icon: Lightbulb, label: "Concept" }, { icon: Rocket, label: "Launch" }, { icon: AudioWaveform, label: "Operate" }],
    color: "bg-[#e9eef7] text-[#35527e]",
  },
];

type Value = { name: string; meaning: string; icon: LucideIcon };
type CultureTheme = { theme: string; icon: LucideIcon; values: Value[]; atWork: string; example: string };

const themes: CultureTheme[] = [
  {
    theme: "Partnership", icon: HeartHandshake,
    values: [
      { name: "Beyond Services", meaning: "Own the customer’s product problem.", icon: Route },
      { name: "Customer Delight", meaning: "Share decisions and support each release.", icon: MessagesSquare },
    ],
    atWork: "Own a product decision",
    example: "Trace a customer need into a design choice, then see how it holds up in the product.",
  },
  {
    theme: "People", icon: UsersRound,
    values: [
      { name: "Employee Growth", meaning: "Learn by solving real engineering problems.", icon: BookOpen },
      { name: "Enriching Environment", meaning: "Make room for curiosity and respect.", icon: UsersRound },
      { name: "Graceful Challenges", meaning: "Work through difficult problems together.", icon: Lightbulb },
    ],
    atWork: "Learn across disciplines",
    example: "Work with architects, developers and quality specialists across devices, apps and cloud.",
  },
  {
    theme: "Craft", icon: Wrench,
    values: [
      { name: "Confident Delivery", meaning: "Use evidence to make release decisions.", icon: BadgeCheck },
      { name: "Delivery Excellence", meaning: "Act on feedback and improve the next release.", icon: CheckCheck },
    ],
    atWork: "See your work in production",
    example: "Follow your work through integration, validation and release. Use what you learn to improve the next iteration.",
  },
];

export function CompanyStory() {
  return (
    <section id="company-story" aria-labelledby="company-story-heading" className="scroll-mt-28 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <h2 id="company-story-heading" className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">Our company story</h2>
        <ol role="list" className="mt-6 grid gap-y-6 md:grid-cols-3 md:gap-x-7">
          {story.map(({ title, caption, nodes, color }, index) => (
            <li key={title} className="relative min-w-0">
              <div className={`flex min-h-28 items-center justify-center gap-1 rounded-2xl p-4 ${color}`} aria-hidden="true">
                {nodes.map(({ icon: Icon, label }, step) => (
                  <div key={label} className="contents">
                    {step > 0 && <span className="w-5 border-t border-current opacity-40" />}
                    <span className="grid justify-items-center gap-1.5">
                      <span className="grid size-10 place-items-center rounded-xl bg-white/85"><Icon size={23} strokeWidth={1.65} /></span>
                      <span className="text-sm font-semibold">{label}</span>
                    </span>
                  </div>
                ))}
              </div>
              {index < story.length - 1 && <ArrowRight className="absolute -right-5 top-12 hidden text-secondary md:block" size={15} aria-hidden="true" />}
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-primary">{title}</h3>
              <p className="mt-1 max-w-md text-base leading-relaxed text-body">{caption}</p>
            </li>
          ))}
        </ol>
        <div id="company-values" className="mt-10 scroll-mt-28 border-t border-primary/15 pt-8">
          <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Our values</h2>
          <div className="mt-5 grid gap-7 md:grid-cols-3">
            {themes.map(({ theme, values }) => (
              <div key={theme}>
                <h3 className="mb-3 text-base font-semibold text-secondary">{theme}</h3>
                <ul role="list" className="space-y-3 border-l border-primary/15 pl-4">
                  {values.map(({ name, meaning, icon: Icon }) => (
                    <li key={name} className="flex gap-3">
                      <Icon size={19} strokeWidth={1.65} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
                      <div><h4 className="font-semibold text-primary">{name}</h4><p className="text-sm leading-snug text-muted">{meaning}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyWorkWithElevro() {
  return (
    <section id="why-work-with-elevro" aria-labelledby="why-work-heading" className="scroll-mt-28 bg-surface px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="why-work-heading" className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">Why work with Elevro</h2>
          <Link href="/about-us#company-story" className="inline-flex items-center gap-2 py-1 text-sm font-semibold text-secondary hover:underline">Our story and values <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul role="list" className="mt-6 grid gap-6 sm:grid-cols-3">
          {themes.map(({ theme, atWork, example, icon: Icon }) => (
            <li key={theme} className="min-w-0 border-t border-primary/15 pt-4">
              <Icon size={28} strokeWidth={1.6} className="text-secondary" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-semibold leading-tight text-primary">{atWork}</h3>
              <p className="mt-2 text-base leading-relaxed text-body">{example}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
