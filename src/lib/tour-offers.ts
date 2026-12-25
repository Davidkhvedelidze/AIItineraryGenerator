import type { Tour } from "@/types/sanity-tour";
import { getAdultPriceTiers } from "@/lib/tour-pricing";

export function buildTourOffers(tour: Pick<Tour, "pricingTiers" | "priceFrom" | "currency" | "priceNote">, pageUrl: string) {
  const tiers = getAdultPriceTiers(tour.pricingTiers);
  if (tiers.length > 1) {
    const prices = tiers.map((tier) => tier.price);
    return {
      "@type": "AggregateOffer",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      priceCurrency: tiers[0].currency || tour.currency || "USD",
      offerCount: tiers.length,
      url: pageUrl,
    };
  }
  if (typeof tour.priceFrom === "number" && Number.isFinite(tour.priceFrom) && tour.priceFrom > 0) {
    return {
      "@type": "Offer",
      price: tour.priceFrom,
      priceCurrency: tour.currency || "USD",
      availability: "https://schema.org/InStock",
      url: pageUrl,
      description: tour.priceNote || undefined,
    };
  }
  return undefined;
}
