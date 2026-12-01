import { describe, expect, it } from "vitest";
import { getBlogTourRecommendations } from "./blog-tour-recommendations";
import type { BlogPost } from "@/types/sanity-blog";
import type { TourListItem } from "@/types/sanity-tour";

const baseTour: TourListItem = {
  _id: "tour",
  _updatedAt: "2026-11-30T00:00:00.000Z",
  title: "Private day trip",
  slug: "private-day-trip",
  excerpt: "A private route from Tbilisi.",
};

describe("getBlogTourRecommendations", () => {
  it("prioritizes tours that match the post destination", () => {
    const post: BlogPost = {
      _id: "post",
      _updatedAt: "2026-11-30T00:00:00.000Z",
      title: "A winter weekend in Kakheti",
      slug: "winter-weekend-kakheti",
      destinations: [{ title: "Kakheti", slug: "kakheti" }],
    };
    const tours: TourListItem[] = [
      { ...baseTour, _id: "batumi", title: "Batumi city tour", slug: "batumi", regions: ["Adjara"] },
      { ...baseTour, _id: "kakheti", title: "Kakheti wine tour", slug: "kakheti", regions: ["Kakheti"] },
    ];

    expect(getBlogTourRecommendations(post, tours, 1)[0]?._id).toBe("kakheti");
  });
});
