import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BlogCTA } from "./BlogCTA";

afterEach(() => { cleanup(); delete window.gtag; });

it("tracks a tour button in the blog CTA", () => {
  window.gtag = vi.fn();
  render(<BlogCTA cta={{ title: "Plan your trip", secondaryButtonLabel: "View tour", secondaryButtonLink: "/tours/kazbegi-day-tour" }} />);
  const link = screen.getByRole("link", { name: "View tour" });
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(window.gtag).toHaveBeenCalledWith("event", "tour_click", {
    tour_slug: "kazbegi-day-tour", click_location: "blog_cta",
  });
});
