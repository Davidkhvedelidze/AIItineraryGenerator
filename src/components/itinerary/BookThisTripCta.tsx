"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check, Loader2, MessageCircle, Send } from "lucide-react";
import { WhatsAppLink } from "@/components/analytics/WhatsAppLink";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

type BookThisTripCtaProps = {
  shortId: string;
  pageUrl: string;
  /** "top" sits under the stats strip; "bottom" closes the page. Only changes spacing/copy. */
  placement: "top" | "bottom";
};

type Status = "idle" | "sending" | "sent" | "error";

export function BookThisTripCta({ shortId, pageUrl, placement }: BookThisTripCtaProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [method, setMethod] = useState<"email" | "whatsapp">("email");
  const [contact, setContact] = useState("");
  const formId = useId();
  const contactInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (formOpen) contactInput.current?.focus();
  }, [formOpen]);

  async function requestQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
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
        body: JSON.stringify({ method, value: contact.trim() }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setContact("");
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

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          {status === "sent" ? (
            <p
              role="status"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background/10 px-6 text-sm font-semibold"
            >
              <Check className="h-4 w-4 text-primary" aria-hidden="true" />
              Request sent. We&apos;ll be in touch soon.
            </p>
          ) : formOpen ? (
            <form id={formId} onSubmit={requestQuote} className="flex w-full flex-col gap-3 sm:min-w-64">
              <fieldset disabled={status === "sending"} className="flex flex-col gap-3">
                <legend className="mb-2 text-sm font-semibold">Where should we send your price?</legend>
                <div className="flex gap-4 text-sm">
                  {(["email", "whatsapp"] as const).map((option) => (
                    <label key={option} className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name={`${formId}-method`}
                        checked={method === option}
                        onChange={() => {
                          setMethod(option);
                          setContact("");
                          setError(null);
                        }}
                        className="accent-primary"
                      />
                      {option === "email" ? "Email" : "WhatsApp"}
                    </label>
                  ))}
                </div>
                <label className="flex flex-col gap-1 text-sm">
                  {method === "email" ? "Email address" : "WhatsApp number with country code"}
                  <input
                    ref={contactInput}
                    type={method === "email" ? "email" : "tel"}
                    autoComplete={method === "email" ? "email" : "tel"}
                    maxLength={method === "email" ? 254 : 40}
                    placeholder={method === "email" ? "you@example.com" : "+995 555 123 456"}
                    required
                    value={contact}
                    onChange={(event) => {
                      setContact(event.target.value);
                      setError(null);
                    }}
                    className="w-full rounded-lg border border-background/25 bg-background px-3 py-2 text-base text-foreground"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === "sending" ? "Sending…" : "Send price request"}
                </button>
              </fieldset>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover disabled:opacity-70"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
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
          {status === "error" && error ? (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
