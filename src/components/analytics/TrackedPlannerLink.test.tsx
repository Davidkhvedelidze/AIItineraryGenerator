import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { TrackedPlannerLink } from "./TrackedPlannerLink";

afterEach(() => {
  cleanup();
  delete window.gtag;
});

it("attributes a planner CTA click without sending page content", () => {
  window.gtag = vi.fn();
  render(
    <TrackedPlannerLink href="/#trip-planner" clickLocation="blog_sticky">
      Build free plan
    </TrackedPlannerLink>,
  );

  const link = screen.getByRole("link", { name: "Build free plan" });
  expect(link).toHaveAttribute("href", "/#trip-planner");
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);

  expect(window.gtag).toHaveBeenCalledWith("event", "planner_cta_click", {
    click_location: "blog_sticky",
  });
});
