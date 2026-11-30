import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { TourLink } from "@/components/analytics/TourLink";
import { getSanityImageUrl } from "@/lib/sanity/image";
import { getTourPriceSummary } from "@/lib/tour-pricing";
import type { TourListItem } from "@/types/sanity-tour";
import styles from "./blog.module.css";

type BlogTourSidebarProps = {
  tours: TourListItem[];
};

export function BlogTourSidebar({ tours }: BlogTourSidebarProps) {
  if (tours.length === 0) return null;

  return (
    <aside
      aria-labelledby="recommended-tours-sidebar-heading"
      className="hidden min-w-0 xl:col-start-1 xl:row-start-1 xl:block"
    >
      <div className="sticky top-[calc(var(--header-height)+1rem)] max-h-[calc(100dvh-var(--header-height)-2rem)] overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
        <p
          className={`text-[0.68rem] font-semibold uppercase tracking-[.16em] ${styles.accent}`}
        >
          Private tours
        </p>
        <h2
          id="recommended-tours-sidebar-heading"
          className="mt-2 font-serif text-2xl font-medium leading-tight tracking-tight"
        >
          Travel this story
        </h2>
        <p className={`mt-2 text-sm leading-6 ${styles.muted}`}>
          Three ready routes you can tailor with our local team.
        </p>

        <div className="mt-5 space-y-4">
          {tours.slice(0, 3).map((tour) => {
            const imageUrl = getSanityImageUrl(tour.mainImage, {
              width: 520,
              height: 320,
              fit: "crop",
            });
            const price = getTourPriceSummary(tour);

            return (
              <TourLink
                key={tour._id}
                tourSlug={tour.slug}
                clickLocation="blog_recommendation"
                className={`group block overflow-hidden rounded-2xl border bg-white/70 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-white/[0.03] ${styles.border}`}
              >
                <div className={`relative aspect-[16/9] overflow-hidden ${styles.soft}`}>
                  <Image
                    src={imageUrl || "/tbilisiHD.jpg"}
                    alt={tour.mainImage?.alt || tour.title}
                    fill
                    sizes="280px"
                    className="object-cover transition duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-5 tracking-tight transition group-hover:text-amber-700">
                    {tour.title}
                  </h3>
                  <div
                    className={`mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs ${styles.muted}`}
                  >
                    {tour.duration ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {tour.duration}
                      </span>
                    ) : null}
                    {price ? (
                      <span className={`font-semibold ${styles.accent}`}>
                        {price.label === "Price from" ? "From " : ""}
                        {price.value}
                      </span>
                    ) : null}
                  </div>
                  <span
                    className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${styles.accent}`}
                  >
                    View tour
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </TourLink>
            );
          })}
        </div>

        <Link
          href="/tours"
          className={`mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${styles.accent}`}
        >
          See all tours
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
