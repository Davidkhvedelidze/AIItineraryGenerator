import { afterEach, describe, expect, it, vi } from "vitest";
import { analyticsPagePath, getAiSource, trackEvent } from "./analytics";

afterEach(() => { delete window.gtag; vi.restoreAllMocks(); });
describe("privacy-safe analytics", () => {
  it("sends only a known AI source label", () => {
    expect(getAiSource("https://chatgpt.com/a?message=private", "")).toBe("chatgpt.com");
    expect(getAiSource("https://chatgpt.com.attacker.example/", "")).toBeUndefined();
    expect(getAiSource("", "?utm_source=perplexity.ai&email=private")).toBe("perplexity.ai");
  });
  it("redacts itinerary identifiers and supplies page context once", () => {
    expect(analyticsPagePath("/itinerary/private-id")).toBe("/itinerary/[id]");
    const gtag = vi.fn(); window.gtag = gtag;
    trackEvent("email_click", { click_location: "footer" });
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "email_click", expect.objectContaining({ page_path: "/", page_type: "home", click_location: "footer" }));
  });
});
