"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

type PlannerClickLocation =
  | "blog_sticky"
  | "blog_cta"
  | "header"
  | "home_cta"
  | "trip_idea"
  | "destination_cta"
  | "tour_cta"
  | "tours_page"
  | "community_gallery"
  | "itinerary_gallery"
  | "footer"
  | "seo_cta";

type Props = ComponentProps<typeof Link> & {
  clickLocation: PlannerClickLocation;
};

export function TrackedPlannerLink({ clickLocation, onClick, onAuxClick, ...props }: Props) {
  const trackClick = () => {
    trackEvent("planner_cta_click", { click_location: clickLocation });
  };

  return (
    <Link
      {...props}
      onClick={(event) => {
        trackClick();
        onClick?.(event);
      }}
      onAuxClick={(event) => {
        if (event.button === 1) trackClick();
        onAuxClick?.(event);
      }}
    />
  );
}
