import { WhatsAppLink } from "@/components/analytics/WhatsAppLink";
import { TrackedPlannerLink } from "@/components/analytics/TrackedPlannerLink";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { buildWhatsAppUrl } from "@/lib/contact";

const whatsappUrl = buildWhatsAppUrl();

export function CTASection() {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <ScrollReveal className="overflow-hidden rounded-2xl text-primary-foreground shadow-xl shadow-foreground/10">
          <div className="grid gap-8 bg-primary p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm font-semibold text-primary-foreground">
                <ShieldCheck
                  className="h-4 w-4 text-primary-soft"
                  aria-hidden="true"
                />
                Local support after the itinerary
              </div>
              <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
                Plan the route now. Make it real with a private Georgia team.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/85 sm:text-base">
                Generate a custom itinerary, browse private tours, or message a
                local expert for help with pickup, route details, timing, and
                travel pace.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <TrackedPlannerLink
                href="/#trip-planner"
                clickLocation="home_cta"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background shadow-sm transition hover:-translate-y-0.5 hover:bg-foreground/90"
              >
                Generate Custom Itinerary
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedPlannerLink>
              <Link
                href="/tours"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-white/20"
              >
                Browse Tours
              </Link>
              <WhatsAppLink clickLocation="home_cta"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Local Help
              </WhatsAppLink>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
