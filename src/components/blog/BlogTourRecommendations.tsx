import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TourCard } from "@/components/tours/TourCard";
import type { TourListItem } from "@/types/sanity-tour";
import styles from "./blog.module.css";

export function BlogTourRecommendations({
  tours,
}: {
  tours: TourListItem[];
}) {
  if (tours.length === 0) return null;

  return (
    <section
      aria-labelledby="recommended-tours-heading"
      className="mt-16 xl:hidden"
    >
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[.14em] ${styles.accent}`}>
            Bookable private trips
          </p>
          <h2
            id="recommended-tours-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
          >
            Tours that fit this story
          </h2>
          <p className={`mt-3 max-w-2xl leading-7 ${styles.muted}`}>
            Start with a ready route, then message our local team to adjust the
            dates, pace, pickup and group size.
          </p>
        </div>
        <Link
          href="/tours"
          className={`inline-flex min-h-11 items-center gap-2 font-semibold ${styles.accent}`}
        >
          See all tours
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour._id} tour={tour} clickLocation="blog_recommendation" />
        ))}
      </div>
    </section>
  );
}
