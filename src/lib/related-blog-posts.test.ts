import { describe, expect, it } from "vitest";
import { rankRelatedBlogPosts } from "./related-blog-posts";
import type { BlogPostListItem } from "@/types/sanity-blog";

const post = (slug: string, category?: string, destinationIds?: string[]): BlogPostListItem => ({
  _id: slug, _updatedAt: "2026-12-01T00:00:00Z", title: slug, slug, category, destinationIds,
});

describe("related blog posts", () => {
  it("prioritizes shared destinations, then category, then existing recency", () => {
    const posts = [post("current", "Travel", ["kazbegi"]), post("recent", "Other"), post("category", "travel"), post("region-old", "Other", ["kazbegi"]), post("region-category", "Travel", ["kazbegi"])];
    expect(rankRelatedBlogPosts(posts, "current", 4).map((p) => p.slug)).toEqual(["region-category", "region-old", "category", "recent"]);
  });
  it("falls back to original order without known associations and excludes self", () => {
    expect(rankRelatedBlogPosts([post("current"), post("new"), post("old")], "current").map((p) => p.slug)).toEqual(["new", "old"]);
  });
});
