import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CarFront, Globe2, Hotel, Languages, Map, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AgencyEnquiryForm } from "@/components/agency/AgencyEnquiryForm";
import { buildWhatsAppUrl, CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Georgia DMC & Inbound Operator for GCC Travel Agencies",
  description: "Partner with a Georgia-based inbound team for GCC travel agencies: custom itineraries, private transport, guides and hotel coordination on request.",
  alternates: { canonical: "/georgia-dmc-gcc-travel-agencies" },
  openGraph: { type: "website", url: "/georgia-dmc-gcc-travel-agencies", title: "Georgia DMC & Inbound Tour Support | TripMate Georgia", description: "Local itinerary, transport and guide coordination for GCC travel agencies and their clients.", images: ["/og-image.jpg"] },
};

const services = [
  { icon: Map, title: "Tailored itineraries", text: "Design private family trips, multi-day routes and day excursions around your clients’ interests, arrival times and pace." },
  { icon: CarFront, title: "Transport coordination", text: "Request airport transfers, intercity journeys and private touring vehicles selected for group size, luggage and road conditions." },
  { icon: Hotel, title: "Accommodation assistance", text: "Discuss hotel categories, locations and accommodation arrangements as part of a tailored proposal, subject to availability." },
  { icon: Languages, title: "Drivers & guides", text: "Request an English-speaking driver or a separate professional guide. Other languages can be requested and are subject to availability." },
  { icon: Globe2, title: "GCC guest preferences", text: "Share dietary preferences, family arrangements and other requirements in advance so the proposed route can reflect them." },
  { icon: ShieldCheck, title: "Local coordination", text: "We discuss route changes and practical arrangements directly with your agency before services are confirmed." },
];
const fleet = [
  { title: "Sedan or SUV", detail: "A practical option for couples or smaller parties, subject to passenger and luggage capacity." },
  { title: "Minivan", detail: "More space for families or small groups and their luggage, depending on the vehicle." },
  { title: "Minibus or coach", detail: "Larger group transport can be requested; seating and luggage capacity are confirmed in the proposal." },
];

export default function GeorgiaDmcPage() {
  return <div className="flex min-h-screen flex-col bg-[#fafbf7] text-[#20382e]"><Header /><main className="flex-1">
    <section className="border-b border-[#dce5da] bg-[#eaf0e8]"><div className="container grid max-w-6xl items-end gap-12 py-20 lg:grid-cols-[1.2fr_.8fr] lg:py-24"><div><p className="text-sm font-semibold uppercase tracking-[.22em] text-[#4b6a58]">For travel agencies across the Gulf</p><h1 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-6xl">Georgia DMC & inbound tour support for GCC agencies</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[#52675a]">A local partner for private itineraries, transport and on-the-ground coordination in Georgia. Share your clients’ needs and we will discuss a proposal for your agency.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#partner-enquiry" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e7b52c] px-6 font-semibold text-[#203327]">Send a partnership enquiry <ArrowRight size={17} /></a><a href={buildWhatsAppUrl("Hello, I represent a GCC travel agency and would like to discuss a Georgia DMC partnership.")} className="inline-flex min-h-12 items-center rounded-full border border-[#668173] px-6 font-semibold">Talk on WhatsApp</a></div></div><div className="overflow-hidden rounded-2xl"><div role="img" aria-label="Mountain scenery in the Kazbegi region of Georgia" className="min-h-72 bg-cover bg-center lg:min-h-96" style={{backgroundImage:"url('https://cdn.sanity.io/images/fsb01gwc/production/76440dcc8c5d02852f40a372de4164cc9ff808d6-1300x868.webp')"}} /></div></div></section>
    <section className="container max-w-6xl py-16 sm:py-20"><div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[.18em] text-[#65796b]">Local support, built around your brief</p><h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">From the first request to the trip itself</h2><p className="mt-4 leading-7 text-[#5d6b61]">TripMate Georgia by Must See Georgia works with travelers and welcomes enquiries from agencies in Kuwait, Saudi Arabia, the UAE, Qatar, Bahrain and Oman. Services, rates and availability are agreed for each request.</p></div><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(({icon: Icon, title, text})=><article key={title} className="rounded-2xl border border-[#dce5da] bg-white p-7"><Icon aria-hidden="true" className="h-6 w-6 text-[#356c50]" /><h3 className="mt-5 font-serif text-2xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-[#5d6b61]">{text}</p></article>)}</div></section>
    <section className="bg-[#173c2e] text-white"><div className="container max-w-6xl py-16"><p className="text-sm font-semibold uppercase tracking-[.18em] text-[#dfbf70]">Vehicles & people</p><h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">The right arrangement for each group</h2><p className="mt-4 max-w-2xl leading-7 text-white/80">Vehicle types are examples, not a guarantee of a specific model. We confirm capacity, winter suitability, child seats and guide availability before you book.</p><div className="mt-8 grid gap-4 md:grid-cols-3">{fleet.map(x=><article key={x.title} className="rounded-2xl border border-white/20 p-6"><h3 className="font-serif text-2xl font-semibold">{x.title}</h3><p className="mt-3 leading-7 text-white/80">{x.detail}</p></article>)}</div><p className="mt-8 max-w-3xl leading-7 text-white/80">A driver and a professional guide are different services. Let us know whether your clients need a driver-guide, a separate guide, or a specific language; availability and cost are confirmed for each trip.</p></div></section>
    <section id="partner-enquiry" className="container grid max-w-6xl scroll-mt-24 gap-10 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-20"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-[#65796b]">Start a conversation</p><h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Tell us what your agency needs</h2><p className="mt-5 leading-7 text-[#5d6b61]">Include approximate dates, group size, desired destinations and the services you need. We will review the brief and discuss a quote and terms before any booking is confirmed.</p><p className="mt-5 text-sm">Prefer email? <a className="font-semibold underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p><p className="mt-5 text-sm"><Link href="/georgia-tour-packages-from-kuwait" className="font-semibold underline underline-offset-4">See Kuwait itineraries</Link> · <Link href="/about" className="font-semibold underline underline-offset-4">About TripMate Georgia</Link></p></div><AgencyEnquiryForm /></section>
  </main><Footer /></div>;
}
