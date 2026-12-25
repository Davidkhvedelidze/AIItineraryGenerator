import { TripadvisorReviews } from "@/components/reviews/TripadvisorReviews";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import { BlogCTA } from "@/components/blog/BlogCTA";
import { BlogBookingLink } from "@/components/blog/BlogBookingLink";
import { BlogPostBody } from "@/components/blog/BlogPostBody";
import { BlogTableOfContents } from "@/components/blog/BlogTableOfContents";
import { BlogMobileActions } from "@/components/blog/BlogMobileActions";
import { BlogTourRecommendations } from "@/components/blog/BlogTourRecommendations";
import { BlogTourSidebar } from "@/components/blog/BlogTourSidebar";
import { BlogFeaturedTour } from "@/components/blog/BlogFeaturedTour";
import { ExploreDestinations } from "@/components/destinations/ExploreDestinations";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FAQSection } from "@/components/seo/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/blog";
import { getBlogTourRecommendations } from "@/lib/blog-tour-recommendations";
import {
  formatBlogDate,
  getBlogHeadings,
  getBlogReadingMinutes,
} from "@/lib/blog-presentation";
import { getSanityImageUrl } from "@/lib/sanity/image";
import { buildBreadcrumbJsonLd } from "@/lib/seo/breadcrumbJsonLd";
import { buildFAQJsonLd } from "@/lib/seo/faqJsonLd";
import { getSiteUrl } from "@/lib/site";
import { getAllTours } from "@/lib/tours";
import styles from "@/components/blog/blog.module.css";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs();
  return slugs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: BlogPostPageProps): Promise<Metadata> {
  const params = await props.params;
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return { title: "Blog Post Not Found" };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", url: `/blog/${post.slug}`, title: post.metaTitle || post.title, description: post.metaDescription || post.excerpt, images: [getSanityImageUrl(post.mainImage, { width: 1200, height: 630, fit: "crop" }) || "/og-image.jpg"] },
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const params = await props.params;
  const [post, tours] = await Promise.all([
    getBlogPostBySlug(params.slug),
    getAllTours(),
  ]);
  if (!post) notFound();
  const recommendedTours = getBlogTourRecommendations(post, tours);
  const imageUrl = getSanityImageUrl(post.mainImage, {
    width: 1600,
    height: 800,
    fit: "crop",
  });
  const publishedDate = formatBlogDate(post.publishedAt, "long");
  const body = post.body || [];
  const headings = getBlogHeadings(body);
  const readingMinutes = getBlogReadingMinutes(body);
  const tags = Array.from(
    new Set((post.tags || []).map((tag) => tag.trim()).filter(Boolean)),
  );
  const faqItems =
    post.faq?.filter((item): item is { question: string; answer: string } =>
      Boolean(item.question && item.answer),
    ) ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: `https://tripmategeorgia.com/blog/${post.slug}`,
    image: imageUrl ? [imageUrl] : undefined,
    author: { name: "TripMate Georgia" },
    publisher: { name: "TripMate Georgia" },
  };
  const faqJsonLd = faqItems.length > 0 ? buildFAQJsonLd(faqItems) : null;
  const siteUrl = getSiteUrl();
  const primaryDestination = post.destinations?.[0];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    ...(primaryDestination
      ? [
          { name: "Destinations", url: `${siteUrl}/destinations` },
          {
            name: primaryDestination.title,
            url: `${siteUrl}/destinations/${primaryDestination.slug}`,
          },
        ]
      : [{ name: "Blog", url: `${siteUrl}/blog` }]),
    { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
  ]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className={`flex-1 pb-24 md:pb-0 ${styles.journal}`}>
        <div className="container max-w-6xl pb-16 pt-8 sm:pb-20 sm:pt-10">
          <nav
            aria-label="Breadcrumb"
            className={`mb-8 text-sm ${styles.muted}`}
          >
            <Link
              href="/blog"
              className={`inline-flex min-h-11 items-center gap-2 font-medium ${styles.accent}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All travel stories
            </Link>
          </nav>
          <article>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
              }}
            />
            {faqJsonLd ? (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
                }}
              />
            ) : null}
            <JsonLd data={breadcrumbJsonLd} />
            <header className="max-w-4xl">
              {post.category ? (
                <p
                  className={`mb-4 text-xs font-semibold uppercase tracking-[.14em] ${styles.accent}`}
                >
                  {post.category}
                </p>
              ) : null}
              <h1 className="font-serif text-4xl font-medium leading-[1.14] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                {post.title}
              </h1>
              {post.excerpt ? (
                <p
                  className={`mt-5 max-w-3xl text-lg leading-8 ${styles.muted}`}
                >
                  {post.excerpt}
                </p>
              ) : null}
              <div
                className={`mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs sm:text-sm ${styles.muted}`}
              >
                <span className={`font-semibold ${styles.accent}`}>
                  By TripMate Georgia
                </span>
                {publishedDate ? (
                  <time dateTime={post.publishedAt}>{publishedDate}</time>
                ) : null}
                {readingMinutes ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4" aria-hidden="true" />
                    {readingMinutes} min read
                  </span>
                ) : null}
              </div>
              <ExploreDestinations
                destinations={post.destinations}
                className="mt-6"
                chipClassName={`${styles.border} ${styles.accent} hover:bg-[var(--journal-soft)]`}
              />
            </header>
            <div className="relative my-9 sm:my-12">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[2/1]">
                <Image
                  src={imageUrl || "/tbilisiHD.jpg"}
                  alt={
                    imageUrl
                      ? post.title
                      : "Tbilisi’s historic cityscape in Georgia"
                  }
                  fill
                  priority
                  sizes="(min-width: 1280px) 1120px, calc(100vw - 32px)"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-black/60 to-transparent md:block"
                />
              </div>
              <div className="mt-4 md:absolute md:bottom-6 md:left-6 md:right-6 md:mt-0">
                <BlogBookingLink
                  postTitle={post.title}
                  postSlug={post.slug}
                  location="blog_cover"
                  label="Book a private tour on WhatsApp"
                  className={`${styles.primaryButton} w-full shadow-sm md:w-auto md:ring-1 md:ring-white/30`}
                />
              </div>
            </div>
            <BlogFeaturedTour postSlug={post.slug} postTitle={post.title} tours={tours} />
            <div
              className={`grid gap-10 lg:gap-16 xl:relative xl:left-1/2 xl:w-[min(1500px,calc(100vw-3rem))] xl:-translate-x-1/2 xl:grid-cols-[280px_minmax(0,760px)_220px] xl:justify-start xl:gap-8 ${headings.length > 1 ? "lg:grid-cols-[minmax(0,1fr)_250px]" : "mx-auto max-w-3xl xl:mx-0 xl:max-w-none"}`}
            >
              <BlogTourSidebar tours={recommendedTours} />
              <BlogTableOfContents headings={headings} />
              <div className="min-w-0 space-y-12 lg:col-start-1 lg:row-start-1 xl:col-start-2">
                {body.length > 0 ? (
                  <BlogPostBody body={body} title={post.title} />
                ) : null}
                {tags.length > 0 ? (
                  <div className={`border-t pt-6 ${styles.border}`}>
                    <p className={`mb-3 text-sm font-medium ${styles.muted}`}>
                      Covered in this story
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className={`rounded-full px-3 py-1.5 text-xs ${styles.soft} ${styles.accent}`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {faqItems.length > 0 ? <FAQSection items={faqItems} /> : null}
              </div>
            </div>
            <div className="mt-16">
              <BlogCTA cta={post.cta} postTitle={post.title} postSlug={post.slug} />
            </div>
            <BlogTourRecommendations tours={recommendedTours} />
          </article>
          <TripadvisorReviews />
          <div className="mt-16 sm:mt-20">
            <RelatedPosts currentSlug={post.slug} />
          </div>
        </div>
      </main>
      <BlogMobileActions postTitle={post.title} postSlug={post.slug} />
      <Footer />
    </div>
  );
}
