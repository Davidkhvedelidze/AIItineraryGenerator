import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactLink } from "./ContactLink";
import { trackEvent } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));

describe("footer contact links", () => {
  beforeEach(() => vi.clearAllMocks());
  it.each([ ["email", "email_click"], ["phone", "phone_click"] ] as const)("tracks one %s click", (kind, eventName) => {
    render(<ContactLink kind={kind} href="#contact">Contact {kind}</ContactLink>);
    fireEvent.click(screen.getByText(`Contact ${kind}`));
    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith(eventName, { click_location: "footer" });
  });
});
