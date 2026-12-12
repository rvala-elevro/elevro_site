import { ArrowUpRight } from "lucide-react";

const assistants = [
  { name: "ChatGPT", url: "https://chatgpt.com/?q=", icon: "chatgpt", color: "#101828" },
  { name: "Claude", url: "https://claude.ai/new?q=", icon: "claude", color: "#D97757" },
  { name: "Perplexity", url: "https://www.perplexity.ai/search?q=", icon: "perplexity", color: "#20808D" },
] as const;

function AssistantIcon({ icon, color }: { icon: typeof assistants[number]["icon"]; color: string }) {
  return (
    <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === "chatgpt" ? (
        <g>{Array.from({ length: 6 }, (_, i) => <path key={i} d="M20 7c6-5 13 0 13 6v7l-13 7-6-3V15l6-3 7 4" transform={`rotate(${i * 60} 20 20)`} />)}</g>
      ) : icon === "claude" ? (
        <g>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M20 17L20 4" strokeWidth={i % 3 === 0 ? 3.5 : 2.5} transform={`rotate(${i * 30} 20 20)`} />)}</g>
      ) : (
        <g><path d="M20 3v34M9 4l22 22v11L20 26 9 37V26L31 4v14H9z"/><path d="M4 18h32v11h-5M9 29H4z"/></g>
      )}
    </svg>
  );
}

export default function ExploreWithAI({ blogUrl }: { blogUrl: string }) {
  const prompt = `Help me explore this Elevro article in greater depth.
Explain the key concepts, share real-world examples, and help me
discover how these insights can benefit my business: ${blogUrl}`;
  const encodedPrompt = encodeURIComponent(prompt);

  return (
    <section aria-labelledby="explore-ai-heading" className="mt-12 rounded-[2rem] border border-primary/10 bg-surface p-5 sm:p-7">
      <h2 id="explore-ai-heading" className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">✦ Curious? Let&apos;s Go Deeper.</h2>
      <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">Go beyond the article. Discover deeper insights, real-world applications and possibilities for your business with your preferred AI assistant.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {assistants.map(({ name, url, icon, color }) => (
          <a key={name} href={url + encodedPrompt} target="_blank" rel="noopener noreferrer" aria-label={`Explore this article with ${name} (opens in a new tab)`} className="flex min-h-14 items-center gap-2 rounded-xl border border-primary/10 bg-white px-3 py-3 text-sm font-semibold text-primary transition hover:border-secondary/50 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
            <AssistantIcon icon={icon} color={color} />
            <span className="flex-1">{name}</span>
            <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
