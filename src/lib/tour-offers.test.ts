import { describe, expect, it } from "vitest";
import { buildTourOffers } from "./tour-offers";
import { getTourPriceSummary } from "./tour-pricing";

describe("tour structured offers", () => {
  it("uses only positive adult tiers for the offer range", () => {
    const tour = { currency: "USD", priceFrom: 129, pricingTiers: [
      { label: "Adults 2–3", price: 249 }, { label: "Adults 8–15", price: 129 },
      { label: "Children", price: 90 }, { label: "Infants", price: 0 },
      { label: "Adults invalid", price: -1 },
    ] };
    expect(buildTourOffers(tour, "https://example.com/tour")).toMatchObject({ lowPrice: 129, highPrice: 249, offerCount: 2 });
    expect(getTourPriceSummary(tour)?.value).toBe("$129");
  });
  it("does not derive a minimum from child-only tiers", () => {
    expect(buildTourOffers({ pricingTiers: [{ label: "Child", price: 90 }] }, "https://example.com")).toBeUndefined();
  });
  it("uses the existing displayed starting price when no adult range is available", () => {
    expect(buildTourOffers({ priceFrom: 129, pricingTiers: [{ label: "Child", price: 90 }] }, "https://example.com")).toMatchObject({ price: 129 });
  });
});
