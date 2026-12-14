import { sanityClient } from "@/lib/sanity/client";

type FetchOptions = { cache: "no-store" } | { next: { revalidate: number } };

/** Retry transient transport failures without turning them into missing documents. */
export async function fetchSanity<T>(query: string, params: Record<string, unknown>, options: FetchOptions): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await sanityClient.fetch<T>(query, params, options);
    } catch (error) {
      lastError = error;
      const status = (error as { statusCode?: number })?.statusCode;
      if (status && status !== 429 && status < 500) throw error;
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 200 * 2 ** attempt));
    }
  }
  throw lastError;
}
