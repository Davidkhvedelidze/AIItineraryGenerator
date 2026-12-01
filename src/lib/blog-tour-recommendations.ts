import type { BlogPost } from "@/types/sanity-blog";
import type { TourListItem } from "@/types/sanity-tour";

const STOP_WORDS = new Set([
  "about",
  "after",
  "best",
  "from",
  "georgia",
  "guide",
  "private",
  "things",
  "this",
  "tour",
  "travel",
  "with",
]);

function searchableWords(value: string): string[] {
  return (value.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(
    (word) => word.length >= 4 && !STOP_WORDS.has(word),
  );
}

function tourSearchText(tour: TourListItem): string {
  return [
    tour.title,
    tour.excerpt,
    ...(tour.regions ?? []),
    ...(tour.bestFor ?? []),
    ...(tour.badges ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

export function getBlogTourRecommendations(
  post: BlogPost,
  tours: TourListItem[],
  limit = 3,
): TourListItem[] {
  const destinationWords = (post.destinations ?? []).flatMap((destination) =>
    searchableWords(`${destination.title} ${destination.slug}`),
  );
  const topicWords = searchableWords(
    [post.title, post.category, ...(post.tags ?? [])].filter(Boolean).join(" "),
  );

  const ranked = tours
    .map((tour, index) => {
      const haystack = tourSearchText(tour);
      const destinationScore = destinationWords.reduce(
        (score, word) => score + (haystack.includes(word) ? 6 : 0),
        0,
      );
      const topicScore = topicWords.reduce(
        (score, word) => score + (haystack.includes(word) ? 2 : 0),
        0,
      );

      return {
        tour,
        index,
        score:
          destinationScore +
          topicScore +
          (tour.directBookingEnabled ? 1 : 0),
      };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index);

  return ranked.slice(0, limit).map(({ tour }) => tour);
}
