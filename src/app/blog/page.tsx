import { TripadvisorReviews } from "@/components/reviews/TripadvisorReviews";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCTA } from "@/components/blog/BlogCTA";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { BlogMosaic, BlogTile } from "@/components/blog/BlogMosaic";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getBlogPostsPage } from "@/lib/blog";
import styles from "@/components/blog/blog.module.css";

const BLOG_POSTS_PER_PAGE = 16;
const FEATURED_POSTS_COUNT = 7;

type BlogPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

function parsePageNumber(value: string | string[] | undefined) {
  const pageValue = Array.isArray(value) ? value[0] : value;

  if (!pageValue) {
    return 1;
  }

  if (!/^\d+$/.test(pageValue)) {
    return null;
  }

  const page = Number(pageValue);
  return Number.isSafeInteger(page) && page > 0 ? page : null;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = parsePageNumber(page) ?? 1;
  const isFirstPage = currentPage === 1;

  return {
    title: isFirstPage
      ? "Georgia Travel Blog"
      : `Georgia Travel Blog — Page ${currentPage}`,
    description:
      "Read practical Georgia travel guides, itinerary tips, wine tour advice, Kazbegi route notes, and month-by-month planning tips.",
    alternates: {
      canonical: isFirstPage ? "/blog" : `/blog?page=${currentPage}`,
    },
    openGraph: { type: "website", url: isFirstPage ? "/blog" : `/blog?page=${currentPage}`, title: isFirstPage ? "Georgia Travel Blog" : `Georgia Travel Blog — Page ${currentPage}`, description: "Read practical Georgia travel guides and itinerary tips.", images: ["/og-image.jpg"] },
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { page } = await searchParams;
  const currentPage = parsePageNumber(page);

  if (!currentPage) {
    notFound();
  }

  const { posts, total } = await getBlogPostsPage(
    currentPage,
    BLOG_POSTS_PER_PAGE,
  );
  const totalPages = Math.max(1, Math.ceil(total / BLOG_POSTS_PER_PAGE));

  if (currentPage > totalPages) {
    notFound();
  }

  const featuredPosts =
    currentPage === 1 ? posts.slice(0, FEATURED_POSTS_COUNT) : [];
  const guidePosts =
    currentPage === 1 ? posts.slice(FEATURED_POSTS_COUNT) : posts;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className={`flex-1 ${styles.journal}`}>
        <div className="container max-w-6xl pb-16 pt-10 sm:pb-20 sm:pt-14">
          <header className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between md:gap-10">
            <div>
              <p
                className={`mb-3 font-serif text-base italic ${styles.accent}`}
              >
                The TripMate journal
              </p>
              <h1 className="text-4xl font-bold uppercase leading-[1.05] tracking-wide sm:text-5xl">
                Georgia Travel Blog
              </h1>
              {currentPage > 1 ? (
                <p className={`mt-3 text-sm font-semibold ${styles.accent}`}>
                  Page {currentPage} of {totalPages}
                </p>
              ) : null}
            </div>
            <p
              className={`max-w-sm text-base leading-7 md:text-right ${styles.muted}`}
            >
              Local stories, thoughtful routes, and practical advice for a trip
              that feels like you.
            </p>
          </header>
          {posts.length ? (
            <>
              {featuredPosts.length ? <BlogMosaic posts={featuredPosts} /> : null}
              {guidePosts.length ? (
                <div className={currentPage === 1 ? "mt-14 sm:mt-20" : ""}>
                  <BlogExplorer
                    items={guidePosts.map((post) => ({
                      id: post._id || post.slug,
                      category: post.category?.trim() || "",
                      searchText: [
                        post.title,
                        post.excerpt,
                        post.category,
                        ...(post.tags || []),
                      ]
                        .filter(Boolean)
                        .join(" ")
                        .toLocaleLowerCase(),
                      card: <BlogTile post={post} />,
                    }))}
                  />
                </div>
              ) : null}
              <BlogPagination
                currentPage={currentPage}
                totalPages={totalPages}
              />
            </>
          ) : (
            <section
              className={`rounded-2xl border p-8 sm:p-12 ${styles.border} ${styles.soft}`}
            >
              <h2 className="font-serif text-3xl">
                New stories are on their way
              </h2>
              <p className={`mt-3 max-w-lg leading-7 ${styles.muted}`}>
                We’re gathering more local tips and travel guides. In the
                meantime, find a route for your next Georgia adventure.
              </p>
              <Link
                href="/trip-ideas"
                className={`mt-6 ${styles.secondaryButton}`}
              >
                Browse trip ideas
              </Link>
            </section>
          )}
          <TripadvisorReviews />
          <div className="mt-16 sm:mt-20">
            <BlogCTA />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
