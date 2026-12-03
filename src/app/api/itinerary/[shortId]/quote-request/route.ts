import { NextResponse } from "next/server";
import { z } from "zod";
import { InvalidJsonBodyError, readJsonBody, RequestBodyTooLargeError } from "@/lib/api/readJsonBody";
import { plannerLead, trySendLeadNotification } from "@/lib/email/sendLeadNotification";
import { checkRateLimit, checkSupabaseRateLimit } from "@/lib/rateLimit";
import { getSiteUrl } from "@/lib/site";
import { getItineraryRequestByShortId } from "@/lib/supabase/itineraryRequests";

const quoteRateLimit = {
  limit: 3,
  windowMs: 60 * 60 * 1000,
};

const quoteContactSchema = z.discriminatedUnion("method", [
  z.object({
    method: z.literal("email"),
    value: z.string().trim().max(254).email("Enter a valid email address."),
  }),
  z.object({
    method: z.literal("whatsapp"),
    value: z.string().trim().max(40).transform((value) => {
      if (!/^(?:\+|00)[\d ().-]+$/.test(value)) return "";
      const number = value.startsWith("00") ? value.slice(2) : value.slice(1);
      return number.replace(/\D/g, "");
    }).pipe(z.string().regex(/^[1-9]\d{7,14}$/, "Enter a WhatsApp number with its country code, such as +995 555 123 456.")),
  }),
]);

/** Use only the requesting visitor's contact, never the shared itinerary author's. */
export async function POST(request: Request, props: { params: Promise<{ shortId: string }> }) {
  const params = await props.params;
  const shortId = params.shortId?.trim();

  if (!shortId) {
    return NextResponse.json({ error: "Missing itinerary id." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await readJsonBody(request, 2048);
  } catch (error) {
    if (!(error instanceof InvalidJsonBodyError || error instanceof RequestBodyTooLargeError)) throw error;
    return NextResponse.json(
      { error: error.message },
      { status: error instanceof RequestBodyTooLargeError ? 413 : 400 },
    );
  }

  const contact = quoteContactSchema.safeParse(body);
  if (!contact.success) {
    return NextResponse.json(
      { error: contact.error.issues[0]?.code === "invalid_string"
          ? contact.error.issues[0].message
          : "Enter a valid email address or WhatsApp number." },
      { status: 400 },
    );
  }

  const rateLimitKey = `itinerary-quote:${shortId}`;
  const inMemoryRateLimit = checkRateLimit(rateLimitKey, quoteRateLimit);
  const durableRateLimit = inMemoryRateLimit.allowed
    ? await checkSupabaseRateLimit({ identifier: rateLimitKey, ...quoteRateLimit })
    : inMemoryRateLimit;

  if (!durableRateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests for this itinerary. Please try again later or message us on WhatsApp." },
      { status: 429 },
    );
  }

  const stored = await getItineraryRequestByShortId(shortId);

  if (!stored || stored.status !== "success") {
    return NextResponse.json({ error: "Itinerary not found." }, { status: 404 });
  }

  const sent = await trySendLeadNotification(
    plannerLead(
      {
        ...stored.form_data,
        email: contact.data.method === "email" ? contact.data.value : "",
        mobileNumber: contact.data.method === "whatsapp" ? `+${contact.data.value}` : "",
      },
      {
        type: "itinerary_quote",
        tripTitle: stored.itinerary_result?.tripTitle,
        itineraryUrl: `${getSiteUrl()}/itinerary/${encodeURIComponent(shortId)}`,
      },
    ),
  );

  if (!sent) {
    return NextResponse.json(
      { error: "We couldn't send your request. Please message us on WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
