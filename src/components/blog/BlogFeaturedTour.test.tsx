import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import type { TourListItem } from "@/types/sanity-tour";
import { BlogFeaturedTour } from "./BlogFeaturedTour";

afterEach(() => { cleanup(); delete window.gtag; });

const tour = {
  _id: "kazbegi", title: "Kazbegi day tour",
  slug: "kazbegi-day-tour-from-tbilisi-ananuri-gudauri-and-gergeti-trinity-church",
  duration: "1 day", directBookingEnabled: true,
} as TourListItem;

it("offers the matching live tour and tracks its click", () => {
  window.gtag = vi.fn();
  render(<BlogFeaturedTour postSlug="kazbegi-in-winter-is-it-worth-the-trip" postTitle="Kazbegi in winter" tours={[tour]} />);
  expect(screen.getByText(/depends on road and weather/)).toBeInTheDocument();
  const link = screen.getByRole("link", { name: /view tour/i });
  expect(link).toHaveAttribute("href", `/tours/${tour.slug}`);
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(window.gtag).toHaveBeenCalledWith("event", "tour_click", { tour_slug: tour.slug, click_location: "blog_featured" });
  expect(screen.getByRole("link", { name: /ask on whatsapp/i })).toHaveAttribute("href", expect.stringContaining("wa.me"));
});

it("hides the offer when the matched tour is unavailable or is not bookable", () => {
  const { rerender } = render(<BlogFeaturedTour postSlug="kazbegi-in-winter-is-it-worth-the-trip" postTitle="Kazbegi" tours={[]} />);
  expect(screen.queryByText("Private tour idea")).not.toBeInTheDocument();
  rerender(<BlogFeaturedTour postSlug="kazbegi-in-winter-is-it-worth-the-trip" postTitle="Kazbegi" tours={[{ ...tour, directBookingEnabled: false }]} />);
  expect(screen.queryByText("Private tour idea")).not.toBeInTheDocument();
});
