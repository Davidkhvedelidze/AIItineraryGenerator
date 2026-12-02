import { NextResponse } from "next/server";
import { z } from "zod";
import { plannerLead, trySendLeadNotification } from "@/lib/email/sendLeadNotification";
import { checkRateLimit, checkSupabaseRateLimit } from "@/lib/rateLimit";
import { getSiteUrl } from "@/lib/site";
import {
  getItineraryRequestByShortId,
  updateItineraryContact,
} from "@/lib/supabase/itineraryRequests";

const quoteContactSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").or(z.literal("")).optional(),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid WhatsApp number.")
    .or(z.literal(""))
    .optional(),
});

const quoteRateLimit = {
  limit: 3,
  windowMs: 60 * 60 * 1000,
};

/**
 * "Get my price" on an itinerary page. Contact details come from the saved planner request
 * or this CTA and are only saved server-side and emailed to the team.
 */
export async function POST(request: Request, props: { params: Promise<{ shortId: string }> }) {
  const params = await props.params;
  const shortId = params.shortId?.trim();

  if (!shortId) {
    return NextResponse.json({ error: "Missing itinerary id." }, { status: 400 });
  }

  const parsedContact = quoteContactSchema.safeParse(
    await request.json().catch(() => ({})),
  );

  if (!parsedContact.success) {
    return NextResponse.json(
      { error: parsedContact.error.issues[0]?.message || "Check your contact details." },
      { status: 400 },
    );
  }

  const stored = await getItineraryRequestByShortId(shortId);

  if (!stored || stored.status !== "success") {
    return NextResponse.json({ error: "Itinerary not found." }, { status: 404 });
  }

  const email = parsedContact.data.email?.trim() || stored.form_data.email?.trim() || "";
  const mobileNumber =
    parsedContact.data.mobileNumber?.trim() || stored.form_data.mobileNumber?.trim() || "";

  if (!email && !mobileNumber) {
    return NextResponse.json(
      { error: "Add your email or WhatsApp number so we can send your price." },
      { status: 400 },
    );
  }

  const rateLimitKey = `itinerary-quote:${shortId}`;
  const inMemoryRateLimit = checkRateLimit(rateLimitKey, quoteRateLimit);
  const durableRateLimit = inMemoryRateLimit.allowed
    ? await checkSupabaseRateLimit({ identifier: rateLimitKey, ...quoteRateLimit })
    : inMemoryRateLimit;

  if (!durableRateLimit.allowed) {
    // Already requested recently: the team has it, so treat a repeat click as success.
    return NextResponse.json({ ok: true, duplicate: true });
  }

  const formData = { ...stored.form_data, email, mobileNumber };

  try {
    await updateItineraryContact(shortId, formData);
  } catch (error) {
    console.error("Unable to save itinerary quote contact; continuing with notification.", error);
  }

  const sent = await trySendLeadNotification(
    plannerLead(formData, {
      type: "itinerary_quote",
      tripTitle: stored.itinerary_result?.tripTitle,
      itineraryUrl: `${getSiteUrl()}/itinerary/${encodeURIComponent(shortId)}`,
    }),
  );

  if (!sent) {
    return NextResponse.json(
      { error: "We couldn't send your request. Please message us on WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
