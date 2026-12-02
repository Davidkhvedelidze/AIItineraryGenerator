import type { PopularTripIdea } from "@/constants/popular-trip-ideas";

export function buildTripIdeaJsonLd(
  idea: PopularTripIdea,
  siteUrl: string,
) {
  const pageUrl = `${siteUrl}/trip-ideas/${idea.slug}`;
  const faq = idea.faq?.length
    ? {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: idea.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `${pageUrl}#trip`,
        name: idea.title,
        description: idea.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        touristType: idea.bestFor,
        itinerary: {
          "@type": "ItemList",
          numberOfItems: idea.itinerary.length,
          itemListElement: idea.itinerary.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${item.day}: ${item.title}`,
            description: item.details,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Trip Ideas",
            item: `${siteUrl}/trip-ideas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: idea.title,
            item: pageUrl,
          },
        ],
      },
      ...(faq ? [faq] : []),
    ],
  };
}
