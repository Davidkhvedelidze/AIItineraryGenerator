import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TrackedPlannerLink } from "@/components/analytics/TrackedPlannerLink";
import type { BlogPostListItem } from "@/types/sanity-blog";
import { formatBlogDate } from "@/lib/blog-presentation";
import { getSanityImageUrl } from "@/lib/sanity/image";
import styles from "./blog.module.css";

type TileSize = "large" | "tall" | "wide" | "regular";

const sizeClass: Record<TileSize, string> = {
  large: styles.tileLarge,
  tall: styles.tileTall,
  wide: styles.tileWide,
  regular: "",
};

const imageSize: Record<TileSize, { width: number; height: number }> = {
  large: { width: 1100, height: 1100 },
  tall: { width: 560, height: 1100 },
  wide: { width: 1100, height: 560 },
  regular: { width: 640, height: 640 },
};

const imageSizes: Record<TileSize, string> = {
  large: "(min-width: 1024px) 560px, (min-width: 640px) 100vw, calc(100vw - 32px)",
  tall: "(min-width: 1024px) 280px, (min-width: 640px) 50vw, calc(100vw - 32px)",
  wide: "(min-width: 1024px) 560px, (min-width: 640px) 100vw, calc(100vw - 32px)",
  regular: "(min-width: 1024px) 280px, (min-width: 640px) 50vw, calc(100vw - 32px)",
};

export function BlogTile({
  post,
  size = "regular",
  priority = false,
  headingLevel = "h3",
}: {
  post: BlogPostListItem;
  size?: TileSize;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const imageUrl = getSanityImageUrl(post.mainImage, {
    ...imageSize[size],
    fit: "crop",
  });
  const publishedDate = formatBlogDate(post.publishedAt);
  const Heading = headingLevel;
  const isLarge = size === "large";

  return (
    <article
      className={`${styles.tile} ${sizeClass[size]} ${isLarge ? styles.tileCentered : ""}`}
    >
      <Image
        src={imageUrl || "/tbilisiHD.jpg"}
        alt=""
        fill
        priority={priority}
        sizes={imageSizes[size]}
        className={`object-cover ${styles.tileImage}`}
      />
      <div aria-hidden="true" className={styles.tileShade} />
      <div className={styles.tileBody}>
        {post.category ? (
          <p className={styles.tileKicker}>{post.category}</p>
        ) : null}
        <Heading className={isLarge ? styles.tileTitleLarge : styles.tileTitle}>
          <Link href={`/blog/${post.slug}`} className={styles.tileLink}>
            {post.title}
          </Link>
        </Heading>
        {isLarge && post.excerpt ? (
          <p className={styles.tileExcerpt}>{post.excerpt}</p>
        ) : null}
        {isLarge ? (
          <span aria-hidden="true" className={styles.tileButton}>
            Read guide
          </span>
        ) : publishedDate ? (
          <time dateTime={post.publishedAt} className={styles.tileMeta}>
            {publishedDate}
          </time>
        ) : null}
      </div>
    </article>
  );
}

function InfoTileContent({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <span className={styles.tileKicker}>{kicker}</span>
      <span className={styles.infoTitle}>{title}</span>
      <ArrowUpRight aria-hidden="true" className={styles.infoArrow} />
    </>
  );
}

/**
 * Editorial mosaic for the blog index. On large screens it lays out as a
 * four-column grid:
 *
 *   [ large  ][tall][info ]
 *   [        ][    ][ reg ]
 *   [tall][info][   wide   ]
 *   [    ][   wide  ][ reg ]
 */
export function BlogMosaic({ posts }: { posts: BlogPostListItem[] }) {
  const [p0, p1, p2, p3, p4, p5, p6] = posts;
  const tile = (
    post: BlogPostListItem | undefined,
    size: TileSize,
    index: number,
  ) =>
    post ? (
      <BlogTile
        key={post._id || post.slug}
        post={post}
        size={size}
        priority={index < 2}
        headingLevel="h2"
      />
    ) : null;

  return (
    <section aria-label="Latest stories" className={styles.mosaic}>
      {tile(p0, "large", 0)}
      {tile(p1, "tall", 1)}
      <TrackedPlannerLink
        href="/#trip-planner"
        clickLocation="blog_cta"
        className={styles.infoTile}
      >
        <InfoTileContent kicker="Plan with AI" title="Build your trip" />
      </TrackedPlannerLink>
      {tile(p2, "regular", 2)}
      {tile(p3, "tall", 3)}
      <Link href="#travel-guides" className={styles.infoTile}>
        <InfoTileContent kicker="Browse all" title="Travel guides" />
      </Link>
      {tile(p4, "wide", 4)}
      {tile(p5, "wide", 5)}
      {tile(p6, "regular", 6)}
    </section>
  );
}
