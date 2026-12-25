import type { BlogPost, BlogPostListItem } from "@/types/sanity-blog";
import { rankRelatedBlogPosts } from "@/lib/related-blog-posts";
import { MissingSanityProjectIdError, assertSanityProjectId } from "@/lib/sanity/client";
import { fetchSanity } from "@/lib/sanity/fetch";
import {
  blogPostBySlugQuery,
  blogPostSlugsQuery,
  blogPostsPageQuery,
  blogPostsQuery,
} from "@/lib/sanity/queries";

type BlogPostSlug = {
  slug: string;
};

const sanityFetchOptions =
  process.env.NODE_ENV === "development" ? { cache: "no-store" as const } : { next: { revalidate: 3600 } };

export async function getAllBlogPosts({ throwOnError = false, revalidate }: { throwOnError?: boolean; revalidate?: number } = {}): Promise<BlogPostListItem[]> {
  try {
    assertSanityProjectId();

    const options = revalidate && process.env.NODE_ENV !== "development"
      ? { next: { revalidate } }
      : sanityFetchOptions;
    return await fetchSanity<BlogPostListItem[]>(blogPostsQuery, {}, options);
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError || throwOnError) {
      throw error;
    }

    console.error("Failed to fetch Sanity blog posts:", error);
    return [];
  }
}

type BlogPostsPage = {
  posts: BlogPostListItem[];
  total: number;
};

export async function getBlogPostsPage(
  page: number,
  pageSize: number,
): Promise<BlogPostsPage> {
  try {
    assertSanityProjectId();

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return await fetchSanity<BlogPostsPage>(
      blogPostsPageQuery,
      { start, end },
      sanityFetchOptions,
    );
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError) {
      throw error;
    }

    console.error("Failed to fetch paginated Sanity blog posts:", error);
    return { posts: [], total: 0 };
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    assertSanityProjectId();

    return await fetchSanity<BlogPost | null>(blogPostBySlugQuery, { slug }, sanityFetchOptions);
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError) {
      throw error;
    }

    console.error(`Failed to fetch Sanity blog post for slug "${slug}":`, error);
    throw error;
  }
}

export async function getBlogPostSlugs(): Promise<BlogPostSlug[]> {
  try {
    assertSanityProjectId();

    return await fetchSanity<BlogPostSlug[]>(blogPostSlugsQuery, {}, sanityFetchOptions);
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError) {
      throw error;
    }

    console.error("Failed to fetch Sanity blog post slugs:", error);
    return [];
  }
}

export async function getRelatedBlogPosts(currentSlug: string, limit = 3): Promise<BlogPostListItem[]> {
  const posts = await getAllBlogPosts();

  return rankRelatedBlogPosts(posts, currentSlug, limit);
}
