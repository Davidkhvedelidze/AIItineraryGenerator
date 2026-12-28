import { NextResponse } from "next/server";
import { z } from "zod";
import { InvalidJsonBodyError, RequestBodyTooLargeError, readJsonBody } from "@/lib/api/readJsonBody";
import { checkRateLimit, checkSupabaseRateLimit, getClientIp } from "@/lib/rateLimit";
import { trySendLeadNotification } from "@/lib/email/sendLeadNotification";
import { getSiteUrl } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  agency: z.string().trim().min(1).max(150),
  email: z.string().trim().email().max(254),
  whatsapp: z.union([z.literal(""), z.string().trim().regex(/^\+?[0-9\s()-]{7,20}$/)]).optional(),
  market: z.string().trim().min(1).max(100),
  message: z.string().trim().min(10).max(1800),
});

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await readJsonBody(request));
    const identifier = `${getClientIp(request)}:${payload.email.toLowerCase()}`;
    const limit = { limit: 5, windowMs: 15 * 60 * 1000 };
    const local = checkRateLimit(identifier, limit);
    const result = local.allowed ? await checkSupabaseRateLimit({ identifier, ...limit }) : local;
    if (!result.allowed) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } });
    const sent = await trySendLeadNotification({ type: "agency_partnership", headline: "GCC agency partnership enquiry", name: payload.name, email: payload.email, whatsapp: payload.whatsapp || null, details: [["Agency", payload.agency], ["Market", payload.market]], note: payload.message, link: { label: "Open partner page", url: `${getSiteUrl()}/georgia-dmc-gcc-travel-agencies` } });
    if (!sent) return NextResponse.json({ error: "Unable to send enquiry." }, { status: 503 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) return NextResponse.json({ error: "Request too large." }, { status: 413 });
    if (error instanceof InvalidJsonBodyError || error instanceof z.ZodError) return NextResponse.json({ error: "Please check the form details." }, { status: 400 });
    console.error("Agency enquiry failed:", error);
    return NextResponse.json({ error: "Unable to send enquiry." }, { status: 500 });
  }
}
