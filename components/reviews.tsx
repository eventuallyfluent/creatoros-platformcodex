import { Star } from "lucide-react";

import { Review } from "@/lib/domain";

export function ReviewGrid({
  reviews,
  title,
  description
}: {
  reviews: Review[];
  title: string;
  description: string;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h2 className="font-[var(--font-display)] text-3xl text-ink">{title}</h2>
        <p className="max-w-3xl text-sm leading-7 text-slate">{description}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-panel border border-ink/10 bg-sand/60 p-5"
          >
            <div className="mb-4 flex items-center gap-1 text-ember">
              {Array.from({ length: review.rating }).map((_, index) => (
                <Star key={`${review.id}-${index}`} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-base leading-7 text-ink">{review.body}</p>
            <div className="mt-5 text-sm text-slate">
              <p className="font-semibold text-ink">{review.displayName}</p>
              <p>{review.role ?? "Verified student"}</p>
              <p className="mt-1 uppercase tracking-[0.18em] text-ember/80">
                {review.source === "course_completion"
                  ? "Captured at completion"
                  : "Submitted from sales page"}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
