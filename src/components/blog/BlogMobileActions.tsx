import { Sparkles } from "lucide-react";
import { TrackedPlannerLink } from "@/components/analytics/TrackedPlannerLink";
import { BlogBookingLink } from "./BlogBookingLink";

export function BlogMobileActions({
  postTitle,
  postSlug,
}: {
  postTitle: string;
  postSlug: string;
}) {
  return (
    <aside
      aria-label="Plan or book this trip"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 shadow-[0_-12px_35px_-24px_rgba(41,32,5,0.7)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <TrackedPlannerLink
          href="/#trip-planner"
          clickLocation="blog_sticky"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-3 text-center text-sm font-semibold text-foreground"
        >
          <Sparkles className="h-4 w-4 text-secondary-gold" aria-hidden="true" />
          Build free plan
        </TrackedPlannerLink>
        <BlogBookingLink
          postTitle={postTitle}
          postSlug={postSlug}
          location="blog_sticky"
          label="Ask on WhatsApp"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-center text-sm font-semibold text-primary-foreground"
        />
      </div>
    </aside>
  );
}
