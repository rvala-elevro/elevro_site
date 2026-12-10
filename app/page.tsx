import HomePageClient, { type HomeBlogPreview } from "@/components/HomePageClient";
import { resourceDetails, type ResourceDetail } from "@/lib/resource-details";
import { resourceGroups } from "@/lib/elevro-data";

// Use the same concise card copy as the blog listing, without changing article metadata.
const blogSummaries = new Map(resourceGroups.blogs.map(({ title, summary }) => [title, summary]));

// Keep full article content on the server and send only the three card summaries.
function publicationTimestamp(post: ResourceDetail): number {
  const timestamp = Date.parse(post.datePublished ?? `${post.publishedAt} UTC`);
  return Number.isFinite(timestamp) ? timestamp : Number.NEGATIVE_INFINITY;
}

export default function HomePage() {
  // Sort by original publication date, not modification date. Stable sort retains
  // the resource catalogue's editorial order for posts published on the same day.
  const latestBlogs: HomeBlogPreview[] = resourceDetails
    .filter((resource) => resource.type === "blogs")
    .sort((a, b) => publicationTimestamp(b) - publicationTimestamp(a))
    .slice(0, 3)
    .map(({ title, slug, publishedAt, excerpt }) => ({
      title,
      href: `/resources/blogs/${slug}`,
      publishedAt,
      excerpt: blogSummaries.get(title) ?? excerpt,
    }));

  return <HomePageClient latestBlogs={latestBlogs} />;
}
