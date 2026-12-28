export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

export type AnalyticsEventName =
  | "page_view"
  | "planner_start"
  | "planner_step_view"
  | "planner_validation_error"
  | "planner_cta_click"
  | "itinerary_start"
  | "itinerary_generate_success"
  | "itinerary_generate_error"
  | "itinerary_rate_limited"
  | "whatsapp_click"
  | "tour_click"
  | "booking_email_click"
  | "email_click"
  | "phone_click"
  | "booking_request_form_open"
  | "booking_request_start"
  | "booking_request_error"
  | "itinerary_pdf_download_click"
  | "generate_lead"
  | "tour_booking_error";

/** Callers must supply only non-sensitive, controlled values. */
export function trackEvent(eventName: AnalyticsEventName, parameters?: AnalyticsEventParams): void {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    const params = Object.fromEntries(
      Object.entries(parameters ?? {}).filter(([, value]) => value !== undefined),
    );
    const path = analyticsPagePath(window.location.pathname);
    params.page_path = path;
    params.page_type = path === "/" ? "home" : path.startsWith("/tours/") ? "tour" : path.startsWith("/blog/") ? "blog" : path.startsWith("/destinations/") ? "destination" : path.startsWith("/trip-ideas/") ? "trip_idea" : "other";
    const tourSlug = path.match(/^\/tours\/([a-z0-9-]+)$/)?.[1];
    if (tourSlug) params.tour_slug = tourSlug;
    const aiSource = getAiSource(document.referrer, window.location.search);
    if (aiSource) params.ai_source = aiSource;
    if (process.env.NEXT_PUBLIC_GA_DEBUG === "true") params.debug_mode = true;
    window.gtag("event", eventName, params);
  } catch {
    // Analytics is best-effort and must never interrupt navigation or generation.
  }
}

/** Only send a known source label, never the full referrer or query string. */
export function getAiSource(referrer: string, search: string): string | undefined {
  const hosts = ["chatgpt.com", "perplexity.ai", "gemini.google.com", "copilot.microsoft.com", "claude.ai"];
  const utm = new URLSearchParams(search).get("utm_source")?.toLowerCase();
  if (utm && hosts.includes(utm)) return utm;
  try {
    const hostname = new URL(referrer).hostname.toLowerCase();
    return hosts.find((host) => hostname === host || hostname.endsWith(`.${host}`));
  } catch {
    return undefined;
  }
}

/** Exclude query strings, fragments and private itinerary identifiers. */
export function analyticsPagePath(pathname: string): string {
  if (pathname.startsWith("/itinerary/")) return "/itinerary/[id]";
  if (pathname.startsWith("/admin")) return "/admin";
  return pathname;
}
