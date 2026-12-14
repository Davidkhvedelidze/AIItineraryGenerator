import type { Tour, TourListItem } from "@/types/sanity-tour";
import {
  MissingSanityProjectIdError,
  assertSanityProjectId,
} from "@/lib/sanity/client";
import { fetchSanity } from "@/lib/sanity/fetch";
import {
  tourBySlugQuery,
  tourSlugsQuery,
  toursQuery,
} from "@/lib/sanity/queries";

type TourSlug = {
  slug: string;
};

const sanityFetchOptions =
  process.env.NODE_ENV === "development"
    ? { cache: "no-store" as const }
    : { next: { revalidate: 60 } };

export async function getAllTours({ throwOnError = false }: { throwOnError?: boolean } = {}): Promise<TourListItem[]> {
  try {
    assertSanityProjectId();

    return await fetchSanity<TourListItem[]>(
      toursQuery,
      {},
      sanityFetchOptions,
    );
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError || throwOnError) {
      throw error;
    }

    console.error("Failed to fetch Sanity tours:", error);
    return [];
  }
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  try {
    assertSanityProjectId();

    return await fetchSanity<Tour | null>(
      tourBySlugQuery,
      { slug },
      sanityFetchOptions,
    );
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError) {
      throw error;
    }

    console.error(`Failed to fetch Sanity tour for slug "${slug}":`, error);
    throw error;
  }
}

export async function getTourSlugs(): Promise<TourSlug[]> {
  try {
    assertSanityProjectId();

    return await fetchSanity<TourSlug[]>(
      tourSlugsQuery,
      {},
      sanityFetchOptions,
    );
  } catch (error) {
    if (error instanceof MissingSanityProjectIdError) {
      throw error;
    }

    console.error("Failed to fetch Sanity tour slugs:", error);
    return [];
  }
}
