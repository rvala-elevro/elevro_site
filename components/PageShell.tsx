import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

export function PageShell({
  title,
  eyebrow,
  description,
}: {
  title: string;
  eyebrow: string;
  description: string;
}) {
  return (
    <main className="min-h-screen bg-white text-body">
      <section className="relative overflow-hidden px-4 py-24 md:px-8">
        <div className="absolute inset-0 bg-radialNoise opacity-80" />
        <div className="relative mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/10 px-4 py-2 text-sm text-body transition hover:bg-primary/[0.1] hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <div className="rounded-[2.5rem] border border-primary/10 bg-primary/[0.055] p-8 shadow-card backdrop-blur-xl md:p-14">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary/[0.14] px-4 py-2 text-sm font-bold text-primary">
              <Sparkles className="h-4 w-4" /> {eyebrow}
            </span>
            <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-body">
              {description}
            </p>
            <Link
              href="/contact-us"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 font-medium text-on-brand shadow-glow transition hover:scale-105"
            >
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function prettifySlug(slug?: string | string[]) {
  if (!slug) return "Overview";
  const value = Array.isArray(slug) ? slug.join(" ") : slug;
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
