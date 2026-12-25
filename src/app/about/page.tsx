import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Map, MessageCircle, Route } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/contact";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About Us: Local Guides Behind TripMate Georgia" },
  description:
    "Learn how TripMate Georgia by Must See Georgia combines a free AI itinerary planner with local private tours and direct travel support.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", title: "About TripMate Georgia", description: "Learn about TripMate Georgia and the local travel support behind its private tours.", images: ["/og-image.jpg"] },
};

const services = [
  {
    icon: Route,
    title: "Realistic itinerary planning",
    description:
      "Build a day-by-day starting point based on your dates, group, pace, budget, and interests.",
  },
  {
    icon: Map,
    title: "Local private tours",
    description:
      "Explore Georgia with private day trips, multi-day routes, hotel pickup, and customizable stops.",
  },
  {
    icon: MessageCircle,
    title: "Direct human support",
    description:
      "Ask about routes, road conditions, availability, and booking details directly on WhatsApp.",
  },
];

export default function AboutPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteUrl}/about#page`,
    url: `${siteUrl}/about`,
    name: "About TripMate Georgia",
    description: metadata.description,
    mainEntity: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[#fafbf7] text-[#23352b]">
      <JsonLd data={jsonLd} />
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#dce2d8] bg-[#edf1e9]">
          <div className="container max-w-6xl py-16 sm:py-24">
            <p className="font-serif text-base italic text-[#244b3b]">
              Local knowledge, practical planning
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Georgia trip planning with AI speed and local support
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#59665d] sm:text-lg">
              TripMate Georgia is a travel planning service by Must See Georgia.
              It combines a free itinerary builder with private tours, drivers,
              and direct help for travelers visiting Georgia.
            </p>
          </div>
        </section>

        <section className="container max-w-6xl py-16 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-[#dce2d8] bg-white p-7 shadow-sm"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-[#244b3b]" />
                  <h2 className="mt-5 font-serif text-2xl font-semibold">
                    {service.title}
                  </h2>
                  <p className="mt-3 leading-7 text-[#59665d]">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#dce2d8] pt-14 lg:grid-cols-[0.85fr_1.15fr]">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              TripMate Georgia and Must See Georgia
            </h2>
            <div className="space-y-5 text-base leading-8 text-[#59665d]">
              <p>
                TripMate Georgia is the planning and content platform. Must See
                Georgia provides the local travel support behind private tour and
                booking requests. The same contact team handles questions sent
                through the website, email, and WhatsApp.
              </p>
              <p>
                Our guides focus on Georgia the country and cover practical
                choices such as driving time, seasonal mountain access, family
                pacing, hotel bases, and when a day trip should become an
                overnight stay.
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-2xl bg-[#244b3b] p-8 text-[#fffdf6] sm:p-12">
            <h2 className="font-serif text-3xl font-semibold">
              Start with a route, then ask a local
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#fffdf6]/80">
              Generate an itinerary for free or message us with your dates and
              group size for private tour availability and pricing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/#trip-planner"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#f4c95d] px-6 font-semibold text-[#17372a]"
              >
                Build an itinerary <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello, I would like help planning and booking my Georgia trip.",
                )}
                className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 font-semibold text-white"
              >
                Message on WhatsApp
              </a>
            </div>
            <p className="mt-6 text-sm text-[#fffdf6]/65">
              {CONTACT_EMAIL} · {CONTACT_PHONE_DISPLAY}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
