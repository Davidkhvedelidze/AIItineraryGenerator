import Image from "next/image";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { TourLink } from "@/components/analytics/TourLink";
import { BlogBookingLink } from "@/components/blog/BlogBookingLink";
import { getSanityImageUrl } from "@/lib/sanity/image";
import type { TourListItem } from "@/types/sanity-tour";
import styles from "./blog.module.css";

const FEATURED_TOURS: Record<string, { slug: string; heading: string; description: string }> = {
  "kazbegi-in-winter-is-it-worth-the-trip": {
    slug: "kazbegi-day-tour-from-tbilisi-ananuri-gudauri-and-gergeti-trinity-church",
    heading: "Explore Kazbegi with a private driver",
    description: "Travel from Tbilisi via Ananuri and Gudauri. The mountain route depends on road and weather conditions.",
  },
  "georgia-in-december-weather-snow-itinerary": {
    slug: "georgia-winter-tours-from-dubai-saudi-arabia-2026-2027",
    heading: "Plan a private winter trip",
    description: "Explore a five-day route through Tbilisi, Gudauri and Kazbegi, with flexibility for winter conditions.",
  },
  "how-many-days-do-you-need-in-georgia": {
    slug: "3-day-private-georgia-tour-from-tbilisi-tbilisi-kakheti-kazbegi-and-mtskheta",
    heading: "See Georgia in three days",
    description: "A private introduction to Tbilisi, Kakheti and the mountains, with a route you can discuss with our local team.",
  },
  "georgia-itinerary-3-days-tbilisi-mtskheta-and-one-perfect-day-trip": {
    slug: "3-day-private-georgia-tour-from-tbilisi-tbilisi-kakheti-kazbegi-and-mtskheta",
    heading: "Make your three days count",
    description: "Explore a private three-day route from Tbilisi and ask us how to tailor it to your travel dates.",
  },
};

export function BlogFeaturedTour({ postSlug, postTitle, tours }: {
  postSlug: string;
  postTitle: string;
  tours: TourListItem[];
}) {
  const featured = FEATURED_TOURS[postSlug];
  const tour = featured && tours.find((item) => item.slug === featured.slug && item.directBookingEnabled);
  if (!featured || !tour) return null;
  const image = getSanityImageUrl(tour.mainImage, { width: 480, height: 360, fit: "crop" });

  return (
    <aside aria-labelledby="featured-tour-heading" className={`mb-9 overflow-hidden rounded-2xl border ${styles.border} ${styles.soft} xl:hidden`}>
      <div className="flex gap-4 p-4 sm:gap-5 sm:p-5">
        {image ? <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
          <Image src={image} alt={tour.mainImage?.alt || tour.title} fill sizes="112px" className="object-cover" />
        </div> : null}
        <div className="min-w-0">
          <p className={`text-[0.68rem] font-semibold uppercase tracking-[.14em] ${styles.accent}`}>Private tour idea</p>
          <h2 id="featured-tour-heading" className="mt-1 font-serif text-xl font-semibold leading-tight">{featured.heading}</h2>
          {tour.duration ? <p className={`mt-2 flex items-center gap-1.5 text-xs ${styles.muted}`}><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{tour.duration}</p> : null}
        </div>
      </div>
      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <p className={`text-sm leading-6 ${styles.muted}`}>{featured.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <TourLink tourSlug={tour.slug} clickLocation="blog_featured" className={`${styles.primaryButton} flex-1`}>
            View tour <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TourLink>
          <BlogBookingLink postTitle={postTitle} postSlug={postSlug} location="blog_featured" label="Ask on WhatsApp" className={`${styles.secondaryButton} flex-1`} />
        </div>
      </div>
    </aside>
  );
}
