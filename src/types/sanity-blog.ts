import type { PortableTextBlock } from "@portabletext/types";
import type { DestinationLink } from "@/types/sanity-destination";

export type SanityImage = {
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  hotspot?: unknown;
  crop?: unknown;
};

export type BlogPostListItem = {
  _id: string;
  _updatedAt: string;
  title: string;
  slug: string;
  excerpt?: string;
  category?: string;
  tags?: string[];
  destinationIds?: string[];
  publishedAt?: string;
  mainImage?: SanityImage;
  metaTitle?: string;
  metaDescription?: string;
};

export type BlogCTA = {
  title?: string;
  description?: string;
  primaryButtonLabel?: string;
  primaryButtonLink?: string;
  secondaryButtonLabel?: string;
  secondaryButtonLink?: string;
};

export type BlogPost = BlogPostListItem & {
  cta?: BlogCTA;
  faq?: {
    question?: string;
    answer?: string;
  }[];
  body?: PortableTextBlock[];
  /** Live destinations only, in editor order. */
  destinations?: DestinationLink[];
};
