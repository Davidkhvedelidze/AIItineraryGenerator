import { TripadvisorReviews } from "@/components/reviews/TripadvisorReviews";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CTASection } from "@/components/home/CTASection";
import { ExampleItinerary } from "@/components/home/ExampleItinerary";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PopularTripIdeas } from "@/components/home/PopularTripIdeas";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/site";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    absolute: "Georgia (Country) AI Trip Planner & Private Tours | TripMate",
  },
  description:
    "Free AI itinerary planner for Georgia — Tbilisi, Kazbegi, Kakheti, Svaneti & more. Get a custom day-by-day route in minutes, then book private tours with hotel pickup.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "Georgia (Country) AI Trip Planner & Private Tours | TripMate", description: "Plan a trip across Georgia with a free AI itinerary and local private tour support.", images: ["/og-image.jpg"] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": `${siteUrl}/#organization`,
      name: "TripMate Georgia",
      alternateName: "TripMate Georgia by Must See Georgia",
      url: siteUrl,
      description:
        "A Georgia travel planning service combining a free AI itinerary builder with local private tours, drivers, and direct trip support.",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      logo: `${siteUrl}/logo.png`,
      brand: {
        "@type": "Brand",
        name: "TripMate Georgia",
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Must See Georgia",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "travel planning and booking support",
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        availableLanguage: ["English", "Georgian"],
      },
      areaServed: {
        "@type": "Country",
        name: "Georgia",
      },
      knowsAbout: [
        "Georgia travel itineraries",
        "Private tours in Georgia",
        "Tbilisi",
        "Kakheti",
        "Kazbegi",
        "Svaneti",
        "Family travel in Georgia",
      ],
    },
    {
      "@type": "WebApplication",
      "@id": `${siteUrl}/#webapp`,
      name: "TripMate Georgia Itinerary Planner",
      url: `${siteUrl}/#trip-planner`,
      applicationCategory: "TravelApplication",
      operatingSystem: "Any",
      description:
        "AI-powered Georgia travel itinerary planner for realistic day-by-day routes, local food suggestions, transport tips, and booking help.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description:
          "Free AI-generated Georgia itinerary preview with optional local booking support.",
      },
      provider: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "TripMate Georgia",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <JsonLd data={structuredData} />
      <Header />
      <main className="flex-1 scroll-smooth">
        <HeroSection />
        <TripadvisorReviews />
        <ExampleItinerary />
        <HowItWorks />
        <PopularTripIdeas />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
