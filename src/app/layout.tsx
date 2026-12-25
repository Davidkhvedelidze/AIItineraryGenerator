import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { getSiteUrl } from "@/lib/site";
import "antd/dist/reset.css";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();
const siteName = "TripMate Georgia";
const siteDescription =
  "Create a realistic Georgia travel itinerary with AI, then get local help for routes, food, transport, and booking support.";
// Self-hosted (resolved against metadataBase) so link previews never depend on a third-party site.
const socialImageUrl = "/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TripMate Georgia - AI Georgia Itinerary Planner",
    template: "%s | TripMate Georgia",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName,
    title: "TripMate Georgia - AI Georgia Itinerary Planner",
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        alt: "Illustrated map of Georgia: Tbilisi, Kazbegi, Svaneti towers, Kakheti vineyards and Batumi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TripMate Georgia - AI Georgia Itinerary Planner",
    description: siteDescription,
    images: [socialImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "H0wMuRu2da4NbmA4K6tJweGGhO0aUem44kxATFL5TPs",
    other: {
      "msvalidate.01": "E9585B4F0222BC2D1BA396B453D946C7",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <GoogleAnalytics />
        <Script
          src="https://tp-em.com/NTUyNzgw.js?t=552780"
          strategy="lazyOnload"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
