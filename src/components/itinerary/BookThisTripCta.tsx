"use client";

import { useState } from "react";
import { Check, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { WhatsAppLink } from "@/components/analytics/WhatsAppLink";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

type BookThisTripCtaProps = {
  shortId: string;
  pageUrl: string;
  hasStoredContact: boolean;
  /** "top" sits under the stats strip; "bottom" closes the page. Only changes spacing/copy. */
  placement: "top" | "bottom";
};

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The page's main conversion point: turns a generated itinerary into a priced private
 * trip request. If the traveler skipped contact details in the planner, this CTA asks
 * for one reply channel before sending the request.
 */
export function BookThisTripCta({
  shortId,
  pageUrl,
  hasStoredContact,
  placement,
}: BookThisTripCtaProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  async function requestQuote() {
    if (!hasStoredContact && !email.trim() && !mobileNumber.trim()) {
      setError("Add your email or WhatsApp number so we can send your price.");
      return;
    }

    setStatus("sending");
    setError(null);
    trackEvent("booking_request_start", {
      lead_type: "itinerary_quote",
      placement,
    });
    try {
      const response = await fetch(`/api/itinerary/${encodeURIComponent(shortId)}/quote-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), mobileNumber: mobileNumber.trim() }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      trackEvent("generate_lead", { lead_type: "itinerary_quote", placement });
    } catch (caught) {
      setStatus("error");
      trackEvent("booking_request_error", {
        lead_type: "itinerary_quote",
        placement,
      });
      setError(
        caught instanceof Error
          ? caught.message
          : "We couldn't send your request. Please message us on WhatsApp.",
      );
    }
  }

  const whatsappUrl = buildWhatsAppUrl(
    `Hi! I'd like a price for this Georgia itinerary with a private driver: ${pageUrl}`,
  );

  function beginQuoteRequest() {
    setError(null);
    if (hasStoredContact) {
      void requestQuote();
      return;
    }

    setShowContactForm(true);
    trackEvent("booking_request_form_open", {
      lead_type: "itinerary_quote",
      placement,
    });
  }

  return (
    <section
      aria-label="Book this trip"
      className={cn("container", placement === "top" ? "pt-8" : "pb-12 pt-4")}
    >
      <div className="grid gap-6 rounded-3xl bg-foreground p-6 text-background shadow-xl sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {placement === "top" ? "Like this plan?" : "Ready to go?"}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
            Book this route with a private driver
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-background/75">
            Our local team prices this exact itinerary: hotel pickup, an English-speaking
            driver, and changes whenever you want. We reply within a few hours.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:min-w-[19rem] lg:min-w-[21rem]">
          {status === "sent" ? (
            <p
              role="status"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background/10 px-6 text-sm font-semibold"
            >
              <Check className="h-4 w-4 text-primary" aria-hidden="true" />
              Request sent. We&apos;ll be in touch soon.
            </p>
          ) : showContactForm ? (
            <form
              className="space-y-3 rounded-2xl border border-background/20 bg-background/5 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                void requestQuote();
              }}
            >
              <p className="text-sm font-semibold text-background">Where should we send your price?</p>
              <div>
                <label htmlFor={`quote-email-${placement}`} className="sr-only">
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-background/55"
                    aria-hidden="true"
                  />
                  <input
                    id={`quote-email-${placement}`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Email address"
                    className="min-h-11 w-full rounded-xl border border-background/20 bg-background/10 py-2 pl-10 pr-3 text-sm text-background outline-none placeholder:text-background/50 focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label htmlFor={`quote-phone-${placement}`} className="sr-only">
                  WhatsApp number
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-background/55"
                    aria-hidden="true"
                  />
                  <input
                    id={`quote-phone-${placement}`}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={mobileNumber}
                    onChange={(event) => setMobileNumber(event.target.value)}
                    placeholder="WhatsApp, e.g. +971 50 123 4567"
                    className="min-h-11 w-full rounded-xl border border-background/20 bg-background/10 py-2 pl-10 pr-3 text-sm text-background outline-none placeholder:text-background/50 focus:border-primary"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-70"
              >
                {status === "sending" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                Send price request
              </button>
              <p className="text-xs leading-5 text-background/60">
                Add either one. We only use it to reply about this itinerary.
              </p>
            </form>
          ) : (
            <button
              type="button"
              onClick={beginQuoteRequest}
              disabled={status === "sending"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-70"
            >
              {status === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              Get my price
            </button>
          )}
          <WhatsAppLink
            clickLocation="itinerary_quote"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-background/25 px-6 text-sm font-semibold transition hover:bg-background/10"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </WhatsAppLink>
          {error ? (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
