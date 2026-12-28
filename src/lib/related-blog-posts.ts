import type { BlogPostListItem } from "@/types/sanity-blog";

/** Posts arrive newest first from Sanity; preserve that order for equal relevance. */
export function rankRelatedBlogPosts(posts: BlogPostListItem[], currentSlug: string, limit = 3): BlogPostListItem[] {
  const current = posts.find((post) => post.slug === currentSlug);
  const destinations = new Set(current?.destinationIds ?? []);
  const category = current?.category?.trim().toLowerCase();

  return posts
    .map((post, index) => ({
      post,
      index,
      sharedDestinations: (post.destinationIds ?? []).filter((id) => destinations.has(id)).length,
      sameCategory: Boolean(category && post.category?.trim().toLowerCase() === category),
    }))
    .filter(({ post }) => post.slug !== currentSlug)
    .sort((a, b) => b.sharedDestinations - a.sharedDestinations || Number(b.sameCategory) - Number(a.sameCategory) || a.index - b.index)
    .slice(0, Math.max(0, limit))
    .map(({ post }) => post);
}
