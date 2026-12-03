import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/itinerary/[shortId]/quote-request/route";
import { BookThisTripCta } from "./BookThisTripCta";

const { send, durableLimit } = vi.hoisted(() => ({
  send: vi.fn(),
  durableLimit: vi.fn(),
}));

vi.mock("@/lib/email/resend", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/email/resend")>()),
  trySendViaResend: send,
}));
vi.mock("@/lib/rateLimit", () => ({
  checkRateLimit: () => ({ allowed: true }),
  checkSupabaseRateLimit: durableLimit,
}));
vi.mock("@/lib/supabase/itineraryRequests", () => ({
  getItineraryRequestByShortId: async () => ({
    status: "success",
    itinerary_result: { tripTitle: "Georgia in winter" },
    form_data: {
      days: 5,
      travelers: 2,
      email: "author@example.com",
      mobileNumber: "+995599111111",
    },
  }),
}));

const props = { params: Promise.resolve({ shortId: "test-trip" }) };

function openForm() {
  render(<BookThisTripCta shortId="test-trip" pageUrl="https://tripmategeorgia.com/itinerary/test-trip" placement="top" />);
  fireEvent.click(screen.getByRole("button", { name: "Get my price" }));
}

function submit(label: RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fireEvent.click(screen.getByRole("button", { name: "Send price request" }));
}

describe("Get my price quote flow", () => {
  beforeEach(() => {
    send.mockReset().mockResolvedValue(true);
    durableLimit.mockReset().mockResolvedValue({ allowed: true });
    vi.stubGlobal("fetch", (url: string, init: RequestInit) =>
      POST(new Request(new URL(url, "https://tripmategeorgia.com"), init), props),
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("waits for the visitor, then sends their email as Reply-To rather than the itinerary author's contact", async () => {
    openForm();
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/email address/i)).toHaveFocus();
    submit(/email address/i, "visitor@example.com");
    expect(await screen.findByRole("status")).toHaveTextContent("Request sent");
    expect(send).toHaveBeenCalledOnce();
    const [message] = send.mock.calls[0];
    expect(message.replyTo).toBe("visitor@example.com");
    expect(message.text).toContain("Email: visitor@example.com");
    expect(message.text).not.toContain("author@example.com");
    expect(message.html).not.toContain("599111111");
  });

  it("puts the visitor's international WhatsApp link in the alert, without an unrelated Reply-To", async () => {
    openForm();
    fireEvent.click(screen.getByRole("radio", { name: "WhatsApp" }));
    submit(/whatsapp number/i, "00995 555 123 456");
    expect(await screen.findByRole("status")).toHaveTextContent("Request sent");
    const [message] = send.mock.calls[0];
    expect(message.replyTo).toBeFalsy();
    expect(message.html).toContain('href="https://wa.me/995555123456"');
    expect(message.text).not.toContain("author@example.com");
  });

  it("rejects a missing or invalid contact without consuming the rate limit or sending mail", async () => {
    for (const body of [{}, { method: "email", value: "invalid" }, { method: "whatsapp", value: "555123456" }]) {
      const response = await POST(new Request("https://tripmategeorgia.com", {
        method: "POST",
        body: JSON.stringify(body),
      }), props);
      expect(response.status).toBe(400);
    }
    expect(durableLimit).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("shows the WhatsApp fallback instead of claiming success when rate-limited", async () => {
    durableLimit.mockResolvedValueOnce({ allowed: false });
    openForm();
    submit(/email address/i, "visitor@example.com");
    expect(await screen.findByRole("alert")).toHaveTextContent("Too many requests");
    expect(screen.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute("href", expect.stringContaining("wa.me"));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(send).not.toHaveBeenCalled();
  });

  it("does not claim success when the mail provider fails", async () => {
    send.mockResolvedValueOnce(false);
    openForm();
    submit(/email address/i, "visitor@example.com");
    expect(await screen.findByRole("alert")).toHaveTextContent("couldn't send");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
