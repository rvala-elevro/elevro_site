import type { ResourceDetail } from "@/lib/resource-details";

export default function AuthorBio({ resource }: { resource: ResourceDetail }) {
  if (!resource.author && resource.type !== "blogs") return null;
  const author = resource.author;
  return (
    <section id="author" aria-labelledby="author-heading" className="mt-12 scroll-mt-28 rounded-[2rem] border border-primary/10 bg-primary/[0.045] p-6 md:p-8">
      <h2 id="author-heading" className="text-xl font-medium text-primary">About the author</h2>
      <p className="mt-4 font-medium text-secondary">{author
        ? <a href={author.url} rel="author" className="hover:text-primary">{author.name}</a>
        : "Elevro Insight"}</p>
      {author && (
        <>
          <p className="mt-1 text-sm text-body">{author.role}</p>
          {author.bio.map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-7 text-body">{paragraph}</p>)}
          {author.linkedinUrl && <a href={author.linkedinUrl} rel="me" className="mt-4 inline-block text-sm font-medium text-secondary hover:text-primary">Connect on LinkedIn</a>}
        </>
      )}
    </section>
  );
}
