import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BlogPostBody } from "./BlogPostBody";
import type { PortableTextBlock } from "@portabletext/types";

afterEach(() => { cleanup(); delete window.gtag; });

function bodyWithLink(href: string): PortableTextBlock[] {
  return [{
    _type: "block", _key: "block", style: "normal",
    children: [{ _type: "span", _key: "span", text: "See tour", marks: ["link"] }],
    markDefs: [{ _type: "link", _key: "link", href }],
  }];
}

it("tracks an article tour link only on click with a controlled slug", () => {
  window.gtag = vi.fn();
  render(<BlogPostBody body={bodyWithLink("/tours/kazbegi-day-tour")} title="Kazbegi" />);
  const link = screen.getByRole("link", { name: "See tour" });
  expect(link).toHaveAttribute("href", "/tours/kazbegi-day-tour");
  expect(window.gtag).not.toHaveBeenCalled();
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(window.gtag).toHaveBeenCalledWith("event", "tour_click", {
    tour_slug: "kazbegi-day-tour", click_location: "blog_article",
  });
});

it("does not send query strings or arbitrary paths as tour slugs", () => {
  window.gtag = vi.fn();
  render(<BlogPostBody body={bodyWithLink("/tours/kazbegi?contact=private")} title="Kazbegi" />);
  const link = screen.getByRole("link", { name: "See tour" });
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(window.gtag).not.toHaveBeenCalled();
});
